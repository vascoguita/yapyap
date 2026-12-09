import { changeZoom } from '../appearance/zoom.ts';
import { buildMenuTemplate, type MenuActions } from './menu.ts';
import type { Recovery } from '../recovery/controller.ts';
import { isAccountColor } from '../accounts/accounts.ts';
import type { AssistantChrome } from '../assistant/assistant-chrome.ts';
import { setDoNotDisturb } from '../notifications/quiet.ts';
import type { SettingsService } from '../settings/service.ts';
import type { Settings } from '../settings/schema.ts';
import type { OpenAccounts } from '../accounts/open-accounts-port.ts';
import type { AppActions } from './app-actions.ts';
import type {
  AccountsSlot,
  ChromeDependencies,
  ChromeFeatureDependencies,
  ChromeOpeners,
  ChromeSlots,
} from '../chrome/feature.ts';

/** Until the accounts are open, their menu items do nothing. */
const ignore = (): void => undefined;

/** Acts on the account on screen. */
function accountActions(
  deps: ChromeFeatureDependencies,
  recoveries: ReadonlyMap<object, Recovery>,
  menu: OpenAccounts | undefined,
  warn: (message: string) => void,
): Pick<MenuActions, 'reload' | 'clearCache' | 'logOut' | 'removeAccount'> {
  const failed = (): void => {
    warn('Could not finish an account maintenance action.');
  };
  const active = (): Recovery | undefined =>
    menu === undefined ? undefined : recoveries.get(menu.activeContents());
  return {
    reload: () => {
      active()?.retry().catch(failed);
    },
    clearCache: () => {
      active()?.clearCacheAndRetry().catch(failed);
    },
    logOut: () => {
      deps
        .confirmLogOut()
        .then((confirmed) => (confirmed ? active()?.logOut() : undefined))
        .catch(failed);
    },
    removeAccount: () => {
      const entry = menu?.entries.find((candidate) => candidate.active);
      if (menu === undefined || entry === undefined) {
        return;
      }
      deps
        .confirmRemoveAccount(entry.name)
        .then((confirmed) => (confirmed ? menu.remove(entry.id) : false))
        .catch(failed);
    },
  };
}

/** Do not disturb, kept in the settings, and muting the account on screen. */
function quietActions(
  settings: SettingsService,
  menu: OpenAccounts | undefined,
): Pick<MenuActions, 'doNotDisturb' | 'setDoNotDisturb' | 'setMuted'> {
  return {
    doNotDisturb: settings.current().general.doNotDisturb,
    setDoNotDisturb: (on) => {
      setDoNotDisturb(settings, on);
    },
    setMuted: (muted) => {
      const entry = menu?.entries.find((candidate) => candidate.active);
      if (menu !== undefined && entry !== undefined && isAccountColor(entry.color)) {
        const { name, color, enabled, proxy } = entry;
        menu.update(entry.id, { name, color, enabled, muted, proxy });
      }
    },
  };
}

/** The accounts and the privacy screen, which do nothing until the accounts are open. */
function menuAccounts({
  current: menu,
  actions,
}: AccountsSlot): Pick<
  MenuActions,
  'accounts' | 'switchAccount' | 'addAccount' | 'privacyScreen' | 'togglePrivacyScreen'
> {
  if (menu === undefined || actions === undefined) {
    return {
      accounts: [],
      switchAccount: ignore,
      addAccount: ignore,
      privacyScreen: false,
      togglePrivacyScreen: ignore,
    };
  }
  return {
    accounts: menu.entries,
    switchAccount: actions.switchAccount,
    addAccount: menu.add,
    privacyScreen: actions.privacyScreen(),
    togglePrivacyScreen: actions.togglePrivacyScreen,
  };
}

type MenuAssistant = Pick<AssistantChrome, 'refreshBar'>;

/** The menu's actions for the accounts as they are. */
function menuActionsOf(
  deps: ChromeDependencies,
  slots: Pick<ChromeSlots, 'recoveries'>,
  openers: ChromeOpeners,
  warn: (message: string) => void,
): (accounts: AccountsSlot) => MenuActions {
  return (accounts) => ({
    ...menuAccounts(accounts),
    ...openers,
    ...accountActions(deps, slots.recoveries, accounts.current, warn),
    ...quietActions(deps.settings, accounts.current),
    zoom: (step) => {
      changeZoom(deps.settings, step);
    },
    developerTools: deps.developerTools,
  });
}

/** Calls `rebuild` when the user changes an in-app shortcut, whose keys the menu shows. */
function onShortcutChange(settings: SettingsService, rebuild: () => void): void {
  const keysOf = ({ shortcuts }: Settings): string => JSON.stringify(shortcuts.custom);
  let keys = keysOf(settings.current());
  settings.onChange((current) => {
    const changed = keysOf(current);
    if (changed !== keys) {
      keys = changed;
      rebuild();
    }
  });
}

/**
 * Sets the application menu now, without accounts, and again whenever the
 * accounts or a shortcut change; returns how to give it the accounts.
 */
export function accountsSetter(
  deps: ChromeDependencies,
  slots: Pick<ChromeSlots, 'recoveries' | 'accounts'>,
  openers: ChromeOpeners,
  assistant: MenuAssistant,
  warn: (message: string) => void,
): (accounts: OpenAccounts, actions: AppActions) => void {
  const actionsOf = menuActionsOf(deps, slots, openers, warn);
  const set = (): void => {
    deps.setMenu(
      buildMenuTemplate(
        deps.platform,
        actionsOf(slots.accounts),
        deps.settings.current().shortcuts.custom,
      ),
    );
  };
  set();
  onShortcutChange(deps.settings, set);
  return (accounts, actions) => {
    slots.accounts.current = accounts;
    slots.accounts.actions = actions;
    set();
    // Each account has its own allowed chats and its own open chat.
    assistant.refreshBar();
  };
}
