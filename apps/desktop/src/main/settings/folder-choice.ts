import { Value } from 'typebox/value';
import { operation } from '../ipc/arguments.ts';
import { CHROME_CHANNELS } from '../../shared/api/chrome-api.ts';
import { SETTING_FIELDS } from '../../shared/settings-fields.ts';
import type { ChromeHandler } from '../ipc/chrome.ts';
import { withValue } from './settings-handlers.ts';
import { SettingsSchema } from './schema.ts';
import type { SettingsService } from './service.ts';

/** Folder settings, which only the system's own folder dialog may set. */
const FOLDER_FIELDS: ReadonlySet<string> = new Set(
  SETTING_FIELDS.filter((field) => field.folder !== undefined).map(({ id }) => id),
);

const isFolderField = (id: unknown): id is string =>
  typeof id === 'string' && FOLDER_FIELDS.has(id);

/**
 * Settings → Choose…: the user picks the folder in the system's dialog, so
 * the page never names a path itself (#74). The page reads the settings
 * again afterwards.
 */
export function folderChoiceHandlers(
  service: Pick<SettingsService, 'current' | 'update'>,
  choose: (sender: object) => Promise<string | undefined>,
): ChromeHandler[] {
  return [
    operation(CHROME_CHANNELS.settingsChooseFolder, [isFolderField], async ({ sender }, id) => {
      const folder = await choose(sender);
      const next = withValue(service.current(), id, folder);
      if (folder !== undefined && Value.Check(SettingsSchema, next)) {
        service.update(() => next);
      }
    }),
  ];
}
