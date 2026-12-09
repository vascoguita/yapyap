import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AssistantBarState } from '../../shared/api/assistant-bar-api.ts';
import type { HintId } from '../hints/hints.ts';
import { inPageAssistantBar } from './bar-page.ts';

const STATE: AssistantBarState = {
  working: true,
  suggestions: ['On my way'],
  notice: null,
  polish: 'soften',
  model: 'Haiku',
  chat: 'Ana',
  collapsed: false,
  writing: false,
  summary: null,
};

function fakePage() {
  return {
    executeJavaScriptInIsolatedWorld: vi.fn<
      (world: number, scripts: { code: string }[]) => Promise<unknown>
    >(() => Promise.resolve(undefined)),
  };
}

/** The code a render ran in the page's adapter world. */
function codeOf(page: ReturnType<typeof fakePage>, call = -1): string {
  const [world, scripts] = page.executeJavaScriptInIsolatedWorld.mock.calls.at(call) ?? [];
  expect(world).toBe(1000);
  return scripts?.[0]?.code ?? '';
}

/** The content a render sent, read back from its code: the bar's, or the rewrite button's. */
function contentOf(page: ReturnType<typeof fakePage>, call = -1, of = 'footer'): unknown {
  const pattern = new RegExp(String.raw`\(document, globalThis, (\{.*?\}), \{"${of}"`);
  return JSON.parse(pattern.exec(codeOf(page, call))?.[1] ?? 'null');
}

function setup() {
  let active = fakePage();
  const onScreen = vi.fn(() => true);
  let state = STATE;
  const hint = vi.fn((): HintId | null => null);
  const view = inPageAssistantBar(() => state, { activePage: () => active, onScreen, hint });
  return {
    view,
    onScreen,
    hint,
    page: () => active,
    switchTo: (page: ReturnType<typeof fakePage>) => {
      active = page;
    },
    setState: (next: AssistantBarState) => {
      state = next;
    },
  };
}

