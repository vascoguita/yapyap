import { describe, expect, it, vi } from 'vitest';
import { defaultSettings } from '../settings/decode.ts';
import type { Settings } from '../settings/schema.ts';
import { IDLE_SECONDS } from '../privacy/privacy-screen.ts';
import { answeredIn, createHints, noticeOnce } from './hints.ts';

function setup({
  platform = 'linux',
  saved,
  change = (settings: Settings) => settings,
}: {
  platform?: string;
  saved?: string;
  change?: (settings: Settings) => Settings;
} = {}) {
  let settings = change({
    ...defaultSettings(),
    spelling: { enabled: false, languages: [] },
  });
  const listeners: ((settings: Settings) => void)[] = [];
  let tick = (): void => undefined;
  const file = {
    read: vi.fn((): string => {
      if (saved === undefined) {
        throw new Error('ENOENT');
      }
      return saved;
    }),
    write: vi.fn(),
  };
  let idle = 0;
  const onScreen = vi.fn(() => true);
  const warn = vi.fn();
  const deps = {
    answered: answeredIn(file, warn),
    settings: {
      current: () => settings,
      update: vi.fn((next: (current: Settings) => Settings) => {
        settings = next(settings);
        for (const listener of listeners) {
          listener(settings);
        }
      }),
      onChange: (listener: (settings: Settings) => void) => {
        listeners.push(listener);
        return () => undefined;
      },
    },
    platform,
    idleSeconds: () => idle,
    onScreen,
    every: vi.fn((callback: () => void, ms: number) => {
      expect(ms).toBe(5000);
      tick = callback;
    }),
    openSpelling: vi.fn(),
    onChange: vi.fn(),
    warn,
  };
  const hints = createHints(deps);
  /** The user goes away for the idle time, then comes back. */
  const awayAndBack = (): void => {
    idle = IDLE_SECONDS;
    tick();
    idle = 3;
    tick();
  };
  return { hints, deps, file, onScreen, awayAndBack };
}

describe('createHints', () => {
  it('tips about spelling on Windows and Linux while it is off, never on macOS (#706)', () => {
    expect(setup().hints.current()).toBe('spelling');
    expect(setup({ platform: 'win32' }).hints.current()).toBe('spelling');
    expect(setup({ platform: 'darwin' }).hints.current()).toBeNull();
    const on = setup({
      change: (settings) => ({ ...settings, spelling: { ...settings.spelling, enabled: true } }),
    });
    expect(on.hints.current()).toBeNull();
  });

  it('opens Settings › Spelling from the spelling tip, and never tips about it again', () => {
    const t = setup();
    t.hints.choose('act');
    expect(t.deps.openSpelling).toHaveBeenCalledOnce();
    expect(t.hints.current()).toBeNull();
    expect(t.deps.onChange).toHaveBeenCalledOnce();
    expect(JSON.parse(String(t.file.write.mock.calls[0]?.[0]))).toEqual({
      version: 1,
      never: ['spelling'],
    });
  });

  it('hides a tip until the next start on Later, and for good on Don’t Show Again', () => {
    const later = setup();
    later.hints.choose('later');
    expect(later.hints.current()).toBeNull();
    expect(later.file.write).not.toHaveBeenCalled();
    const never = setup();
    never.hints.choose('never');
    expect(never.hints.current()).toBeNull();
    expect(never.file.write).toHaveBeenCalledExactlyOnceWith(
      '{"version":1,"never":["spelling"]}\n',
    );
    const next = setup({ saved: '{"version":1,"never":["spelling"]}' });
    expect(next.hints.current()).toBeNull();
  });

  it('reads a damaged or foreign file as no answers', () => {
    expect(setup({ saved: '{"version":1,"never":["everything"]}' }).hints.current()).toBe(
      'spelling',
    );
    expect(setup({ saved: 'not json' }).hints.current()).toBe('spelling');
  });

  it('tips about blurring when the user comes back to chats left on screen, before spelling', () => {
    const t = setup();
    t.awayAndBack();
    expect(t.hints.current()).toBe('blurWhenIdle');
    expect(t.deps.onChange).toHaveBeenCalledOnce();
    t.hints.choose('act');
    expect(t.deps.settings.current().privacy.blurWhenIdle).toBe(true);
    expect(t.hints.current()).toBe('spelling');
    expect(t.file.write).toHaveBeenLastCalledWith('{"version":1,"never":["blurWhenIdle"]}\n');
  });

  it('says nothing about blurring when the chats were not on screen, or blurring is on', () => {
    const hidden = setup({ platform: 'darwin' });
    hidden.onScreen.mockReturnValue(false);
    hidden.awayAndBack();
    expect(hidden.hints.current()).toBeNull();
    const on = setup({
      platform: 'darwin',
      change: (settings) => ({
        ...settings,
        privacy: { ...settings.privacy, blurWhenIdle: true },
      }),
    });
    on.awayAndBack();
    expect(on.hints.current()).toBeNull();
    expect(on.deps.onChange).not.toHaveBeenCalled();
  });

  it('lets a tip go once its feature is turned on elsewhere, and ignores answers with none shown', () => {
    const t = setup({ platform: 'darwin' });
    t.awayAndBack();
    t.deps.settings.update((settings) => ({
      ...settings,
      privacy: { ...settings.privacy, blurWhenIdle: true },
    }));
    expect(t.hints.current()).toBeNull();
    t.hints.choose('never');
    expect(t.file.write).not.toHaveBeenCalled();
  });

  it('keeps answers for this run when they cannot be saved', () => {
    const t = setup();
    t.file.write.mockImplementation(() => {
      throw new Error('EACCES');
    });
    t.hints.choose('never');
    expect(t.hints.current()).toBeNull();
    expect(t.deps.warn).toHaveBeenCalledExactlyOnceWith(
      'Could not save which tips not to show again.',
    );
  });
});

describe('noticeOnce', () => {
  it('says that YapYap is still running the first time only, even after a restart (#706)', () => {
    const t = setup();
    const notify = vi.fn();
    const closed = noticeOnce(t.deps.answered, notify);
    closed();
    closed();
    expect(notify).toHaveBeenCalledOnce();
    expect(t.file.write).toHaveBeenCalledExactlyOnceWith('{"version":1,"never":["closeToTray"]}\n');
    const next = setup({ saved: '{"version":1,"never":["closeToTray"]}' });
    noticeOnce(next.deps.answered, notify)();
    expect(notify).toHaveBeenCalledOnce();
    expect(next.hints.current()).toBe('spelling');
  });
});
