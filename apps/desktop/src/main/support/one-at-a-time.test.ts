import { describe, expect, it, vi } from 'vitest';
import { oneAtATime } from './one-at-a-time.ts';

describe('oneAtATime', () => {
  it('skips a run while the last one is pending, and runs again once it settles', async () => {
    let settle = (): void => undefined;
    const run = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          settle = resolve;
        }),
    );
    const tick = oneAtATime(run);
    tick();
    tick();
    expect(run).toHaveBeenCalledOnce();
    settle();
    await Promise.resolve();
    await Promise.resolve();
    tick();
    expect(run).toHaveBeenCalledTimes(2);
  });

  it('runs again after a run that failed', async () => {
    const run = vi.fn(() => Promise.reject(new Error('gone')));
    const tick = oneAtATime(run);
    tick();
    await vi.waitFor(() => {
      tick();
      expect(run).toHaveBeenCalledTimes(2);
    });
  });
});