describe('inPageAssistantBar', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the suggestions and the notice in the active page’s adapter world, in the user’s words', () => {
    const t = setup();
    t.view.show(true);
    expect(contentOf(t.page())).toEqual({
      visible: true,
      hint: null,
      labels: {
        label: 'AI Assistant',
        suggestions: 'Suggested replies',
        use: 'Puts this reply in the message box, for you to edit or send.',
        collapse: 'Hide suggestions',
        expand: 'Show suggestions',
        folded: 'Suggestions',
        writing: 'Writing suggestions…',
        close: 'Close',
        summarizing: 'Writing the summary…',
        closeSummary: 'Close Summary',
      },
      suggestions: ['On my way'],
      notice: null,
      chat: 'Ana',
      collapsed: false,
      writing: false,
      summary: null,
    });
    const notice = {
      text: 'Softened. Edit it or send as is.',
      button: { id: 'undo', label: 'Undo' },
    } as const;
    t.setState({ ...STATE, notice });
    t.view.publish(STATE);
    expect(contentOf(t.page())).toEqual(expect.objectContaining({ notice }));
    t.view.show(false);
    expect(contentOf(t.page())).toEqual(expect.objectContaining({ visible: false }));
  });

  it('words the summary in the user’s language (#705)', () => {
    const t = setup();
    const points = ['Ben asks you to drive.', 'Ana sent a photo.'];
    const shown = { stage: 'shown', count: 12, points, covered: 2, problem: null } as const;
    t.setState({ ...STATE, summary: shown });
    t.view.show(true);
    expect(contentOf(t.page())).toEqual(
      expect.objectContaining({
        summary: {
          stage: 'shown',
          title: 'Summary of 12 unread messages',
          ready: 'The summary of 12 unread messages is ready.',
          points,
          covers: 'Covers the newest 2, as your history limit allows.',
          problem: '',
          retry: '',
        },
      }),
    );
    const summaryOf = () => (contentOf(t.page()) as { summary: unknown }).summary;
    t.setState({ ...STATE, summary: { ...shown, count: 10, covered: 0 } });
    t.view.publish(STATE);
    expect(summaryOf()).toMatchObject({ covers: '' });
    const problem = { text: 'Claude (Anthropic) could not be reached.', retry: true };
    const failed = {
      ...shown,
      stage: 'failed',
      count: 1,
      points: [],
      covered: 0,
      problem,
    } as const;
    t.setState({ ...STATE, summary: failed });
    t.view.publish(STATE);
    expect(summaryOf()).toMatchObject({
      title: 'Summary of 1 unread message',
      problem: problem.text,
      retry: 'Try Again',
    });
    t.setState({ ...STATE, summary: { ...failed, problem: { ...problem, retry: false } } });
    t.view.publish(STATE);
    expect(summaryOf()).toMatchObject({ retry: '' });
  });

  it('renders the message box’s rewrite button with the bar, each on its own', () => {
    const t = setup();
    t.view.show(true);
    const code = codeOf(t.page());
    expect(code).toMatch(
      /^\(\(\) => \{ try \{ \(function renderAssistantBar[\s\S]+\} catch \{[^}]*\} try \{ \(function renderComposerTool[\s\S]+\} catch \{[^}]*\} \}\)\(\)$/,
    );
    expect(contentOf(t.page(), -1, 'field')).toEqual({
      visible: true,
      working: true,
      current: 'soften',
      options: [
        { value: 'polish', label: 'Polish', hint: 'Fix mistakes, keep your words' },
        { value: 'shorten', label: 'Shorten', hint: 'Same message, fewer words' },
        { value: 'elaborate', label: 'Elaborate', hint: 'Fuller and clearer, from the chat' },
        { value: 'soften', label: 'Soften', hint: 'Gentler, friendlier tone' },
        { value: 'formalize', label: 'Formalize', hint: 'Polite and professional' },
      ],
      labels: {
        label: 'Rewrite with AI',
        more: 'Choose how to rewrite',
        settings: 'AI Assistant settings',
        model: 'Model: Haiku',
      },
    });
    t.view.show(false);
    expect(contentOf(t.page(), -1, 'field')).toEqual(expect.objectContaining({ visible: false }));
  });

  it('shows YapYap’s tip in the user’s words, even with the assistant off, and only the tip then (#706)', () => {
    const t = setup();
    t.hint.mockReturnValue('blurWhenIdle');
    t.view.show(false);
    expect(contentOf(t.page())).toEqual(
      expect.objectContaining({
        visible: true,
        suggestions: [],
        notice: null,
        writing: false,
        summary: null,
        hint: {
          label: 'Tip',
          text: 'Your chats stayed on screen while you were away. Blur them next time?',
          action: 'Blur When Away',
          later: 'Later',
          never: 'Don’t Show Again',
          whenTyping: false,
        },
      }),
    );
    expect(contentOf(t.page(), -1, 'field')).toEqual(expect.objectContaining({ visible: false }));
    vi.advanceTimersByTime(1000);
    expect(t.page().executeJavaScriptInIsolatedWorld).toHaveBeenCalledTimes(2);
    t.hint.mockReturnValue('spelling');
    t.view.show(true);
    expect(contentOf(t.page())).toMatchObject({
      suggestions: ['On my way'],
      hint: { action: 'Choose Languages…', whenTyping: true },
    });
    t.hint.mockReturnValue(null);
    t.view.show(false);
    vi.advanceTimersByTime(3000);
    expect(contentOf(t.page())).toEqual(expect.objectContaining({ visible: false, hint: null }));
    expect(t.page().executeJavaScriptInIsolatedWorld).toHaveBeenCalledTimes(4);
  });

  it('waits for a slow page before putting the assistant back again (#826)', async () => {
    const t = setup();
    t.view.show(true);
    t.page().executeJavaScriptInIsolatedWorld.mockReturnValue(new Promise(() => undefined));
    await vi.advanceTimersByTimeAsync(5000);
    expect(t.page().executeJavaScriptInIsolatedWorld).toHaveBeenCalledTimes(2);
  });

  it('takes the assistant out of a page whose account is no longer on screen', () => {
    const t = setup();
    const first = t.page();
    t.view.show(true);
    const second = fakePage();
    t.switchTo(second);
    t.view.publish(STATE);
    expect(contentOf(first)).toEqual(expect.objectContaining({ visible: false }));
    expect(contentOf(second)).toEqual(expect.objectContaining({ visible: true }));
    t.view.publish(STATE);
    expect(first.executeJavaScriptInIsolatedWorld).toHaveBeenCalledTimes(2);
  });

  it('puts the assistant back every second while it shows and the window is on screen', () => {
    const t = setup();
    t.view.show(true);
    t.view.show(true);
    vi.advanceTimersByTime(1000);
    expect(t.page().executeJavaScriptInIsolatedWorld).toHaveBeenCalledTimes(3);
    t.onScreen.mockReturnValue(false);
    vi.advanceTimersByTime(3000);
    expect(t.page().executeJavaScriptInIsolatedWorld).toHaveBeenCalledTimes(3);
    t.onScreen.mockReturnValue(true);
    t.view.show(false);
    vi.advanceTimersByTime(3000);
    expect(t.page().executeJavaScriptInIsolatedWorld).toHaveBeenCalledTimes(4);
  });

  it('shrugs off a page that cannot run it, now or at once', async () => {
    const t = setup();
    t.page().executeJavaScriptInIsolatedWorld.mockRejectedValueOnce(new Error('loading'));
    t.page().executeJavaScriptInIsolatedWorld.mockImplementationOnce(() => {
      throw new Error('Object has been destroyed');
    });
    t.view.show(true);
    t.view.show(true);
    await vi.runOnlyPendingTimersAsync();
    expect(t.page().executeJavaScriptInIsolatedWorld).toHaveBeenCalledTimes(3);
  });
});
