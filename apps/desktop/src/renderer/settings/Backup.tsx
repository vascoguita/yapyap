import type { JSX } from 'preact';
import { useState } from 'preact/hooks';
import type { ChromeApi, TransferResult } from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import { Group, Row } from '../shared/parts.tsx';

const text = en.settings;

type Transfer = (operation: () => Promise<TransferResult>, onDone: () => void) => void;

/** Runs an export or import and keeps what to tell the user about it. */
function useTransfer(): readonly [string, Transfer] {
  const [status, setStatus] = useState('');
  const run: Transfer = (operation, onDone) => {
    operation().then(
      (result) => {
        setStatus(result.message);
        if (result.outcome === 'done') {
          onDone();
        }
      },
      () => {
        setStatus(text.backup.failed);
      },
    );
  };
  return [status, run];
}

/** A row that does one thing, with its button on the right. */
function ActionRow(props: {
  readonly id: string;
  readonly label: string;
  readonly hint: string;
  readonly button: string;
  readonly onClick: () => void;
}): JSX.Element {
  return (
    <Row
      label={props.label}
      labelId={`${props.id}-label`}
      hint={props.hint}
      hintId={`${props.id}-hint`}
    >
      <button type="button" aria-describedby={`${props.id}-hint`} onClick={props.onClick}>
        {props.button}
      </button>
    </Row>
  );
}

/** Settings › Backup: the settings to a file, or back from one. */
export function Backup(props: {
  readonly api: ChromeApi;
  readonly onImported: () => void;
}): JSX.Element {
  const { api, onImported } = props;
  const [status, run] = useTransfer();
  const words = text.backup;
  return (
    <>
      <Group id="settings-file" title={text.groups.settingsFile}>
        <ActionRow
          id="backup-export"
          label={words.exportLabel}
          hint={words.exportHint}
          button={words.export}
          onClick={() => {
            run(api.settings.export, () => undefined);
          }}
        />
        <ActionRow
          id="backup-import"
          label={words.importLabel}
          hint={words.importHint}
          button={words.import}
          onClick={() => {
            run(api.settings.import, onImported);
          }}
        />
      </Group>
      <output class="group-note">{status}</output>
    </>
  );
}
