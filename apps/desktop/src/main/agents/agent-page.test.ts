import { describe, expect, it, vi } from 'vitest';
import { ADAPTER_WORLD_ID } from '../../adapter/world.ts';
import { CHAT_LIST_TO_TOP, chatOpenerStep, chatSurveyStep } from '../../adapter/open-chat.ts';
import { agentPageOf } from './agent-page.ts';

/** A WhatsApp page whose adapter world answers `answer`, whatever runs there. */
function contents(answer: unknown) {
  return {
    executeJavaScriptInIsolatedWorld: vi.fn<
      (world: number, scripts: { readonly code: string }[]) => Promise<unknown>
    >(() => Promise.resolve(answer)),
    insertText: vi.fn(() => Promise.resolve()),
    focus: vi.fn(),
    sendInputEvent: vi.fn(),
    loadURL: vi.fn<(url: string) => Promise<void>>(() => Promise.resolve()),
  };
}

const ORIGIN = 'https://web.whatsapp.com';

describe('agentPageOf', () => {
  /**
   * A page whose list answers each survey step, then each opening step, in
   * turn, scrolling the list to the top on its own code.
   */
  function listOf(surveys: unknown[], steps: unknown[] = []) {
    const page = contents(undefined);
    const codes: string[] = [];
    page.executeJavaScriptInIsolatedWorld.mockImplementation(
      (_world: number, [script]: { readonly code: string }[]) => {
        const code = script?.code ?? '';
        codes.push(code);
        if (code === CHAT_LIST_TO_TOP) {
          return Promise.resolve(true);
        }
        return Promise.resolve(code.includes('surveyChatStep') ? surveys.shift() : steps.shift());
      },
    );
    return { page, codes };
  }

  const once = { at: [72], step: 'end' };

  it('opens a chat only one chat is named, from the top of the list, in the adapter’s world', async () => {
    const { page, codes } = listOf([once], ['opened']);
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Ana')).toBe('opened');
    expect(page.executeJavaScriptInIsolatedWorld.mock.calls[0]?.[0]).toBe(ADAPTER_WORLD_ID);
    expect(codes).toEqual([
      CHAT_LIST_TO_TOP,
      chatSurveyStep('Ana'),
      CHAT_LIST_TO_TOP,
      chatOpenerStep('Ana'),
      CHAT_LIST_TO_TOP,
    ]);
    expect(wait.mock.calls).toEqual([[150], [150], [300]]);
  });

  it('counts a chat seen on two screens once, by its place in the list', async () => {
    const { page } = listOf(
      [
        { at: [0, 500], step: 'scrolled' },
        { at: [500], step: 'end' },
      ],
      ['opened'],
    );
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Mom')).toBe('ambiguous');
    const single = listOf(
      [
        { at: [500], step: 'scrolled' },
        { at: [500], step: 'end' },
      ],
      ['opened'],
    );
    expect(await agentPageOf(single.page, ORIGIN, wait).openChat('Rui')).toBe('opened');
  });

  it('opens none of the chats that share a name, and leaves the list at its top', async () => {
    const { page, codes } = listOf([{ at: [72, 144], step: 'end' }]);
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Mom')).toBe('ambiguous');
    expect(codes.some((code) => code === chatOpenerStep('Mom'))).toBe(false);
    expect(codes.at(-1)).toBe(CHAT_LIST_TO_TOP);
  });

  it('loads more of the list until the chat is there', async () => {
    const { page, codes } = listOf([once], ['scrolled', 'scrolled', 'opened']);
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Rui')).toBe('opened');
    expect(codes.filter((code) => code === chatOpenerStep('Rui'))).toHaveLength(3);
    expect(codes.at(-1)).toBe(CHAT_LIST_TO_TOP);
  });

  it('reports a chat the whole list does not have, and leaves the list at its top', async () => {
    const { page, codes } = listOf([
      { at: [], step: 'scrolled' },
      { at: [], step: 'end' },
    ]);
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Eva')).toBe('missing');
    expect(codes.at(-1)).toBe(CHAT_LIST_TO_TOP);
    expect(wait).not.toHaveBeenCalledWith(300);
  });

  it('reports a chat it saw once but could not open again', async () => {
    const { page } = listOf([once], ['end']);
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Eva')).toBe('missing');
  });

  it('reads a page that answers nothing sensible as the list’s end', async () => {
    const { page } = listOf([undefined]);
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Eva')).toBe('missing');
  });

  it('takes a name as shared when the list is longer than it looks through', async () => {
    const surveys = Array.from({ length: 100 }, () => ({ at: [] as number[], step: 'scrolled' }));
    surveys[0] = { at: [72], step: 'scrolled' };
    const { page, codes } = listOf(surveys, ['opened']);
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Eva')).toBe('ambiguous');
    expect(codes.filter((code) => code === chatSurveyStep('Eva'))).toHaveLength(60);
  });

  it('gives up opening after looking through a long list a screen at a time', async () => {
    const steps = Array.from({ length: 100 }, () => 'scrolled');
    const { page, codes } = listOf([once], steps);
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openChat('Eva')).toBe('missing');
    expect(codes.filter((code) => code === chatOpenerStep('Eva'))).toHaveLength(60);
  });

  it('waits a moment of real time by default', async () => {
    vi.useFakeTimers();
    const opening = agentPageOf(listOf([once], ['opened']).page, ORIGIN).openChat('Ana');
    await vi.advanceTimersByTimeAsync(600);
    expect(await opening).toBe('opened');
    vi.useRealTimers();
  });

  it('opens a number with WhatsApp’s own link, and names the chat that opens', async () => {
    const page = contents(null);
    let loaded = false;
    page.loadURL.mockImplementation(() => {
      loaded = true;
      return Promise.resolve();
    });
    // While WhatsApp starts again no chat is open; then the number's chat is.
    let looks = 0;
    page.executeJavaScriptInIsolatedWorld.mockImplementation(() => {
      looks += 1;
      return Promise.resolve(
        loaded && looks > 2 ? { name: 'Vasco Guita', group: false, messages: [] } : null,
      );
    });
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openPhone('447700900123')).toBe('Vasco Guita');
    expect(page.loadURL).toHaveBeenCalledWith('https://web.whatsapp.com/send?phone=447700900123');
    expect(wait.mock.calls).toEqual([[500], [500]]);
  });

  it('gives up when no chat opens, as for a number not on WhatsApp', async () => {
    const page = contents(null);
    page.loadURL.mockRejectedValueOnce(new Error('ERR_ABORTED'));
    page.executeJavaScriptInIsolatedWorld.mockRejectedValueOnce(new Error('Navigating.'));
    const wait = vi.fn(() => Promise.resolve());
    expect(await agentPageOf(page, ORIGIN, wait).openPhone('447700900999')).toBeNull();
    expect(wait).toHaveBeenCalledTimes(39);
  });

  it('reads and writes through the adapter and the message box', async () => {
    const page = contents(null);
    const agent = agentPageOf(page, ORIGIN);
    expect(await agent.readOpenChat(5)).toBeNull();
    expect(await agent.readDraft()).toBeNull();
    page.executeJavaScriptInIsolatedWorld.mockResolvedValue([]);
    expect(await agent.readUnread()).toEqual([]);
    page.executeJavaScriptInIsolatedWorld.mockResolvedValue(true);
    expect(await agent.replaceDraft('Hi')).toBe(true);
    expect(page.insertText).toHaveBeenCalledWith('Hi');
    expect(await agent.pressEnter()).toBe(true);
    expect(page.sendInputEvent).toHaveBeenCalledWith({ type: 'keyDown', keyCode: 'Enter' });
    expect(await agent.clearDraft()).toBe(true);
    expect(page.sendInputEvent).toHaveBeenCalledWith({ type: 'keyDown', keyCode: 'Backspace' });
  });
});
