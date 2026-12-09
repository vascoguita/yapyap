import {
  FOCUS_COMPOSER,
  parseDraft,
  READ_COMPOSER,
  SELECT_COMPOSER,
} from '../../adapter/composer.ts';
import { runInAdapterWorld, type AdapterPage } from '../../adapter/world.ts';

export interface ComposerContents extends AdapterPage {
  /** Typed into the focused element as the user's own input. */
  insertText(text: string): Promise<void>;
  /** Gives the page keyboard focus within its window. */
  focus(): void;
}

async function focused(contents: ComposerContents, code = FOCUS_COMPOSER): Promise<boolean> {
  // Typing goes to the page that has the keyboard, so WhatsApp's view takes
  // it first: a YapYap window, such as Settings, may still hold it (#376).
  contents.focus();
  const result = await runInAdapterWorld(contents, code).catch(() => false);
  return result === true;
}

/** Types `text` into the message box once `code` has focused it; false when no chat is open. */
export async function typeInComposer(
  contents: ComposerContents,
  text: string,
  code = FOCUS_COMPOSER,
): Promise<boolean> {
  if (!(await focused(contents, code))) {
    return false;
  }
  await contents.insertText(text);
  return true;
}

/** What pressing a key in WhatsApp's page needs: Electron's input events. */
export interface KeyContents {
  sendInputEvent(event: { type: 'keyDown' | 'char' | 'keyUp'; keyCode: string }): void;
}

/**
 * Presses Enter in the open chat's message box, which sends what is in it,
 * as the user's own key press would. Only an AI agent whose token has
 * `messages:send` calls it, once per message (ADR 0019); false when no
 * chat is open.
 */
export async function pressEnter(contents: ComposerContents & KeyContents): Promise<boolean> {
  if (!(await focused(contents))) {
    return false;
  }
  for (const type of ['keyDown', 'char', 'keyUp'] as const) {
    contents.sendInputEvent({ type, keyCode: type === 'char' ? '\r' : 'Enter' });
  }
  return true;
}

/**
 * Replaces what the user typed in the open chat's message box with `text`,
 * as if they typed it over a selection of all of it, for them to edit and
 * send. False when no chat is open. The text is never logged.
 */
export function replaceDraft(contents: ComposerContents, text: string): Promise<boolean> {
  return typeInComposer(contents, text, SELECT_COMPOSER);
}

/**
 * Empties the open chat's message box, as selecting all of it and pressing
 * Backspace would; false when no chat is open.
 */
export async function clearDraft(contents: ComposerContents & KeyContents): Promise<boolean> {
  if (!(await focused(contents, SELECT_COMPOSER))) {
    return false;
  }
  for (const type of ['keyDown', 'keyUp'] as const) {
    contents.sendInputEvent({ type, keyCode: 'Backspace' });
  }
  return true;
}

/**
 * What the user typed in the open chat's message box, for the assistant to
 * rewrite; null when no chat is open. It is message content, so it is never
 * logged.
 */
export async function readDraft(contents: ComposerContents): Promise<string | null> {
  const found = await runInAdapterWorld(contents, READ_COMPOSER);
  const draft = parseDraft(found);
  if (draft === undefined) {
    throw new Error('The draft could not be read.');
  }
  return draft;
}
