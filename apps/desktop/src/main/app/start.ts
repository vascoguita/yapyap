import type { ChromeRuntime } from '../chrome/feature.ts';
import { answeredIn, type Answered } from '../hints/hints.ts';
import { followThemeSetting } from '../appearance/theme.ts';
import { chromeUserAgent } from '../identity/user-agent.ts';
import { describeGraphics, type Graphics } from '../recovery/gpu-safe-mode.ts';
import type { ProxyController } from '../network/proxy.ts';
import { describeDisplayBackend } from '../display/backend.ts';
import { secureSession, type SecurityDependencies } from '../security/security.ts';
import type { ViewRegistry } from '../security/views.ts';
import type { Account } from '../accounts/accounts.ts';
import { followProxy } from './account-session.ts';
import type { RunningAccounts } from '../accounts/running.ts';
import { claimSingleInstance, type Instances, type LinkPage } from './instances.ts';
import { chatLinkInArguments } from '../navigation/deep-link.ts';
import { quitOnShutdown } from './shutdown.ts';
import { showWhenPageReady } from '../window/show-when-ready.ts';
import { focusPageWithWindow } from '../window/focus-page.ts';
import { syncAutostartSetting } from '../autostart/autostart.ts';
import { followSpellingSetting } from '../spelling/spelling.ts';
import { showPairingCodes } from '../headless/pairing.ts';
import {
  beforeReady,
  applyDisplayBackend,
  watchCrashes,
  announceStartup,
  whatsAppOrigin,
  signInToProxies,
  takeGlobalShortcuts,
  openMainWindow,
  refusal,
  startupNotices,
  windowStartsHidden,
} from './startup.ts';
import type {
  AccountContents,
  OpenedAccount,
  PickInApp,
  SessionSecurity,
  StartDependencies,
  WindowPort,
} from './start-types.ts';
import { listenToNotifications } from '../notifications/account-notifications.ts';
import { openAccounts } from '../accounts/open-accounts.ts';
import { attachAssistantBar } from '../assistant/attach-bar.ts';
import { attachChatList } from '../chat-list/attach-chat-list.ts';

/**
 * Sessions are guarded before the app is ready, but YapYap's picker only
 * exists once chrome is up: until then, requests are denied.
 */
function latePicker(): { readonly pick: PickInApp; readonly bind: (pick: PickInApp) => void } {
  let bound: PickInApp | undefined;
  return {
    pick: (contents) => bound?.(contents) ?? Promise.resolve(undefined),
    bind: (pick) => {
      bound = pick;
    },
  };
}

/** The window-wide parts: chat links, focus, and showing the window. */
function wireMainWindow<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  window: Window,
  running: RunningAccounts<OpenedAccount>,
): LinkPage {
  const activePage = (): AccountContents => running.active().page.contents;
  const page: LinkPage = { loadURL: (url) => activePage().loadURL(url) };
  focusPageWithWindow(window, {
    focus: () => {
      activePage().focus();
    },
  });
  showWhenPageReady(window, windowStartsHidden(deps), activePage());
  return page;
}

/**
 * Opens a chat link from the command line in the account YapYap starts on,
 * and only the first time that account loads.
 */
function chatLinkOnce(
  link: string | undefined,
  startsOn: string,
  origin: string,
): (account: Account) => string {
  let pending = link;
  return (account) => {
    if (account.id !== startsOn || pending === undefined) {
      return origin;
    }
    const target = pending;
    pending = undefined;
    return target;
  };
}

/** Shows each logged-out account's login code in the terminal (ADR 0021). */
function pairInTerminal<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  running: RunningAccounts<OpenedAccount>,
): void {
  showPairingCodes({
    accounts: () =>
      running.opened().map(({ account, page }) => ({
        id: account.id,
        name: account.name,
        page: page.contents,
      })),
    terminal: deps.terminal,
    every: setInterval,
  });
}

