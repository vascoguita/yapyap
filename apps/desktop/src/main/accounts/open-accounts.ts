import { unreadInTitle } from '../../adapter/page-state.ts';
import { accountAvatars, type AccountAvatars } from './avatars.ts';
import type { AccountMenu } from '../chrome/feature.ts';
import { watchConnectivity } from '../connectivity/connectivity.ts';
import { PRODUCT_NAME } from '../identity/product.ts';
import { followZoomSetting } from '../appearance/zoom.ts';
import type { PrivacyScreen } from '../privacy/privacy-screen.ts';
import { followHiddenReadsSetting } from '../privacy/hidden-reads.ts';
import { watchMemory } from '../recovery/memory-watchdog.ts';
import { accountSignals, type AccountSignals } from './account-signals.ts';
import { partitionOf, type Account } from './accounts.ts';
import { contextMenuFor, guardAccountSession } from '../app/account-session.ts';
import { runAccounts, type RunningAccounts } from './running.ts';
import { readDraft, replaceDraft } from '../notifications/reply.ts';
import { readOpenChat } from '../assistant/chat-reading.ts';
import { agentPageOf } from '../agents/agent-page.ts';
import { unreadBadge } from '../badge/unread-badge.ts';
import type {
  AccountContents,
  AccountWiring,
  OpenedAccount,
  OpeningWiring,
  StartDependencies,
  WindowPort,
} from '../app/start-types.ts';
import { notifyFor } from '../notifications/account-notifications.ts';
import { pageOf, summaries } from './account-summaries.ts';
import {
  type AccountIndicators,
  accountIndicators,
  keepQuiet,
} from '../tray/account-indicators.ts';

/** Its memory, its zoom and hidden reads, and its title, which carries the unread count. */
function watchAccountPage<Window extends WindowPort>(
  { deps, window, signals, avatars, notifiers }: AccountWiring<Window>,
  contents: AccountContents,
  account: Account,
): void {
  watchMemory(contents, {
    metrics: deps.appMetrics,
    limitMb: () => deps.settings.current().reliability.memoryWatchdogMb,
    focused: () => window.isFocused(),
    idleSeconds: deps.idleSeconds,
    every: setInterval,
    stop: clearInterval,
    warn: deps.warn,
  });
  followZoomSetting(contents, deps.settings);
  followHiddenReadsSetting(contents, deps.settings);
  deps.customCode.attach(contents, account.id);
  contents.on('page-title-updated', (_event, title) => {
    signals.pageTitle(account.id, title);
    // WhatsApp never withdraws its notifications once their chats are read (#398),
    // and docks such as GNOME's count what is left in the notification list.
    if (unreadInTitle(title) === 0) {
      notifiers.byPage.get(contents)?.closeAll();
    }
    // WhatsApp retitles its page as chats come and go, a cheap moment to look again.
    void avatars.refresh(account.id, contents);
  });
}

/** Opens an account's views, hidden, and everything that watches or serves its WhatsApp. */
function openAccount<Window extends WindowPort>(
  wiring: AccountWiring<Window>,
  account: Account,
): OpenedAccount {
  const { deps, chrome, window, origin } = wiring;
  const { session, proxied, permissions } = guardAccountSession(deps, wiring, account);
  const host = deps.createAccountHost(window, {
    partition: partitionOf(account),
    preload: deps.whatsAppPreload,
    // The session's setting decides whether anything is checked (#73).
    spellcheck: true,
  });
  const contents = host.webContents;
  contextMenuFor(wiring, contents, session);
  const notifier = notifyFor(wiring, account, contents);
  const view = {
    zone: 'whatsapp',
    home: origin,
    label: account.name,
    account: account.id,
  } as const;
  wiring.security.views.set(contents, view);
  const recovery = chrome.attachRecovery(contents, origin, host.createOverlay);
  watchAccountPage(wiring, contents, account);
  wiring.proxy.guardCalls(contents, account.id);
  // Nothing loads before the proxy is set; a failed load is reported by the recovery monitor.
  const loaded = proxied
    .then(() => contents.loadURL(wiring.firstUrl(account)))
    .then(reportedElsewhere, reportedElsewhere);
  const close = (): void => {
    recovery.detach();
    notifier.closeAll();
    wiring.notifiers.all.delete(notifier);
    host.close();
  };
  return { ...host, close, contents, reconnect: recovery.reconnect, loaded, permissions };
}

/** Deletes a removed account's WhatsApp data; its folder goes at the next start. */
async function forgetAccount<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  signals: AccountSignals,
  avatars: AccountAvatars,
  account: Account,
): Promise<void> {
  signals.forget(account.id);
  avatars.forget(account.id);
  deps.chatListWidths.forget(account.id);
  deps.forgetAccountElsewhere(account.id);
  const session = deps.sessionOf(partitionOf(account));
  await session.clearStorageData();
  await session.clearCache();
}

