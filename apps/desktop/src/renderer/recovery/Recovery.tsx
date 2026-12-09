import type { JSX } from 'preact';
import type { ChromeApi } from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import { useActionStatus, useLoaded } from '../shared/hooks.ts';

const text = en.recovery;

export function Recovery({ api }: { readonly api: ChromeApi }): JSX.Element {
  const problem = useLoaded(api.recovery.problem);
  const [status, run] = useActionStatus(en.common.failed);
  const kind = problem?.kind ?? 'blank';
  return (
    <main class="recovery">
      <h1>{text.problems[kind].title}</h1>
      <p>{text.problems[kind].advice}</p>
      <div class="actions">
        <button
          type="button"
          class="primary"
          onClick={() => {
            run(api.recovery.retry, text.retrying);
          }}
        >
          {text.retry}
        </button>
        <button
          type="button"
          onClick={() => {
            run(api.recovery.clearCache, text.cacheCleared);
          }}
        >
          {text.clearCache}
        </button>
        <button
          type="button"
          onClick={() => {
            run(api.recovery.copyDiagnostics, text.diagnosticsCopied, text.diagnosticsNotCopied);
          }}
        >
          {text.copyDiagnostics}
        </button>
      </div>
      <output>{status}</output>
      <p class="disclaimer">{text.keepsLogin}</p>
    </main>
  );
}