/** Opens the main window with every account, and waits for their first loads. Returns `hints.json`'s state. */
async function openWindow<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  chrome: ChromeRuntime,
  security: SessionSecurity,
  instances: Instances,
  origin: string,
  proxy: ProxyController,
): Promise<Answered> {
  // The tips, the close-to-tray notice and the welcome share `hints.json`, so one place writes it.
  const answered = answeredIn(deps.hintsFile, deps.warn);
  const window = openMainWindow(deps, answered);
  takeGlobalShortcuts(deps, window);
  const { headless } = deps;
  const chatList = attachChatList(deps, window, security, origin);
  const running = openAccounts({
    deps,
    chrome,
    security,
    window,
    origin,
    proxy,
    chatList,
    firstUrl: chatLinkOnce(chatLinkInArguments(deps.argv, origin), deps.accounts.active, origin),
    notifiers: listenToNotifications(deps, security.views, origin),
    spelling: followSpellingSetting(deps.settings, deps.systemLanguages, deps.dictionaries),
  });
  chatList.follow(() => ({
    account: running.active().account.id,
    page: running.active().page.contents,
  }));
  // Headless, nobody sees the bar, and its looks at a loading page would pile up.
  if (!headless) {
    attachAssistantBar({ deps, chrome, window, security, origin }, running, answered);
  }
  instances.attach(window, wireMainWindow(deps, window, running));
  if (headless) {
    pairInTerminal(deps, running);
  }
  // A failed load must not end startup: the monitor shows the recovery screen.
  await Promise.all(running.opened().map(({ page }) => page.loaded));
  return answered;
}

/**
 * The first launch opens the welcome over WhatsApp, and saves the default
 * settings, so the welcome never opens again (#84). Headless, nobody would
 * see it, and the run saves settings, such as the agents' port, so the next
 * launch would not count as the first: `hints.json` keeps the welcome due
 * for the first desktop launch (ADR 0021).
 */
function welcomeOnFirstRun<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  chrome: ChromeRuntime,
  answered: Answered,
): void {
  const left = answered.welcomeDue();
  if (!deps.settings.firstRun && !left) {
    return;
  }
  if (deps.headless) {
    answered.setWelcomeDue(true);
    return;
  }
  // Saving the defaults as they are is what makes the next launch not the first.
  deps.settings.update((settings) => settings);
  if (left) {
    answered.setWelcomeDue(false);
  }
  chrome.openWelcome();
}

/** How YapYap presents itself to WhatsApp: the bundled Chromium, as desktop Chrome. */
function browserIdentity<Window extends WindowPort>(
  deps: StartDependencies<Window>,
): SecurityDependencies['identity'] {
  return {
    userAgent: chromeUserAgent(deps.platform, deps.chromeVersion),
    chromeVersion: deps.chromeVersion,
  };
}

/**
 * Tells the user about startup and a past crash. Headless, nobody could
 * answer the dialogs or see a notification, so the notices go to the
 * terminal, and updates and crash review wait for a desktop launch.
 */
function announceUnlessHeadless<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  graphics: Graphics,
  reportCrash: () => void,
): void {
  if (deps.headless) {
    for (const notice of startupNotices(deps.settings, graphics)) {
      deps.terminal.write(`${notice}\n`);
    }
    return;
  }
  announceStartup(deps, graphics);
  reportCrash();
}

export async function startApp<Window extends WindowPort>(
  deps: StartDependencies<Window>,
): Promise<void> {
  const { app, warn } = deps;
  const refused = refusal(deps);
  if (refused !== undefined) {
    await refused;
    return;
  }
  const origin = whatsAppOrigin(deps.env, warn);
  const instances = claimSingleInstance(app, origin, warn);
  if (instances === undefined) {
    return;
  }
  quitOnShutdown(deps.shutdown, () => {
    app.quit();
  });
  const reportCrash = watchCrashes(deps);
  const views: ViewRegistry = new WeakMap();
  const identity = browserIdentity(deps);
  const picker = latePicker();
  const display = applyDisplayBackend(deps);
  const capture = deps.capture(picker.pick, display.active === 'wayland');
  const security = { ...deps, capture, views, identity };
  const graphics = beforeReady(deps, security);

  await app.whenReady();
  secureSession(deps.defaultSession(), security);
  const proxy = await followProxy(deps);
  followThemeSetting(deps.nativeTheme, deps.settings);
  syncAutostartSetting(deps.autostart, deps.settings, warn);
  const rendering = `${describeGraphics(graphics)}, display ${describeDisplayBackend(display)}`;
  const chrome = deps.chrome.afterReady(views, warn, rendering);
  signInToProxies(deps, chrome);
  picker.bind(chrome.pickCaptureSource);
  announceUnlessHeadless(deps, graphics, () => {
    reportCrash(chrome.technicalDetails);
  });
  const answered = await openWindow(deps, chrome, security, instances, origin, proxy);
  welcomeOnFirstRun(deps, chrome, answered);
}

/**
 * Starts YapYap for the main entry, which must not await it (Playwright holds
 * back the ready event until the entry finishes evaluating), and hands a
 * failed start to `failed` rather than leaving a rejected promise.
 */
export async function startAppReporting<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  failed: (error: unknown) => void,
): Promise<void> {
  try {
    await startApp(deps);
  } catch (error) {
    failed(error);
  }
}
