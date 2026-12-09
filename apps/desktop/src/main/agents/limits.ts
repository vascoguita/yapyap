export const MINUTE_MS = 60_000;
export const DAY_MS = 86_400_000;

/** Failed authentications, for one token id, that lock that id out for a minute. */
export const MAX_FAILURES = 10;

/**
 * Counts what happened in sliding windows, by key. A limit of null is
 * Unlimited: nothing is counted and everything is allowed.
 */
export interface Counter {
  /** Counts one more for `key` and returns true, unless that would pass `limit` in `windowMs`. */
  readonly take: (key: string, limit: number | null, windowMs: number) => boolean;
  /** Whether one more would pass `limit`, counting nothing. */
  readonly full: (key: string, limit: number | null, windowMs: number) => boolean;
}

export function slidingCounter(now: () => number): Counter {
  const seen = new Map<string, number[]>();
  const recent = (key: string, windowMs: number): number[] => {
    const since = now() - windowMs;
    const kept = (seen.get(key) ?? []).filter((time) => time > since);
    seen.set(key, kept);
    return kept;
  };
  const full = (key: string, limit: number | null, windowMs: number): boolean =>
    limit !== null && recent(key, windowMs).length >= limit;
  return {
    full,
    take: (key, limit, windowMs) => {
      if (full(key, limit, windowMs)) {
        return false;
      }
      if (limit !== null) {
        recent(key, windowMs).push(now());
      }
      return true;
    },
  };
}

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
