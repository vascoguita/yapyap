import type { Settings } from './schema.ts';
import type { SettingsService } from './service.ts';

/** The settings sections that hold settings of their own, not a single value. */
type Section = {
  [K in keyof Settings]: Settings[K] extends Readonly<Record<string, unknown>> ? K : never;
}[keyof Settings];

/** Changes some settings of one section and saves them, leaving the rest as they are. */
export function changeSection<K extends Section>(
  settings: Pick<SettingsService, 'update'>,
  section: K,
  change: Partial<Settings[K]>,
): void {
  // TypeScript cannot follow a spread of a section picked by a type parameter.
  settings.update((current) => ({
    ...current,
    [section]: { ...(current[section] as object), ...change },
  }));
}
