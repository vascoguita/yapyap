import { isSilenced } from './quiet.ts';
import type { ViewRegistry } from '../security/views.ts';
import type { Account } from '../accounts/accounts.ts';
import type { RunningAccounts } from '../accounts/running.ts';
import { NOTIFICATION_CHANNELS } from '../../shared/api/notification-api.ts';
import { listenForNotifications } from './notification-ipc.ts';
import { accountNotifier, type AccountNotifier, type NotifierAccount } from './notifier.ts';
import { draftReply, supportsInlineReply } from './reply.ts';
import { bringToFront } from '../app/instances.ts';
import { pause } from '../support/pause.ts';
import type {
  AccountContents,
  AccountWiring,
  Notifiers,
  OpenedAccount,
  StartDependencies,
  WindowPort,
} from '../app/start-types.ts';

/** The account's name, to head its notifications when several accounts run. */
function headingOf(running: RunningAccounts<OpenedAccount>, id: string): string | undefined {
  const names = new Map(running.list().map((entry) => [entry.id, entry.name]));
  return running.opened().length > 1 ? names.get(id) : undefined;
}

/**
 * What an account's notifications do: a click brings its window forward,
 * switches to it and lets WhatsApp open the chat; a reply does the same,
 * then waits in the chat's message box for the user to send it (#60).
 */
function notifierAccount<Window extends WindowPort>(
  { deps, window, running, avatars }: AccountWiring<Window>,
  account: Account,
  contents: AccountContents,
): NotifierAccount {
  const open = (id: string): void => {
    bringToFront(window);
    running().switchTo(account.id);
    contents.send(NOTIFICATION_CHANNELS.click, id);
  };
  return {
    heading: () => headingOf(running(), account.id),
    silenced: () => {
      const { doNotDisturb } = deps.settings.current().general;
      return running()
        .list()
        .some((entry) => entry.id === account.id && isSilenced(doNotDisturb, entry));
    },
    onClick: open,
    onReply: (id, text) => {
      open(id);
      void draftReply(contents, text, { wait: pause, warn: deps.warn });
    },
    picture: (url) => avatars.picture(contents, url),
  };
}

/**
 * Shows an account's WhatsApp notifications, and finds them by the page
 * that showed them.
 */
export function notifyFor<Window extends WindowPort>(
  wiring: AccountWiring<Window>,
  account: Account,
  contents: AccountContents,
): AccountNotifier {
  const { deps } = wiring;
  const notifier = accountNotifier(
    {
      ...deps.notifications,
      privacy: () => {
        const { notificationSender, notificationText } = deps.settings.current().privacy;
        return { sender: notificationSender, text: notificationText };
      },
      inlineReply: supportsInlineReply(deps.platform),
      now: Date.now,
      wait: pause,
      warn: deps.warn,
    },
    notifierAccount(wiring, account, contents),
  );
  wiring.notifiers.byPage.set(contents, notifier);
  wiring.notifiers.all.add(notifier);
  return notifier;
}

/** Hears every account's notifications, and withdraws them all when YapYap quits. */
export function listenToNotifications<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  views: ViewRegistry,
  origin: string,
): Notifiers {
  const notifiers: Notifiers = { byPage: new WeakMap(), all: new Set() };
  listenForNotifications(deps.ipc, (sender) => notifiers.byPage.get(sender), {
    views,
    origin,
    warn: deps.warn,
  });
  deps.app.on('will-quit', () => {
    for (const notifier of notifiers.all) {
      notifier.closeAll();
    }
  });
  return notifiers;
}
