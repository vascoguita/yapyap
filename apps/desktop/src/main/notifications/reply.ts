import { typeInComposer, type ComposerContents } from '../whatsapp-page/composer.ts';

export interface ReplyDependencies {
  readonly wait: (ms: number) => Promise<void>;
  readonly warn: (message: string) => void;
}

/** WhatsApp opens the chat after the click; this gives it time, then a little more. */
const STEP_MS = 400;
const ATTEMPTS = 8;

/** The platforms whose notifications take an inline reply. */
export function supportsInlineReply(platform: string): boolean {
  return platform === 'darwin' || platform === 'win32';
}

/**
 * Puts a reply typed in a notification into WhatsApp's own message box, as
 * a draft, once WhatsApp has opened the chat. YapYap never sends it: the
 * user sees which chat it is in and sends it themselves (ADR 0008, C22).
 * The text is message content, so it is never logged.
 */
export async function draftReply(
  contents: ComposerContents,
  text: string,
  deps: ReplyDependencies,
  attempt = 1,
): Promise<void> {
  await deps.wait(STEP_MS);
  if (await typeInComposer(contents, text)) {
    return;
  }
  if (attempt >= ATTEMPTS) {
    deps.warn('Could not put a notification reply in WhatsApp’s message box.');
    return;
  }
  await draftReply(contents, text, deps, attempt + 1);
}
