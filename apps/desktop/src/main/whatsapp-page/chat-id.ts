import { createHash } from 'node:crypto';
import { Type } from 'typebox';
import { Value } from 'typebox/value';

/** The schema of a chat's fingerprint, for files that keep them. */
export const ChatId = Type.String({ pattern: '^[0-9a-f]{64}$' });

/** Whether `value` is a chat's fingerprint, as {@link chatId} makes one. */
export const isChatId = (value: unknown): value is string => Value.Check(ChatId, value);

/**
 * A chat's fingerprint: the SHA-256 of its name, so files that name chats
 * never hold the name itself. The assistant's allowed chats and AI agents'
 * tokens keep chats this way.
 */
export const chatId = (name: string): string => createHash('sha256').update(name).digest('hex');
