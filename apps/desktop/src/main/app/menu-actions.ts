import { changeZoom } from '../appearance/zoom.ts';
import { buildMenuTemplate, type MenuActions } from './menu.ts';
import type { Recovery } from '../recovery/controller.ts';
import { isAccountColor } from '../accounts/accounts.ts';
import type { AssistantChrome } from '../assistant/assistant-chrome.ts';
import { setDoNotDisturb } from '../notifications/quiet.ts';
import type { SettingsService } from '../settings/service.ts';
import type { Settings } from '../settings/schema.ts';
import type {
  AccountMenu,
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
  menu: AccountMenu | undefined,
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
  menu: AccountMenu | undefined,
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
function menuAccounts(
  menu: AccountMenu | undefined,
): Pick<
  MenuActions,
  'accounts' | 'switchAccount' | 'addAccount' | 'privacyScreen' | 'togglePrivacyScreen'
> {
  if (menu === undefined) {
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
    switchAccount: menu.switchTo,
    addAccount: menu.add,
    privacyScreen: menu.privacyScreen,
    togglePrivacyScreen: menu.togglePrivacyScreen,
  };
}

type MenuAssistant = Pick<AssistantChrome, 'refreshBar'>;

/** The menu's actions for the accounts as they are. */
function menuActionsOf(
  deps: ChromeDependencies,
  slots: Pick<ChromeSlots, 'recoveries'>,
  openers: ChromeOpeners,
  warn: (message: string) => void,
): (menu: AccountMenu | undefined) => MenuActions {
  return (menu) => ({
    ...menuAccounts(menu),
    ...openers,
    ...accountActions(deps, slots.recoveries, menu, warn),
    ...quietActions(deps.settings, menu),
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
export function accountMenuSetter(
  deps: ChromeDependencies,
  slots: Pick<ChromeSlots, 'recoveries' | 'accounts'>,
  openers: ChromeOpeners,
  assistant: MenuAssistant,
  warn: (message: string) => void,
): (menu: AccountMenu) => void {
  const actions = menuActionsOf(deps, slots, openers, warn);
  const set = (menu: AccountMenu | undefined): void => {
    deps.setMenu(
      buildMenuTemplate(deps.platform, actions(menu), deps.settings.current().shortcuts.custom),
    );
  };
  const rebuild = (): void => {
    set(slots.accounts.current);
  };
  set(undefined);
  onShortcutChange(deps.settings, rebuild);
  return (menu) => {
    slots.accounts.current = menu;
    set(menu);
    // Each account has its own allowed chats and its own open chat.
    assistant.refreshBar();
  };
}
