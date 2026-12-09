import type { JSX } from 'preact';
import { useState } from 'preact/hooks';
import type { ChromeApi } from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import { DiscardPrompt } from '../shared/discard.tsx';
import { useEscapeToClose } from '../shared/escape.ts';
import { useActionStatus, useLoaded } from '../shared/hooks.ts';

const text = en.report;

/** The most the main process accepts; the GitHub form takes the rest. */
const MAX_DESCRIPTION = 4000;

function Description(props: {
  readonly value: string;
  readonly onChange: (value: string) => void;
}): JSX.Element {
  return (
    <div class="field">
      <label htmlFor="description">{text.description}</label>
      <textarea
        id="description"
        rows={6}
        maxLength={MAX_DESCRIPTION}
        placeholder={text.placeholder}
        value={props.value}
        onInput={(event) => {
          props.onChange(event.currentTarget.value);
        }}
      />
    </div>
  );
}

interface SendProps {
  readonly api: ChromeApi;
  readonly description: string;
  /** Once copied, the description is on the clipboard, so closing loses nothing. */
  readonly onCopied: (description: string) => void;
}

type Operation = (description: string) => Promise<void>;

/** Runs a copy or an open, and keeps what to tell the user about it. */
function useSend(
  props: SendProps,
): readonly [string, (operation: Operation, done: string, failed: string) => void] {
  const [status, setStatus] = useState('');
  const send = (operation: Operation, done: string, failed: string): void => {
    const { description, onCopied } = props;
    operation(description).then(
      () => {
        setStatus(done);
        onCopied(description);
      },
      () => {
        setStatus(failed);
      },
    );
  };
  return [status, send];
}

/** Copies the report, and opens GitHub's form with it or leaves it to share some other way. */
function Send(props: SendProps): JSX.Element {
  const [status, send] = useSend(props);
  return (
    <>
      <output>{status}</output>
      <div class="actions">
        <button
          type="button"
          onClick={() => {
            send(props.api.report.copy, text.copied, text.copyFailed);
          }}
        >
          {text.copy}
        </button>
        <button
          type="button"
          class="primary"
          onClick={() => {
            send(props.api.report.open, text.opened, text.failed);
          }}
        >
          {text.open}
        </button>
      </div>
    </>
  );
}

/** For slow-downs a log cannot explain: a trace the user records and attaches themselves (#113). */
function Slow({ api }: { readonly api: ChromeApi }): JSX.Element {
  const [status, run] = useActionStatus(text.traceFailed);
  return (
    <section aria-labelledby="slow-title">
      <h2 id="slow-title">{text.slow}</h2>
      <p class="hint">{text.slowHint}</p>
      <div class="actions">
        <button
          type="button"
          onClick={() => {
            run(api.report.recordTrace, '');
          }}
        >
          {text.trace}
        </button>
      </div>
      <output>{status}</output>
    </section>
  );
}

/** Every line the report carries, for review; or, when it could not be gathered, that it was not. */
function Diagnostics({ diagnostics }: { readonly diagnostics: string | null | undefined }) {
  return (
    <div class="field">
      <label htmlFor="diagnostics">{text.diagnostics}</label>
      <p class="hint" id="diagnostics-hint">
        {text.diagnosticsHint}
      </p>
      <textarea
        id="diagnostics"
        class="diagnostics"
        rows={10}
        readOnly
        aria-busy={diagnostics === undefined}
        aria-describedby="diagnostics-hint"
        value={diagnostics ?? ''}
      />
      {diagnostics === null ? <p role="alert">{text.diagnosticsFailed}</p> : null}
    </div>
  );
}

/**
 * Help → Report a Problem (#82): the user describes the problem and reviews
 * every line the report carries before anything leaves the computer, which
 * happens only when they submit it on GitHub.
 */
export function ProblemReport({ api }: { readonly api: ChromeApi }): JSX.Element {
  const [description, setDescription] = useState('');
  const [opened, setOpened] = useState('');
  const diagnostics = useLoaded(api.report.diagnostics);
  const leaving = useEscapeToClose({ dirty: description.trim() !== '' && description !== opened });
  return (
    <main class="report">
      <h1>{text.title}</h1>
      <p class="hint">{text.intro}</p>
      {leaving.asking ? <DiscardPrompt message={text.discard} onSettle={leaving.settle} /> : null}
      <Description value={description} onChange={setDescription} />
      <Diagnostics diagnostics={diagnostics} />
      <Slow api={api} />
      <Send api={api} description={description} onCopied={setOpened} />
    </main>
  );
}
