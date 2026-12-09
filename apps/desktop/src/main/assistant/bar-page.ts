import {
  assistantBarRender,
  type BarContent,
  type HintContent,
} from '../../adapter/assistant-bar.ts';
import { composerToolRender, type ToolContent } from '../../adapter/composer-tool.ts';
import { runInAdapterWorld, type AdapterPage } from '../../adapter/world.ts';
import type { AssistantBarState, BarSummary } from '../../shared/api/assistant-bar-api.ts';
import { en } from '../../shared/messages/en.ts';
import type { HintId } from '../hints/hints.ts';
import { oneAtATime } from '../support/one-at-a-time.ts';
import { POLISH_STYLES } from './rewrites.ts';

/** Where the assistant shows and sends its state, once the main window has accounts. */
export interface AssistantBarView {
  readonly show: (visible: boolean) => void;
  readonly publish: (state: AssistantBarState) => void;
}

/**
 * How often the assistant is put back while it shows. WhatsApp drops it
 * whenever it redraws a chat, and the adapter adds no observers to its
 * page, so a cheap render that changes nothing when nothing changed stands
 * in for one.
 */
const RENDER_EVERY_MS = 1000;

export interface InPageBarPort {
  /** The WhatsApp page of the account on screen. */
  readonly activePage: () => AdapterPage;
  /** Whether the main window is visible and focused, the only time the assistant needs putting back. */
  readonly onScreen: () => boolean;
  /** YapYap's tip to show above the message box, if any, even with the assistant off (#706). */
  readonly hint: () => HintId | null;
}

/** A tip in the user's words; spelling's waits for typing, where it applies (#706). */
function hintContentOf(id: HintId | null): HintContent | null {
  if (id === null) {
    return null;
  }
  const text = en.assistant.bar.hints;
  return {
    label: text.label,
    text: text[id].text,
    action: text[id].action,
    later: text.later,
    never: text.never,
    whenTyping: id === 'spelling',
  };
}

/** With the assistant off, the bar holds only YapYap's tip. */
const QUIET: Pick<AssistantBarState, 'suggestions' | 'notice' | 'writing' | 'summary'> = {
  suggestions: [],
  notice: null,
  writing: false,
  summary: null,
};

/** The bar's labels in the user's words, and the state as plain JSON. */
function contentOf(
  assistant: AssistantBarState,
  visible: boolean,
  hint: HintContent | null,
): BarContent {
  const text = en.assistant.bar;
  const state = visible ? assistant : { ...assistant, ...QUIET };
  return {
    visible: visible || hint !== null,
    hint,
    labels: {
      label: text.label,
      suggestions: text.suggestions,
      use: text.use,
      collapse: text.collapse,
      expand: text.expand,
      folded: text.folded,
      writing: text.writing,
      close: text.close,
      summarizing: text.summarizing,
      closeSummary: text.closeSummary,
    },
    suggestions: state.suggestions,
    notice: state.notice,
    chat: state.chat,
    collapsed: state.collapsed,
    writing: state.writing,
    summary: summaryContentOf(state.summary),
  };
}

/** The summary in the user's words (#705). */
function summaryContentOf(summary: BarSummary | null): BarContent['summary'] {
  if (summary === null) {
    return null;
  }
  const text = en.assistant.bar;
  const { count, points, covered, problem } = summary;
  return {
    stage: summary.stage,
    title: text.summaryTitle({ count }),
    ready: text.summaryReady({ count }),
    points,
    covers: covered === 0 ? '' : text.summaryCovers({ count: covered }),
    problem: problem?.text ?? '',
    retry: problem?.retry === true ? text.retry : '',
  };
}

/** The message box's rewrite button (#609): its ways in the user's words, and the selected one. */
function toolContentOf(state: AssistantBarState, visible: boolean): ToolContent {
  const text = en.assistant;
  return {
    visible,
    working: state.working,
    current: state.polish,
    options: POLISH_STYLES.map((value) => ({
      value,
      label: text.bar.styles[value],
      hint: text.bar.styleHints[value],
    })),
    labels: {
      label: text.composer.label,
      more: text.composer.more,
      settings: text.composer.settings,
      model: text.composer.model({ model: state.model }),
    },
  };
}

/**
 * The bar and the message box's rewrite button, rendered in one call into
 * the page. Each is on its own, so a page that cannot take one still gets
 * the other.
 */
const renderCode = (state: AssistantBarState, visible: boolean, hint: HintContent | null): string =>
  `(() => { try { ${assistantBarRender(contentOf(state, visible, hint))}; } catch { /* The button still shows. */ } ` +
  `try { ${composerToolRender(toolContentOf(state, visible))}; } catch { /* The bar still shows. */ } })()`;

/** A page that went away, or one between loads, simply has neither until the next render. */
async function renderIn(
  page: AdapterPage,
  state: AssistantBarState,
  visible: boolean,
  hint: HintContent | null,
) {
  try {
    await runInAdapterWorld(page, renderCode(state, visible, hint));
  } catch {
    // Nothing to do: the next render tries again, and the page's text is never logged.
  }
}

/**
 * The assistant inside the active account's WhatsApp page, in and right
 * above the message box (ADR 0013). It renders the current state there
 * whenever it changes or the account on screen does, takes it out of the
 * page of an account no longer on screen, and puts it back about once a
 * second while it shows and the window is on screen. YapYap's tip keeps it
 * there too, even with the assistant off (#706).
 */
export function inPageAssistantBar(
  state: () => AssistantBarState,
  port: InPageBarPort,
): AssistantBarView {
  let visible = false;
  let timer: ReturnType<typeof setInterval> | undefined;
  let last: AdapterPage | undefined;
  const render = async (): Promise<void> => {
    const page = port.activePage();
    const leaving = last !== undefined && last !== page ? last : undefined;
    last = page;
    await Promise.all([
      leaving && renderIn(leaving, state(), false, null),
      renderIn(page, state(), visible, hintContentOf(port.hint())),
    ]);
  };
  // A page that answers slowly, as while it loads, gets one render at a time (#826).
  const renderOnce = oneAtATime(render);
  const tick = (): void => {
    if (port.onScreen()) {
      renderOnce();
    }
  };
  const publish = (): void => {
    const shows = visible || port.hint() !== null;
    if (shows !== (timer !== undefined)) {
      clearInterval(timer);
      timer = shows ? setInterval(tick, RENDER_EVERY_MS) : undefined;
    }
    void render();
  };
  return {
    show: (shown) => {
      visible = shown;
      publish();
    },
    publish,
  };
}
