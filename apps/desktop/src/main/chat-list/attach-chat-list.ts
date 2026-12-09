import { listenToChatList } from './chat-list-ipc.ts';
import { inPageChatList, type InPageChatList } from './chat-list-page.ts';
import type { SessionSecurity, StartDependencies, WindowPort } from '../app/start-types.ts';

/** Each account's chat list width, heard from its own WhatsApp view alone (#79). */
export function attachChatList<Window extends WindowPort>(
  deps: StartDependencies<Window>,
  window: Window,
  security: SessionSecurity,
  origin: string,
): InPageChatList {
  listenToChatList(deps.ipc, deps.chatListWidths, {
    origin,
    views: security.views,
    warn: deps.warn,
  });
  return inPageChatList({
    widths: deps.chatListWidths,
    visible: () => window.isVisible(),
    every: setInterval,
  });
}
