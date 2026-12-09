import type { PayloadCheck } from './arguments.ts';
import { isSameOrigin } from '../navigation/link-policy.ts';
import type { ViewRegistry } from '../security/views.ts';
import { CHROME_ORIGIN } from '../chrome/assets.ts';
import { chromePageApis, namespaceOfChannel } from '../../shared/api/chrome-api.ts';

export interface IpcInvokeEvent {
  readonly sender: object;
  readonly senderFrame: { readonly url: string } | null;
}

export interface IpcMainPort {
  handle(channel: string, listener: (event: IpcInvokeEvent, ...args: unknown[]) => unknown): void;
}

/** Who called, so an operation can act on the caller's own window. */
export interface ChromeCall {
  readonly sender: object;
}

export interface ChromeHandler {
  readonly channel: string;
  /** Rejects any payload the operation does not expect. */
  readonly accepts: PayloadCheck;
  readonly handle: (call: ChromeCall, ...args: unknown[]) => unknown;
}

/** A call from an app chrome frame on `app://chrome`, whose page may use the channel's part of the API. */
function fromChrome(event: IpcInvokeEvent, views: ViewRegistry, channel: string): boolean {
  const frameUrl = event.senderFrame?.url ?? '';
  return (
    views.get(event.sender)?.zone === 'chrome' &&
    isSameOrigin(frameUrl, CHROME_ORIGIN) &&
    pageMayCall(frameUrl, channel)
  );
}

function pageMayCall(frameUrl: string, channel: string): boolean {
  const part = namespaceOfChannel(channel);
  const owned: readonly string[] = chromePageApis(new URL(frameUrl).pathname);
  return owned.includes(part);
}

/**
 * Registers chrome operations so that each call must come from an app chrome
 * frame on `app://chrome`, from a page that owns the operation's part of the
 * API (`CHROME_PAGE_APIS`), and carry a payload the operation accepts.
 * Rejections are logged without the payload.
 */
export function registerChromeHandlers(
  ipc: IpcMainPort,
  views: ViewRegistry,
  handlers: readonly ChromeHandler[],
  warn: (message: string) => void,
): void {
  for (const { channel, accepts, handle } of handlers) {
    ipc.handle(channel, (event, ...args) => {
      if (!fromChrome(event, views, channel) || !accepts(args)) {
        warn(`Rejected an IPC call on ${channel}.`);
        throw new Error(`Rejected an IPC call on ${channel}.`);
      }
      return handle({ sender: event.sender }, ...args);
    });
  }
}
