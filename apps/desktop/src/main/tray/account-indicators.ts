import type { AccountAvatars } from '../accounts/avatars.ts';
import type { ChromeRuntime } from '../chrome/feature.ts';
import { trackVisibility, type Visibility } from '../window/visibility.ts';
import { trackShares, type ScreenShares } from '../capture/shares.ts';
import { createPrivacyScreen, type PrivacyScreen } from '../privacy/privacy-screen.ts';
import { quietAudio, setDoNotDisturb } from '../notifications/quiet.ts';
import type { AccountSignals } from '../accounts/account-signals.ts';
import type { RunningAccounts } from '../accounts/running.ts';
import { setUpTray, type TrayDependencies } from './tray.ts';
import { followTrayIconSetting } from './tray-icon.ts';
import { sidebarSource } from '../accounts/sidebar-source.ts';
import type {
  OpenedAccount,
  OpeningWiring,
  StartDependencies,
  WindowPort,
} from '../app/start-types.ts';
import { summaries } from '../accounts/account-summaries.ts';

/** What the tray and the menu show besides the accounts: shares and the privacy screen. */
interface Screens {
  readonly shares: ScreenShares;
  readonly privacy: PrivacyScreen;
}

/** What the tray menu does. */
function trayActions<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  chrome: ChromeRuntime,
  running: () => RunningAccounts<OpenedAccount>,
  { shares, privacy }: Screens,
): TrayDependencies {
  return {
    platform: deps.platform,
    buildMenu: deps.tray.buildMenu,
    switchAccount: (id) => {
      running().switchTo(id);
    },
    openSettings: chrome.openSettings,
    setDoNotDisturb: (on) => {
      setDoNotDisturb(deps.settings, on);
    },
    stopSharing: shares.stop,
    togglePrivacyScreen: privacy.toggle,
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
 * whether the window is out of sight. Returns how to refresh it and how to
 * give it a new unread count.
 */
function accountsTray<Window extends WindowPort>(
  { deps, chrome, window }: OpeningWiring<Window>,
  running: () => RunningAccounts<OpenedAccount>,
  visibility: Visibility,
  screens: Screens,
): { readonly refresh: () => void; readonly setUnread: (unread: number) => void } {
  if (deps.headless) {
    // Headless, a tray has nobody to show it to, and no display to show it on.
    return { refresh: () => undefined, setUnread: () => undefined };
  }
  let unread = 0;
  const port = deps.tray.create();
  followTrayIconSetting(port, { ...deps.tray, platform: deps.platform, settings: deps.settings });
  const update = setUpTray(port, window, trayActions(deps, chrome, running, screens));
  const refresh = (): void => {
    update({
      unread,
      accounts: summaries(running()),
      windowShown: visibility.visible(),
      doNotDisturb: deps.settings.current().general.doNotDisturb,
      sharing: [...screens.shares.sharing()],
      privacyScreen: screens.privacy.covered(),
      agents: deps.settings.current().agents.enabled,
    });
  };
  return {
    refresh,
    setUnread: (total) => {
      unread = total;
      refresh();
    },
  };
}

/** Mutes the sound of silenced accounts out of sight; run again on every change. */
export function keepQuiet<Window extends WindowPort>(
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
  readonly visibility: Visibility;
  /** Shows the accounts, their shares and do not disturb anew. */
  readonly refresh: () => void;
  readonly setUnread: (total: number) => void;
  readonly privacy: PrivacyScreen;
}

/**
 * What shows the accounts outside their pages: the tray and the sidebar,
 * with their unread counts and running screen shares (#161).
 */
export function accountIndicators<Window extends WindowPort>(
  wiring: OpeningWiring<Window>,
  running: () => RunningAccounts<OpenedAccount>,
  signals: () => AccountSignals,
  avatars: () => AccountAvatars,
  menuChanged: () => void,
): AccountIndicators {
  const { deps, chrome, window } = wiring;
  const privacy = privacyScreenOf(deps, window, running, () => {
    refresh();
    menuChanged();
  });
  const shares = trackShares(deps.ipc, {
    views: wiring.security.views,
    origin: wiring.origin,
    onChange: () => {
      refresh();
    },
    warn: deps.warn,
  });
  const visibility = trackVisibility(window, () => {
    // The tray's Show or Hide follows the window.
    refresh();
    keepQuiet(deps, running(), visibility);
  });
  const tray = accountsTray(wiring, running, visibility, { shares, privacy });
  const sidebar = chrome.attachSidebar((renderer) => deps.createSidebar(window, renderer));
  const refresh = (): void => {
    tray.refresh();
    const source = sidebarSource(deps.settings.current(), running(), signals(), shares, avatars());
    sidebar(source);
  };
  const setUnread = (total: number): void => {
    tray.setUnread(total);
    refresh();
  };
  return { visibility, refresh, setUnread, privacy };
}

/** The privacy screen over every account's WhatsApp, which looks again on focus changes. */
function privacyScreenOf<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  window: Window,
  running: () => RunningAccounts<OpenedAccount>,
  onChange: () => void,
): PrivacyScreen {
  const privacy = createPrivacyScreen({
    settings: deps.settings,
    pages: () =>
      running()
        .opened()
        .map(({ page }) => page.contents),
    focused: () => window.isFocused(),
    idleSeconds: deps.idleSeconds,
    every: setInterval,
    onChange,
  });
  window.on('focus', privacy.update);
  window.on('blur', privacy.update);
  return privacy;
}