/** A failed page load needs no handling here: the recovery monitor reports it. */
const reportedElsewhere = (): undefined => undefined;

/** What the Account menu shows and does. */
function accountMenu(
  running: RunningAccounts<OpenedAccount>,
  warn: (message: string) => void,
  privacy: PrivacyScreen,
  origin: string,
): AccountMenu {
  return {
    privacyScreen: privacy.covered(),
    togglePrivacyScreen: privacy.toggle,
    entries: summaries(running),
    activeContents: () => running.active().page.contents,
    readActiveChat: (messages) => readOpenChat(running.active().page.contents, messages),
    replaceDraft: (text) => replaceDraft(running.active().page.contents, text),
    readDraft: () => readDraft(running.active().page.contents),
    agentPage: (id) => {
      const page = pageOf(running, id);
      return page && agentPageOf(page.contents, origin);
    },
    switchTo: running.switchTo,
    add: running.add,
    update: running.update,
    permissions: (id) => pageOf(running, id)?.permissions.allowed(),
    forgetPermissions: (id) => {
      pageOf(running, id)?.permissions.forget();
    },
    remove: (id) =>
      running.remove(id).catch(() => {
        warn('Could not delete the data of a removed account.');
        return true;
      }),
  };
}

/** The window's title and the app badge, from every account's page title. */
function windowSignals<Window extends WindowPort>(
  deps: Pick<StartDependencies<Window>, 'badge' | 'platform'>,
  window: Window,
  tray: (unread: number) => void,
): AccountSignals {
  const badge = unreadBadge({
    ...deps.badge,
    platform: deps.platform,
    setOverlayIcon: window.setOverlayIcon.bind(window),
  });
  return accountSignals({
    setTitle: (title) => {
      window.setTitle(title);
    },
    showUnread: (total) => {
      badge(total);
      tray(total);
    },
    initialTitle: PRODUCT_NAME,
  });
}

/** Each account's profile photo, which refreshes the sidebar when one changes (#87). */
function avatarsFor<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  origin: string,
  indicators: Pick<AccountIndicators, 'refresh'>,
): AccountAvatars {
  return accountAvatars({
    home: origin,
    toDataUrl: deps.avatarImage,
    now: Date.now,
    onChange: () => {
      indicators.refresh();
    },
    schedule: setTimeout,
    cancel: clearTimeout,
  });
}

/** Every enabled account, in its own view of the main window; the active one shows. */
export function openAccounts<Window extends WindowPort>(
  wiring: OpeningWiring<Window>,
): RunningAccounts<OpenedAccount> {
  const { deps, chrome, window } = wiring;
  const menuChanged = (): void => {
    chrome.setAccountMenu(accountMenu(running, deps.warn, indicators.privacy, wiring.origin));
  };
  const indicators: AccountIndicators = accountIndicators(
    wiring,
    () => running,
    () => signals,
    () => avatars,
    menuChanged,
  );
  const signals: AccountSignals = windowSignals(deps, window, indicators.setUnread);
  const avatars: AccountAvatars = avatarsFor(deps, wiring.origin, indicators);
  const changed = (): void => {
    signals.activate(running.active().account.id);
    wiring.chatList.refresh();
    menuChanged();
    indicators.refresh();
    keepQuiet(deps, running, indicators.visibility);
  };
  wiring.proxy.useAccounts(deps.accounts.accounts);
  const running: RunningAccounts<OpenedAccount> = runAccounts({
    accounts: deps.accounts,
    open: (account) =>
      openAccount({ ...wiring, signals, avatars, running: () => running }, account),
    save: (accounts) => {
      deps.saveAccounts(accounts);
      wiring.proxy.useAccounts(accounts.accounts);
    },
    forget: (account) => forgetAccount(deps, signals, avatars, account),
    newId: deps.newAccountId,
    onChange: changed,
  });
  changed();
  followChanges(deps, signals, running, changed);
  return running;
}

/** Shows the accounts anew when settings change, and reconnects them when the network returns. */
function followChanges<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  signals: AccountSignals,
  running: RunningAccounts<OpenedAccount>,
  changed: () => void,
): void {
  // The menu and the tray show do not disturb, and it decides what is muted.
  deps.settings.onChange(changed);
  reconnectWhenOnline(deps, signals, running);
}

/** Marks the title while offline, and reloads every account when the network returns. */
function reconnectWhenOnline<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  signals: AccountSignals,
  running: RunningAccounts<OpenedAccount>,
): void {
  watchConnectivity({
    isOnline: deps.isOnline,
    onResume: deps.onResume,
    every: setInterval,
    schedule: setTimeout,
    onChange: signals.setOnline,
    reconnect: () => {
      for (const { page } of running.opened()) {
        page.reconnect();
      }
    },
  });
}
