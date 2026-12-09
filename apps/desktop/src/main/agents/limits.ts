import { slidingCounter } from '../support/sliding-counter.ts';
import { MINUTE_MS } from '../support/time.ts';

/** Failed authentications, for one token id, that lock that id out for a minute. */
export const MAX_FAILURES = 10;

/**
 * Whether failed authentications lock a token id out: after
 * {@link MAX_FAILURES} in a minute for one id, requests claiming it are
 * refused for a minute, so a program on this computer cannot guess a
 * token's secret quickly. The lock is per id, so wrong guesses cannot lock
 * out every agent (#823); anything not shaped like a token shares one id.
 */
export interface FailureLock {
  readonly locked: (id: string) => boolean;
  readonly failed: (id: string) => void;
}

export function failureLock(now: () => number): FailureLock {
  const failures = slidingCounter(now);
  return {
    locked: (id) => failures.full(id, MAX_FAILURES, MINUTE_MS),
    failed: (id) => {
      failures.take(id, MAX_FAILURES, MINUTE_MS);
    },
  };
}
