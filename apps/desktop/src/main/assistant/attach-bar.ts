import { listenToAssistantBar } from './assistant-bar-ipc.ts';
import { followOpenChat } from './auto-suggest.ts';
import { inPageAssistantBar } from './bar-page.ts';
import { createHints, type Answered, type Hints } from '../hints/hints.ts';
import type { RunningAccounts } from '../accounts/running.ts';
import type {
  AccountContents,
  OpenedAccount,
  OpeningWiring,
  StartDependencies,
  WindowPort,
} from '../app/start-types.ts';

type BarWiring<Window extends WindowPort> = Pick<
  OpeningWiring<Window>,
  'deps' | 'chrome' | 'window' | 'security' | 'origin'
>;

/** The assistant in the active account's WhatsApp, heard from there alone (ADR 0013). */
export function attachAssistantBar<Window extends WindowPort>(
  { deps, chrome, window, security, origin }: BarWiring<Window>,
  running: RunningAccounts<OpenedAccount>,
  answered: Answered,
): void {
  const activePage = (): AccountContents => running.active().page.contents;
  chrome.attachAssistantBar((bar) => {
    const hints = hintsFor(deps, window, chrome, answered, () => {
      view.publish(bar.state());
    });
    listenToAssistantBar(deps.ipc, bar, {
      origin,
      activePage,
      openSettings: chrome.openAssistantSettings,
      hint: hints.choose,
      views: security.views,
      warn: deps.warn,
    });
    const onScreen = (): boolean => window.isVisible() && window.isFocused();
    followOpenChat({
      activePage,
      enabled: () => deps.settings.current().assistant.enabled,
      onScreen,
      found: bar.found,
      opened: bar.opened,
      arrived: bar.arrived,
      sent: bar.sent,
      cleared: bar.cleared,
      every: setInterval,
      focused: (callback) => window.on('focus', callback),
    });
    const view = inPageAssistantBar(bar.state, { activePage, onScreen, hint: hints.current });
    return view;
  });
}

/** YapYap's one-time tips, shown in the assistant's bar (#706). */
function hintsFor<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  window: Window,
  chrome: Pick<BarWiring<Window>['chrome'], 'openSpellingSettings'>,
  answered: Answered,
  changed: () => void,
): Hints {
  return createHints({
    answered,
    settings: deps.settings,
    platform: deps.platform,
    idleSeconds: deps.idleSeconds,
    onScreen: () => window.isVisible(),
    every: setInterval,
    openSpelling: chrome.openSpellingSettings,
    onChange: changed,
  });
}
