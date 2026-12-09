import { describe, expect, it } from 'vitest';
import { MINUTE_MS } from '../support/time.ts';
import { failureLock, MAX_FAILURES } from './limits.ts';

function clock() {
  const time = { now: 0 };
  return { time, now: () => time.now };
}

describe('failureLock', () => {
  it('locks an id out after too many failures in a minute, until they age out', () => {
    const { time, now } = clock();
    const lock = failureLock(now);
    for (let failure = 1; failure < MAX_FAILURES; failure += 1) {
      lock.failed('a');
    }
    expect(lock.locked('a')).toBe(false);
    lock.failed('a');
    expect(lock.locked('a')).toBe(true);
    expect(lock.locked('b')).toBe(false);
    time.now = MINUTE_MS - 1;
    expect(lock.locked('a')).toBe(true);
    time.now = MINUTE_MS;
    expect(lock.locked('a')).toBe(false);
  });
});
