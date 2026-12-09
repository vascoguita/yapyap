import type { JSX } from 'preact';
import { useCallback } from 'preact/hooks';
import type { ChromeApi, DownloadAction, DownloadEntry } from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import { useEscapeToClose } from '../shared/escape.ts';
import { useAttempt, useView } from '../shared/hooks.ts';

const text = en.downloads;

/** How often the list catches up with downloads in progress. */
export const REFRESH_MS = 500;

/** How often it looks for a new download while none is in progress. */
export const IDLE_REFRESH_MS = 5000;

/** Every unit but the largest, which takes whatever is left. */
const SMALLER_UNITS = [text.bytes, text.kilobytes, text.megabytes];
const STEP = 1024;

/** A byte count as people read it, in the window's language: 512 B, 3.2 MB. */
export function sizeOf(bytes: number): string {
  let value = bytes;
  for (const unit of SMALLER_UNITS) {
    if (value < STEP) {
      return unit({ size: Math.round(value * 10) / 10 });
    }
    value /= STEP;
  }
  return text.gigabytes({ size: Math.round(value * 10) / 10 });
}

/** Fast only while a download moves: a window left open must not keep asking twice a second. */
function pace(entries: readonly DownloadEntry[] | null): number {
  return entries?.some((entry) => entry.state === 'progressing') === true
    ? REFRESH_MS
    : IDLE_REFRESH_MS;
}

function status(entry: DownloadEntry): string {
  switch (entry.state) {
    case 'progressing':
      return entry.total > 0
        ? text.progress({ received: sizeOf(entry.received), total: sizeOf(entry.total) })
        : sizeOf(entry.received);
    case 'paused':
      return text.paused({ received: sizeOf(entry.received) });
    default:
      return text[entry.state];
  }
}

/** The actions a download offers in its state. */
function actionsOf(entry: DownloadEntry): DownloadAction[] {
  const resumable = entry.canResume ? (['resume'] as const) : [];
  switch (entry.state) {
    case 'progressing':
      return ['pause', 'cancel'];
    case 'paused':
      return [...resumable, 'cancel'];
    case 'interrupted':
      return [...resumable];
    case 'completed':
      return ['show'];
    default:
      return [];
  }
}

function Row(props: {
  readonly entry: DownloadEntry;
  readonly onAct: (id: number, action: DownloadAction) => void;
}): JSX.Element {
  const { entry } = props;
  const running = entry.state === 'progressing' || entry.state === 'paused';
  return (
    <li class="download">
      <span class="name">{entry.name}</span>
      {running && entry.total > 0 ? (
        <progress value={entry.received} max={entry.total} aria-label={entry.name} />
      ) : null}
      <span class="hint">{status(entry)}</span>
      <span class="actions">
        {actionsOf(entry).map((action) => (
          <button
            key={action}
            type="button"
            aria-label={text.actionLabel({ action: text[action], file: entry.name })}
            onClick={() => {
              props.onAct(entry.id, action);
            }}
          >
            {text[action]}
          </button>
        ))}
      </span>
    </li>
  );
}

/** The list, or why there is none: it loads, it could not be read, or nothing was downloaded. */
function Entries(props: {
  readonly entries: readonly DownloadEntry[] | null | undefined;
  readonly onAct: (id: number, action: DownloadAction) => void;
}): JSX.Element {
  if (props.entries === undefined) {
    return <p class="hint">{en.common.loading}</p>;
  }
  if (props.entries === null) {
    return <p role="alert">{text.unavailable}</p>;
  }
  if (props.entries.length === 0) {
    return <p class="hint">{text.empty}</p>;
  }
  return (
    <ul>
      {props.entries.map((entry) => (
        <Row key={entry.id} entry={entry} onAct={props.onAct} />
      ))}
    </ul>
  );
}

/** This session's downloads, with what can be done to each (#74). */
export function Downloads({ api }: { readonly api: ChromeApi }): JSX.Element {
  useEscapeToClose();
  const [entries, refresh] = useView(api.downloads.list, pace);
  const [problem, attempt] = useAttempt(en.common.failed);
  const act = useCallback(
    (id: number, action: DownloadAction) => {
      attempt(api.downloads.act(id, action), refresh);
    },
    [api, attempt, refresh],
  );
  const clear = useCallback(() => {
    attempt(api.downloads.clear(), refresh);
  }, [api, attempt, refresh]);
  return (
    <main class="downloads" aria-busy={entries === undefined}>
      <h1>{text.title}</h1>
      <Entries entries={entries} onAct={act} />
      <p role="alert">{problem}</p>
      <p class="hint">{text.kept}</p>
      <div class="actions">
        <button type="button" onClick={clear}>
          {text.clear}
        </button>
      </div>
    </main>
  );
}
