import type { UpdatePolicy } from './update-policy.ts';
import { NOTICE_INTERVAL_MS } from './update-notice.ts';

/** The part of electron-updater's `autoUpdater` YapYap relies on. */
export interface Updater {
  autoDownload: boolean;
  autoInstallOnAppQuit: boolean;
  allowPrerelease: boolean;
  allowDowngrade: boolean;
  checkForUpdates(): Promise<unknown>;
  on(
    event: 'update-downloaded',
    listener: (info: { readonly version: string; readonly downloadedFile: string }) => void,
  ): unknown;
  on(event: 'error', listener: (error: Error) => void): unknown;
  quitAndInstall(): void;
}

export interface SelfUpdateDependencies {
  readonly policy: UpdatePolicy;
  /** Asks whether to restart now and install `version`; true when the user agrees. */
  readonly askToInstall: (version: string) => Promise<boolean>;
  /** Whether the file downloaded for `version` is the one its release signed (#822). */
  readonly signed: (version: string, file: string) => Promise<boolean>;
  /** Whether the user asked for betas; read at every check, so a change applies at once. */
  readonly betas: () => boolean;
  readonly every: (callback: () => void, ms: number) => unknown;
  readonly warn: (message: string) => void;
}

/**
 * Asks to install a downloaded update, but only one its release signed:
 * any other is never installed, and the next check tries again.
 */
async function offerUpdate(
  updater: Pick<Updater, 'quitAndInstall'>,
  deps: SelfUpdateDependencies,
  version: string,
  file: string,
): Promise<void> {
  if (!(await deps.signed(version, file))) {
    deps.warn(
      'A downloaded YapYap update does not match its signed checksums; it was not installed.',
    );
    return;
  }
  try {
    if (await deps.askToInstall(version)) {
      updater.quitAndInstall();
    }
  } catch {
    deps.warn('Could not ask about installing a YapYap update.');
  }
}

/** Sets `updater` up, checks now, and checks again at every interval. */
function runSelfUpdates(updater: Updater, deps: SelfUpdateDependencies): void {
  updater.autoDownload = true;
  updater.autoInstallOnAppQuit = false;
  updater.allowDowngrade = false;
  updater.on('error', () => {
    deps.warn('Could not check for or download a YapYap update.');
  });
  updater.on('update-downloaded', ({ version, downloadedFile }) => {
    void offerUpdate(updater, deps, version, downloadedFile);
  });
  const check = (): void => {
    // Turning betas off never downgrades: a tester stays on the beta until a newer release.
    updater.allowPrerelease = deps.betas();
    updater.checkForUpdates().catch(() => {
      deps.warn('Could not check for or download a YapYap update.');
    });
  };
  check();
  deps.every(check, NOTICE_INTERVAL_MS);
}

/**
 * For builds that can update themselves (ADR 0003), downloads new
 * releases in the background and installs one only when the user agrees to
 * restart. electron-updater checks each download's SHA-512 against the
 * release metadata, YapYap checks it against the release's signed
 * checksums, and macOS checks the code signature, before anything
 * installs. Betas are offered only to users who asked for them, downgrades
 * never, and every other policy makes no request at all.
 */
export function startSelfUpdates(
  createUpdater: () => Promise<Updater>,
  deps: SelfUpdateDependencies,
): void {
  if (deps.policy !== 'self-update') {
    return;
  }
  // Loaded and created only here: electron-updater holds megabytes of code
  // that builds the system updates never need, and sets up platform
  // machinery as soon as it exists.
  createUpdater().then(
    (updater) => {
      runSelfUpdates(updater, deps);
    },
    () => {
      deps.warn('Could not load the YapYap updater.');
    },
  );
}
