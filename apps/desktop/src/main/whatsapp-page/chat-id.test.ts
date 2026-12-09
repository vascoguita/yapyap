import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { chatId, isChatId } from './chat-id.ts';

describe('chatId', () => {
  it('is the SHA-256 of the chat’s name', () => {
    expect(chatId('Ana')).toBe(createHash('sha256').update('Ana').digest('hex'));
    expect(isChatId(chatId('Ana'))).toBe(true);
    expect(isChatId('Ana')).toBe(false);
  });
});
