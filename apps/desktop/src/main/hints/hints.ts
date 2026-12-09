import { Type } from 'typebox';
import type { HintChoice } from '../../shared/api/assistant-bar-api.ts';
import { IDLE_SECONDS } from '../privacy/privacy-screen.ts';
import type { Settings } from '../settings/schema.ts';
import type { SettingsService } from '../settings/service.ts';
import { readChecked, type TextFile } from '../support/atomic-write.ts';
import { changeSection } from '../settings/change-section.ts';

/** The features YapYap tips the user about while they are off (#706). */
export type HintId = 'spelling' | 'blurWhenIdle';

/** What `hints.json` remembers: the tips, and the notice that YapYap keeps running when closed. */
type Remembered = HintId | 'closeToTray';

const FORMAT_VERSION = 1;

const HintsSchema = Type.Object(
  {
    version: Type.Literal(FORMAT_VERSION),
    never: Type.Array(
      Type.Union([
        Type.Literal('spelling'),
        Type.Literal('blurWhenIdle'),
        Type.Literal('closeToTray'),
      ]),
      { uniqueItems: true, maxItems: 3 },
    ),
    welcomeDue: Type.Optional(Type.Literal(true)),
  },
  { additionalProperties: false },
);

/** As often as the privacy screen looks whether the user is away. */
const CHECK_MS = 5000;

export interface HintsDependencies {
  /** The tips the user answered for good. */
  readonly answered: Answered;
  readonly settings: Pick<SettingsService, 'current' | 'update' | 'onChange'>;
  readonly platform: string;
  /** Seconds since the user last used the computer. */
  readonly idleSeconds: () => number;
  /** Whether WhatsApp's window is on screen, so the user's chats were too. */
  readonly onScreen: () => boolean;
  readonly every: (callback: () => void, ms: number) => unknown;
  /** Opens Settings › Spelling, where its consent to Google's download is asked. */
  readonly openSpelling: () => void;
  /** The tip to show changed. */
  readonly onChange: () => void;
}

export interface Hints {
  /** The tip to show above the message box; null for none. */
  readonly current: () => HintId | null;
  /** What the user did with the tip on screen. */
  readonly choose: (choice: HintChoice) => void;
}

/**
 * Whether a tip still has something to tell: its feature is off, and here.
 * macOS checks spelling itself, on from the start (C55 in ADR 0008).
 */
function needed(id: HintId, settings: Settings, platform: string): boolean {
  return id === 'spelling'
    ? platform !== 'darwin' && !settings.spelling.enabled
    : !settings.privacy.blurWhenIdle;
}

/** Does what the tip's button offers, then never shows the tip again. */
function act(id: HintId, deps: HintsDependencies): void {
  if (id === 'spelling') {
    // Only Settings may turn spelling on, as it says that Google is asked for dictionaries (C24).
    deps.openSpelling();
    return;
  }
  changeSection(deps.settings, 'privacy', { blurWhenIdle: true });
}

/** What was answered or said for good, kept in `hints.json`; a write that fails keeps it for this run. */
export interface Answered {
  readonly has: (id: Remembered) => boolean;
  readonly add: (id: Remembered) => void;
  /** A headless first run left the welcome for the first desktop launch (ADR 0021). */
  readonly welcomeDue: () => boolean;
  readonly setWelcomeDue: (due: boolean) => void;
}

export function answeredIn(file: TextFile, warn: (message: string) => void): Answered {
  const saved = readChecked(file, HintsSchema);
  const never = new Set<Remembered>(saved?.never ?? []);
  let welcomeDue = saved?.welcomeDue === true;
  const save = (): void => {
    const state = { version: FORMAT_VERSION, never: [...never], ...(welcomeDue && { welcomeDue }) };
    try {
      file.write(`${JSON.stringify(state)}\n`);
    } catch {
      warn('Could not save which tips not to show again.');
    }
  };
  return {
    has: (id) => never.has(id),
    add: (id) => {
      never.add(id);
      save();
    },
    welcomeDue: () => welcomeDue,
    setWelcomeDue: (due) => {
      welcomeDue = due;
      save();
    },
  };
}

/**
 * Says once, the first time the window closes to the tray, that YapYap is
 * still running: stock GNOME has no tray, and Windows hides new tray icons,
 * so closing looks like quitting (#706).
 */
export function noticeOnce(answered: Answered, notify: () => void): () => void {
  return () => {
    if (!answered.has('closeToTray')) {
      answered.add('closeToTray');
      notify();
    }
  };
}

/**
 * Calls `returned` each time the user comes back to the computer after
 * being away while WhatsApp was on screen: only chats left on screen were
 * seen meanwhile. Looks every few seconds, as the privacy screen does.
 */
function watchAway(deps: HintsDependencies, returned: () => void): void {
  let away = false;
  deps.every(() => {
    const idle = deps.idleSeconds() >= IDLE_SECONDS;
    if (away && !idle) {
      returned();
    }
    away = idle && deps.onScreen();
  }, CHECK_MS);
}

/**
 * YapYap's one-time tips (#706), each where its feature applies: spelling,
 * off on Windows and Linux until the user consents, as the user types; and
 * blurring while away, when the user comes back to chats left on screen.
 * Later hides a tip until YapYap next starts; Don’t Show Again and the
 * tip's own button, for good; a tip whose feature is on goes on its own.
 * One shows at a time. Tips are state, not preferences: `hints.json`, never
 * `settings.json`, like `window-state.json`.
 */
export function createHints(deps: HintsDependencies): Hints {
  const { answered } = deps;
  const later = new Set<HintId>();
  let returned = false;
  const open = (id: HintId): boolean =>
    !answered.has(id) && !later.has(id) && needed(id, deps.settings.current(), deps.platform);
  const pick = (): HintId | null => {
    if (returned && open('blurWhenIdle')) {
      return 'blurWhenIdle';
    }
    return open('spelling') ? 'spelling' : null;
  };
  let shown = pick();
  const update = (): void => {
    const next = pick();
    if (next !== shown) {
      shown = next;
      deps.onChange();
    }
  };
  deps.settings.onChange(update);
  watchAway(deps, () => {
    returned = true;
    update();
  });
  return {
    current: () => shown,
    choose: (choice) => {
      if (shown !== null) {
        answer(shown, choice, { answered, later, deps });
        update();
      }
    },
  };
}

/** Later hides the tip for this run; Don’t Show Again and its button, for good. */
function answer(
  id: HintId,
  choice: HintChoice,
  { answered, later, deps }: { answered: Answered; later: Set<HintId>; deps: HintsDependencies },
): void {
  if (choice === 'later') {
    later.add(id);
  } else {
    answered.add(id);
  }
  if (choice === 'act') {
    act(id, deps);
  }
}
