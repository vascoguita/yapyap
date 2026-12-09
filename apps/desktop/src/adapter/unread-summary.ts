import { Type } from 'typebox';
import { Value } from 'typebox/value';
import { badgeCount, LANDMARKS, MAX_NAME, MAX_UNREAD } from './page-state.ts';

/** The most chats the assistant receives, from the top of the list. */
const MAX_CHATS = 20;
/** Longest last-message preview the assistant receives; a longer one is cut. */
const MAX_TEXT = 1024;

interface Part {
  readonly textContent: string | null;
  cloneNode(deep: boolean): Part;
  querySelectorAll(selectors: string): ArrayLike<{ remove(): void }>;
}

interface Row {
  querySelector(selectors: string): Part | null;
  getBoundingClientRect(): { readonly y: number };
}

interface SummaryDocument {
  querySelectorAll(selectors: string): ArrayLike<unknown>;
}

interface SummaryPlaces {
  readonly chat: string;
  readonly unreadCount: string;
  readonly chatTitle: string;
  readonly chatPreview: string;
  /** What a name or preview may hold besides its own text: the badge and the time. */
  readonly extras: string;
}

interface SummaryLimits {
  readonly chats: number;
  readonly name: number;
  readonly text: number;
}

/**
 * Reads the chat list as plain data: each unread chat's name, its unread
 * count and its last message's preview, top of the list first. It never
 * opens a chat, since opening one marks it read and tells the people who
 * wrote that it was. So the preview is all it has of a chat's messages. Like
 * the open chat's reader, it returns page text, so it runs only when the
 * assistant asks, and its result is never logged. It runs inside the page
 * as source text, so it must stay self-contained. A row without a badge of
 * digits is not unread.
 */
export function readUnreadSummary(
  doc: SummaryDocument,
  places: SummaryPlaces,
  limits: SummaryLimits,
  count: typeof badgeCount,
): unknown {
  const textOf = (part: unknown, length: number): string => {
    if (part === null) {
      return '';
    }
    const copy = (part as Part).cloneNode(true);
    for (const extra of Array.from(copy.querySelectorAll(places.extras))) {
      extra.remove();
    }
    return String(copy.textContent).replace(/\s+/g, ' ').trim().slice(0, length);
  };
  // The list is virtualized and reuses its rows, so their order in the page
  // is not the order on screen; their position is.
  const unread = (Array.from(doc.querySelectorAll(places.chat)) as Row[])
    .map((row) => ({
      row,
      unread: count(row, places.unreadCount),
      y: row.getBoundingClientRect().y,
    }))
    .filter((chat) => chat.unread > 0)
    .sort((one, other) => one.y - other.y)
    .slice(0, limits.chats);
  return unread.map(({ row, unread: count }) => {
    const text = textOf(row.querySelector(places.chatPreview), limits.text);
    return {
      name: textOf(row.querySelector(places.chatTitle), limits.name),
      unread: count,
      messages: text === '' ? [] : [{ outgoing: false, text }],
    };
  });
}

const PLACES: SummaryPlaces = {
  chat: LANDMARKS.chatRow,
  unreadCount: LANDMARKS.unreadCount,
  chatTitle: LANDMARKS.chatListName,
  chatPreview: LANDMARKS.chatPreview,
  extras: `${LANDMARKS.unreadCount}, ${LANDMARKS.chatTimestamp}`,
};

const LIMITS: SummaryLimits = { chats: MAX_CHATS, name: MAX_NAME, text: MAX_TEXT };

/** The reader as code for `executeJavaScriptInIsolatedWorld`. */
export const UNREAD_SUMMARY = `(${readUnreadSummary.toString()})(document, ${JSON.stringify(PLACES)}, ${JSON.stringify(LIMITS)}, ${badgeCount.toString()})`;

const UnreadSummarySchema = Type.Array(
  Type.Object(
    {
      name: Type.String({ maxLength: MAX_NAME }),
      unread: Type.Integer({ minimum: 1, maximum: MAX_UNREAD }),
      messages: Type.Array(
        Type.Object(
          {
            outgoing: Type.Literal(false),
            text: Type.String({ minLength: 1, maxLength: MAX_TEXT }),
          },
          { additionalProperties: false },
        ),
        { maxItems: 1 },
      ),
    },
    { additionalProperties: false },
  ),
  { maxItems: MAX_CHATS },
);

/** What the assistant receives of a chat with unread messages. */
export interface UnreadSummaryChat {
  readonly name: string;
  readonly unread: number;
  readonly messages: readonly { readonly outgoing: boolean; readonly text: string }[];
}

/** Accepts only the exact shape the reader returns; undefined for anything else the page made of it. */
export function parseUnreadSummary(value: unknown): readonly UnreadSummaryChat[] | undefined {
  return Value.Check(UnreadSummarySchema, value) ? value : undefined;
}
