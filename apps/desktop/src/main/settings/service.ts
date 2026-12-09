import type { Settings } from './schema.ts';
import { loadSettings, saveSettings } from './store.ts';

export interface SettingsService {
  readonly current: () => Settings;
  readonly notice: string | undefined;
  /** No settings were saved before this launch, so it is the first (#84). */
  readonly firstRun: boolean;
  /** Applies a change and saves it. */
  readonly update: (change: (settings: Settings) => Settings) => void;
  /**
   * Calls `listener` after every saved change, so live settings apply at
   * once, until the function it returns is called (#824).
   */
  readonly onChange: (listener: (settings: Settings) => void) => () => void;
}

/** Calls `apply` with the settings now and again after every change; returns how to stop. */
export function followSettings(
  settings: Pick<SettingsService, 'current' | 'onChange'>,
  apply: (settings: Settings) => void,
): () => void {
  apply(settings.current());
  return settings.onChange(apply);
}

/**
 * Tells every listener, even when one throws, and then throws the first
 * failure, so one broken follower never keeps the others behind (#824).
 */
function tellAll(listeners: Iterable<(settings: Settings) => void>, settings: Settings): void {
  const failures: unknown[] = [];
  // A Set may lose members while it is walked; each listener left is still told.
  for (const listener of listeners) {
    try {
      listener(settings);
    } catch (error) {
      failures.push(error);
    }
  }
  if (failures.length > 0) {
    throw failures[0];
  }
}

export function openSettings(dir: string, now: number): SettingsService {
  const loaded = loadSettings(dir, now);
  let settings = loaded.settings;
  const listeners = new Set<(settings: Settings) => void>();
  return {
    current: () => settings,
    notice: loaded.notice,
    firstRun: loaded.firstRun === true,
    update: (change) => {
      settings = change(settings);
      saveSettings(dir, settings);
      tellAll(listeners, settings);
    },
    onChange: (listener) => {
      // Each subscription is its own, even for a listener added twice.
      const own = (current: Settings): void => {
        listener(current);
      };
      listeners.add(own);
      return () => {
        listeners.delete(own);
      };
    },
  };
}
