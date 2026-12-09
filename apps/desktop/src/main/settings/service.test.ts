import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { tempDir } from '../../../test/temp-dir.ts';
import { defaultSettings } from './decode.ts';
import { followSettings, openSettings } from './service.ts';

const fresh = () => tempDir('yapyap-settings-');

describe('openSettings', () => {
  it('serves the loaded settings and saves changes', () => {
    const dir = fresh();
    const settings = openSettings(dir, 1);
    const listener = vi.fn();
    settings.onChange(listener);
    expect(settings.current()).toEqual(defaultSettings());
    expect(settings.notice).toBeUndefined();
    settings.update((current) => ({
      ...current,
      general: { ...current.general, autostart: true },
    }));
    expect(settings.current().general.autostart).toBe(true);
    expect(listener).toHaveBeenCalledExactlyOnceWith(settings.current());
    const saved = JSON.parse(readFileSync(join(dir, 'settings.json'), 'utf8')) as {
      general: object;
    };
    expect(saved.general).toEqual({
      startMinimized: false,
      autostart: true,
      closeToTray: process.platform !== 'darwin',
      betaUpdates: false,
      doNotDisturb: false,
    });
  });

  it('knows the first launch, and that every later one is not', () => {
    const dir = fresh();
    const first = openSettings(dir, 1);
    expect(first.firstRun).toBe(true);
    first.update((current) => current);
    expect(openSettings(dir, 2).firstRun).toBe(false);
  });

  it('stops telling a listener once asked, and tells the rest when one throws', () => {
    const settings = openSettings(fresh(), 1);
    const gone = vi.fn();
    const broken = vi.fn(() => {
      throw new Error('destroyed');
    });
    const after = vi.fn();
    const stop = settings.onChange(gone);
    settings.onChange(broken);
    settings.onChange(after);
    stop();
    expect(() => {
      settings.update((current) => current);
    }).toThrow('destroyed');
    expect(gone).not.toHaveBeenCalled();
    expect(after).toHaveBeenCalledOnce();
  });
});

describe('followSettings', () => {
  it('applies the settings now and after every change', () => {
    const settings = openSettings(fresh(), 1);
    const apply = vi.fn();
    followSettings(settings, apply);
    expect(apply).toHaveBeenCalledExactlyOnceWith(defaultSettings());
    settings.update((current) => ({
      ...current,
      general: { ...current.general, autostart: true },
    }));
    expect(apply).toHaveBeenCalledTimes(2);
    expect(apply).toHaveBeenLastCalledWith(settings.current());
    const stop = followSettings(settings, apply);
    stop();
    settings.update((current) => current);
    expect(apply).toHaveBeenCalledTimes(4);
  });
});
