import { en } from '../../shared/messages/en.ts';
import { isSet, type Environment } from '../support/environment.ts';

export const TROUBLESHOOTING_URL = 'https://yapyap.guita.org/guide/troubleshooting#sandbox';

/**
 * The dialog's message and detail as one line for the log, which mirrors to
 * stderr, so it reaches people who start YapYap from a terminal.
 */
const UNSAFE_START_MESSAGE = `${en.dialogs.unsafeStart.message}. ${en.dialogs.unsafeStart.detail}`;

export interface SandboxSwitches {
  hasSwitch(name: string): boolean;
}

/**
 * Switches that take down a wall around web content: the sandbox itself,
 * which an AppImage launcher turns off on its own when user namespaces are
 * restricted; the GPU process's sandbox, alone or by running it in the
 * browser process; every process in one; or the same-origin policy (#823).
 * Remote debugging stays allowed: tests and package smoke tests drive
 * YapYap through it, and only a program already running as the user can
 * add it.
 */
const UNSAFE_SWITCHES = [
  'no-sandbox',
  'disable-gpu-sandbox',
  'in-process-gpu',
  'single-process',
  'disable-web-security',
] as const;

/** True when a switch or `ELECTRON_DISABLE_SANDBOX` took down a wall around web content. */
export function sandboxDisabled(switches: SandboxSwitches, env: Environment): boolean {
  return (
    UNSAFE_SWITCHES.some((name) => switches.hasSwitch(name)) ||
    isSet(env, 'ELECTRON_DISABLE_SANDBOX')
  );
}

export interface UnsafeStartDependencies {
  readonly whenReady: () => Promise<unknown>;
  /** Explains the problem; true when the user asks for the troubleshooting guide. */
  readonly explain: () => Promise<boolean>;
  readonly openExternal: (url: string) => Promise<unknown>;
  readonly logError: (message: string) => void;
  readonly quit: () => void;
}

/**
 * Explains why YapYap will not run, then quits, without ever opening
 * WhatsApp or a session. Running unsandboxed is never an option.
 */
export async function refuseUnsafeStart(deps: UnsafeStartDependencies): Promise<void> {
  deps.logError(UNSAFE_START_MESSAGE);
  await deps.whenReady();
  if (await deps.explain()) {
    await deps.openExternal(TROUBLESHOOTING_URL).catch(() => undefined);
  }
  deps.quit();
}
