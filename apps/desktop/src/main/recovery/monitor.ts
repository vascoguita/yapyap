import { PAGE_HEALTH_PROBE, parsePageHealth } from '../../adapter/page-health.ts';
import { runInAdapterWorld, type AdapterPage } from '../../adapter/world.ts';
import { healthFailure, loadFailure, type Failure } from './failure.ts';

/**
 * WhatsApp shows its own loading screen first; the page is checked once it
 * has had time to replace that with the app or with an error page.
 */
export const HEALTH_CHECK_MS = 8000;

export interface MonitoredContents extends AdapterPage {
  on(
    event: 'did-fail-load',
    listener: (
      event: unknown,
      code: number,
      description: string,
      url: string,
      isMainFrame: boolean,
    ) => void,
  ): unknown;
  on(event: 'did-finish-load', listener: () => void): unknown;
}

export interface MonitorDependencies {
  readonly onFailure: (failure: Failure) => void;
  readonly schedule: (callback: () => void, ms: number) => unknown;
  readonly warn: (message: string) => void;
}

const dbg = (m: string): void => { console.error(`[dbg] ${String(Date.now() % 1_000_000)} ${m}`); };
/** Reports load failures, unsupported-browser pages and blank pages. */
export function monitorPage(contents: MonitoredContents, deps: MonitorDependencies): void {
  const report = (failure: Failure | undefined): void => {
    if (failure !== undefined) {
      deps.onFailure(failure);
    }
  };
  dbg('monitor attached');
  (contents as unknown as { on(e: string, l: () => void): void }).on('did-start-loading', () => { dbg('did-start-loading'); });
  (contents as unknown as { on(e: string, l: () => void): void }).on('did-stop-loading', () => { dbg('did-stop-loading'); });
  contents.on('did-fail-load', (_event, code, description, _url, isMainFrame) => {
    dbg(`did-fail-load ${String(code)} ${description} main=${String(isMainFrame)}`);
    report(loadFailure(code, description, isMainFrame));
  });
  contents.on('did-finish-load', () => {
    dbg('did-finish-load');
    deps.schedule(() => {
      runInAdapterWorld(contents, PAGE_HEALTH_PROBE).then(
        (value) => {
          report(healthFailure(parsePageHealth(value)));
        },
        () => {
          deps.warn('Could not check the WhatsApp page.');
        },
      );
    }, HEALTH_CHECK_MS);
  });
}
