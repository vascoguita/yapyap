import { CHROME_CHANNELS, MAX_REPORT_DESCRIPTION } from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import { bugReportUrl } from './crash-report.ts';
import { noArguments, operation } from '../ipc/arguments.ts';
import type { ChromeHandler } from '../ipc/chrome.ts';
import type { ChromePage } from '../chrome/window-opener.ts';
import { WINDOW_SIZES } from '../chrome/window-sizes.ts';

export const REPORT_PAGE: ChromePage = {
  path: 'report.html',
  window: {
    title: en.windows.report,
    ...WINDOW_SIZES.medium,
    minimizable: false,
  },
};

/** The issue title: the description's first line, shortened. */
const MAX_TITLE = 80;

export interface ProblemReportDependencies {
  /** The sanitized diagnostics: versions, platform, graphics and the redacted log. */
  readonly diagnostics: () => Promise<string>;
  readonly writeClipboard: (text: string) => Promise<unknown>;
  readonly openExternal: (url: string) => Promise<unknown>;
  /** Records a performance trace, once the user agrees, for when YapYap is slow (#113). */
  readonly recordTrace: () => void;
}

function titleOf(description: string): string {
  const line = description
    .split('\n')
    .map((part) => part.trim())
    .find((part) => part !== '');
  if (line === undefined) {
    return en.report.issueTitle;
  }
  return line.length > MAX_TITLE ? `${line.slice(0, MAX_TITLE)}…` : line;
}

const isDescription = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= MAX_REPORT_DESCRIPTION;

/** The description and the diagnostics, as the clipboard carries them. */
const reportText = (description: string, diagnostics: string): string =>
  [description, diagnostics].filter((part) => part !== '').join('\n\n');

/**
 * Help → Report a Problem (#82): the user reviews the sanitized report in
 * YapYap, then it is copied and GitHub's bug form opens in the browser with
 * it filled in, or it is only copied, to share some other way (#693).
 * YapYap sends nothing itself; the user submits on GitHub.
 */
export function problemReportHandlers(deps: ProblemReportDependencies): ChromeHandler[] {
  return [
    {
      channel: CHROME_CHANNELS.reportDiagnostics,
      accepts: noArguments,
      handle: () => deps.diagnostics(),
    },
    operation(CHROME_CHANNELS.reportOpen, [isDescription], async (_call, description) => {
      const text = description.trim();
      const diagnostics = await deps.diagnostics();
      await deps.writeClipboard(reportText(text, diagnostics));
      await deps.openExternal(
        bugReportUrl({ title: titleOf(text), whatHappened: text, diagnostics }),
      );
    }),
    operation(CHROME_CHANNELS.reportCopy, [isDescription], async (_call, description) => {
      await deps.writeClipboard(reportText(description.trim(), await deps.diagnostics()));
    }),
    {
      channel: CHROME_CHANNELS.reportTrace,
      accepts: noArguments,
      handle: () => {
        deps.recordTrace();
      },
    },
  ];
}
