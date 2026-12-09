import type { AccountAvatars } from '../accounts/avatars.ts';
import type { ChromeRuntime } from '../chrome/feature.ts';
import { trackVisibility, type Visibility } from '../window/visibility.ts';
import { trackShares, type ScreenShares } from '../capture/shares.ts';
import { createPrivacyScreen, type PrivacyScreen } from '../privacy/privacy-screen.ts';
import { quietAudio, setDoNotDisturb } from '../notifications/quiet.ts';
import type { AccountSignals } from '../accounts/account-signals.ts';
import type { RunningAccounts } from '../accounts/running.ts';
import type { AppActions } from '../app/app-actions.ts';
import { setUpTray, type TrayDependencies } from './tray.ts';
import { followTrayIconSetting } from './tray-icon.ts';
import { sidebarSource } from '../accounts/sidebar-source.ts';
import type { SidebarSource } from '../accounts/sidebar-handlers.ts';
import type {
  OpenedAccount,
  OpeningWiring,
  StartDependencies,
  WindowPort,
} from '../app/start-types.ts';
import { summaries } from '../accounts/account-summaries.ts';

/** The accounts once they run, and what the tray, the sidebar and the menu show of them. */
export interface FollowedAccounts {
  readonly running: RunningAccounts<OpenedAccount>;
  readonly signals: AccountSignals;
  readonly avatars: AccountAvatars;
  readonly actions: AppActions;
  /** Gives the application menu the accounts as they are now. */
  readonly showInMenu: () => void;
}

/** What the tray menu does. */
function trayActions<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  chrome: ChromeRuntime,
  actions: AppActions,
  shares: ScreenShares,
): TrayDependencies {
  return {
    platform: deps.platform,
    buildMenu: deps.tray.buildMenu,
    switchAccount: actions.switchAccount,
    openSettings: chrome.openSettings,
    setDoNotDisturb: (on) => {
      setDoNotDisturb(deps.settings, on);
    },
    stopSharing: shares.stop,
    togglePrivacyScreen: actions.togglePrivacyScreen,
    stopAgents: () => {
      deps.settings.update((settings) => ({
        ...settings,
        agents: { ...settings.agents, enabled: false },
      }));
    },
    quit: () => {
      deps.app.quit();
    },
  };
}

/**
 * The tray: the running accounts, the unread count of all of them, and
 * whether the window is out of sight. Returns how to show it anew.
 */
function accountsTray<Window extends WindowPort>(
  { deps, chrome, window }: OpeningWiring<Window>,
  { running, actions }: FollowedAccounts,
  visibility: Visibility,
  shares: ScreenShares,
): (unread: number) => void {
  if (deps.headless) {
    // Headless, a tray has nobody to show it to, and no display to show it on.
    return () => undefined;
  }
  const port = deps.tray.create();
  followTrayIconSetting(port, { ...deps.tray, platform: deps.platform, settings: deps.settings });
  const update = setUpTray(port, window, trayActions(deps, chrome, actions, shares));
  return (unread) => {
    update({
      unread,
      accounts: summaries(running),
      windowShown: visibility.visible(),
      doNotDisturb: deps.settings.current().general.doNotDisturb,
      sharing: [...shares.sharing()],
      privacyScreen: actions.privacyScreen(),
      agents: deps.settings.current().agents.enabled,
    });
  };
}

/** Mutes the sound of silenced accounts out of sight; run again on every change. */
function keepQuiet<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  running: RunningAccounts<OpenedAccount>,
  visibility: Visibility,
): void {
  quietAudio(
    running.opened().map(({ account, page }) => ({ account, page: page.contents })),
    deps.settings.current().general.doNotDisturb,
    visibility.onScreen() ? running.active().account.id : undefined,
  );
}

export interface AccountIndicators {
  /** Shows the accounts, their shares and do not disturb anew. */
  readonly refresh: () => void;
  readonly setUnread: (total: number) => void;
  /** After the accounts, or the one on screen, changed: everything that shows them looks again. */
  readonly accountsChanged: () => void;
  /** After the privacy screen covered or uncovered WhatsApp, which the tray and menu show. */
  readonly screenChanged: () => void;
}

/** Until the accounts run, nothing shows them. */
const WAITING: AccountIndicators = {
  refresh: () => undefined,
  setUnread: () => undefined,
  accountsChanged: () => undefined,
  screenChanged: () => undefined,
};

/** The screens and windows being shared, which the tray and the sidebar show and stop. */
function sharesOf<Window extends WindowPort>(
  { deps, security, origin }: OpeningWiring<Window>,
  onChange: () => void,
): ScreenShares {
  return trackShares(deps.ipc, { views: security.views, origin, onChange, warn: deps.warn });
}

/** The tray and the sidebar, showing the running accounts with their shares (#161). */
function showAccounts<Window extends WindowPort>(
  wiring: OpeningWiring<Window>,
  accounts: FollowedAccounts,
  sidebar: (source: SidebarSource) => void,
): AccountIndicators {
  const { deps, window } = wiring;
  const { running, signals, avatars } = accounts;
  let unread = 0;
  const refresh = (): void => {
    tray(unread);
    sidebar(sidebarSource(deps.settings.current(), running, signals, shares, avatars));
  };
  const shares = sharesOf(wiring, refresh);
  const visibility = trackVisibility(window, () => {
    // The tray's Show or Hide follows the window.
    refresh();
    keepQuiet(deps, running, visibility);
  });
  const tray = accountsTray(wiring, accounts, visibility, shares);
  return {
    refresh,
    setUnread: (total) => {
      unread = total;
      refresh();
    },
    accountsChanged: () => {
      signals.activate(running.active().account.id);
      wiring.chatList.refresh();
      accounts.showInMenu();
      refresh();
      keepQuiet(deps, running, visibility);
    },
    screenChanged: () => {
      refresh();
      accounts.showInMenu();
    },
  };
}

/**
 * What shows the accounts outside their pages: the tray and the sidebar.
 * The window's title and the accounts' photos need them before the accounts
 * run, so they start waiting, and `follow` gives them the accounts.
 */
export function accountIndicators<Window extends WindowPort>(
  wiring: OpeningWiring<Window>,
): AccountIndicators & { readonly follow: (accounts: FollowedAccounts) => void } {
  let shown = WAITING;
  // Docked before the accounts' views, so it keeps its place beside them.
  const { deps, chrome, window } = wiring;
  const sidebar = chrome.attachSidebar((renderer) => deps.createSidebar(window, renderer));
  return {
    refresh: () => {
      shown.refresh();
    },
    setUnread: (total) => {
      shown.setUnread(total);
    },
    accountsChanged: () => {
      shown.accountsChanged();
    },
    screenChanged: () => {
      shown.screenChanged();
    },
    follow: (accounts) => {
      shown = showAccounts(wiring, accounts, sidebar);
      shown.accountsChanged();
    },
  };
}

/** The privacy screen over every account's WhatsApp, which looks again on focus changes. */
export function privacyScreenOf<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  window: Window,
  running: RunningAccounts<OpenedAccount>,
  onChange: () => void,
): PrivacyScreen {
  const privacy = createPrivacyScreen({
    settings: deps.settings,
    pages: () => running.opened().map(({ page }) => page.contents),
    focused: () => window.isFocused(),
    idleSeconds: deps.idleSeconds,
    every: setInterval,
    onChange,
  });
  window.on('focus', privacy.update);
  window.on('blur', privacy.update);
  return privacy;
}
