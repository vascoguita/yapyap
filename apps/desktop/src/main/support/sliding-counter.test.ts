import { describe, expect, it } from 'vitest';
import { slidingCounter } from './sliding-counter.ts';
import { MINUTE_MS } from './time.ts';

function clock() {
  const time = { now: 0 };
  return { time, now: () => time.now };
}

describe('slidingCounter', () => {
  it('allows up to the limit in the window, then again as the oldest leave it', () => {
    const { time, now } = clock();
    const counter = slidingCounter(now);
    expect(counter.take('a', 2, MINUTE_MS)).toBe(true);
    time.now = 10;
    expect(counter.take('a', 2, MINUTE_MS)).toBe(true);
    expect(counter.full('a', 2, MINUTE_MS)).toBe(true);
    expect(counter.take('a', 2, MINUTE_MS)).toBe(false);
    expect(counter.take('b', 2, MINUTE_MS)).toBe(true);
    time.now = MINUTE_MS - 1;
    expect(counter.take('a', 2, MINUTE_MS)).toBe(false);
    time.now = MINUTE_MS;
    expect(counter.take('a', 2, MINUTE_MS)).toBe(true);
    expect(counter.take('a', 2, MINUTE_MS)).toBe(false);
  });

  it('counts nothing and allows everything when Unlimited', () => {
    const counter = slidingCounter(() => 0);
    for (let call = 0; call < 1000; call += 1) {
      expect(counter.take('a', null, MINUTE_MS)).toBe(true);
    }
    expect(counter.full('a', null, MINUTE_MS)).toBe(false);
    expect(counter.take('a', 1, MINUTE_MS)).toBe(true);
  });
});
