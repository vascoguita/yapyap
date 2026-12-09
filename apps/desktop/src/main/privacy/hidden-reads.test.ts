import { describe, expect, it, vi } from 'vitest';
import { fakeSettings } from '../../../test/fake-settings.ts';
import { followHiddenReadsSetting } from './hidden-reads.ts';

describe('followHiddenReadsSetting', () => {
  it('keeps background throttling on by default and follows changes', () => {
    let destroyed = (): void => undefined;
    const contents = {
      setBackgroundThrottling: vi.fn(),
      once: vi.fn((_event: 'destroyed', listener: () => void) => {
        destroyed = listener;
      }),
    };
    const settings = fakeSettings();
    followHiddenReadsSetting(contents, settings);
    expect(contents.setBackgroundThrottling).toHaveBeenLastCalledWith(true);
    settings.change({ privacy: { unreadWhileHidden: false } });
    expect(contents.setBackgroundThrottling).toHaveBeenLastCalledWith(false);
    // A closed page hears nothing more (#824).
    destroyed();
    settings.change({ privacy: { unreadWhileHidden: true } });
    expect(contents.setBackgroundThrottling).toHaveBeenCalledTimes(2);
  });
});
