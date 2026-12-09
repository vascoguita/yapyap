import {
  CHROME_CHANNELS,
  DOWNLOAD_ACTIONS,
  type DownloadAction,
} from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import type { DownloadList } from './download-list.ts';
import { noArguments, operation } from '../ipc/arguments.ts';
import type { ChromeHandler } from '../ipc/chrome.ts';
import type { ChromePage } from '../chrome/window-opener.ts';
import { WINDOW_SIZES } from '../chrome/window-sizes.ts';

export const DOWNLOADS_PAGE: ChromePage = {
  path: 'downloads.html',
  window: {
    title: en.windows.downloads,
    ...WINDOW_SIZES.medium,
    minimizable: false,
  },
};

const isDownloadId = (value: unknown): value is number => Number.isSafeInteger(value);

const isAction = (value: unknown): value is DownloadAction =>
  DOWNLOAD_ACTIONS.includes(value as DownloadAction);

/** The Downloads window's operations; a download is named by its id, never its path. */
export function downloadsHandlers(list: DownloadList): ChromeHandler[] {
  return [
    { channel: CHROME_CHANNELS.downloadsList, accepts: noArguments, handle: () => list.entries() },
    operation(CHROME_CHANNELS.downloadsAct, [isDownloadId, isAction], (_call, id, action) => {
      list.act(id, action);
    }),
    {
      channel: CHROME_CHANNELS.downloadsClear,
      accepts: noArguments,
      handle: () => {
        list.clear();
      },
    },
  ];
}
