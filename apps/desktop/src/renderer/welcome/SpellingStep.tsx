import type { JSX } from 'preact';
import { useCallback } from 'preact/hooks';
import type { ChromeApi, SettingsSnapshot } from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import { useShownDictionaries } from '../settings/dictionary-states.ts';
import { fieldsOf, type Change } from '../settings/Field.tsx';
import { Picker, useSpelling } from '../settings/Spelling.tsx';

const text = en.welcome;

/**
 * Spell checking at the first launch (#706). On Windows and Linux it
 * downloads dictionaries from Google, so it stays off until the user picks
 * the languages they write in, which turns it on: the pick is the consent
 * (C55 in ADR 0008). macOS checks spelling itself and lists no dictionaries.
 */
export function SpellingStep(props: {
  readonly api: ChromeApi;
  readonly snapshot: SettingsSnapshot;
  readonly onChange: Change;
}): JSX.Element {
  const { api, snapshot, onChange } = props;
  const enabled = snapshot.values['spelling.enabled'] === true;
  const { state, setState, retry } = useSpelling(api, enabled);
  const shown = useShownDictionaries(state?.dictionaries ?? {});
  const listed = state !== undefined && state.available.length > 0;
  // The languages are saved first: turning spelling on asks for them again, which must find the pick (#706).
  const pick = useCallback(
    (languages: readonly string[]): void => {
      void api.spelling.choose(languages).then((next) => {
        setState(next);
        if (!enabled) {
          onChange('spelling.enabled', true);
        }
      });
    },
    [api, enabled, onChange, setState],
  );
  return (
    <section class="welcome-spelling">
      <h2>{text.spelling}</h2>
      {state === undefined ? null : (
        <p class="hint">{listed ? text.spellingNote : text.spellingNoteMac}</p>
      )}
      <div class="group">{fieldsOf(['spelling.enabled'], snapshot, onChange)}</div>
      {listed ? (
        <div class="group">
          <Picker state={state} dimmed={false} onChoose={pick} onRetry={retry} shown={shown} />
        </div>
      ) : null}
    </section>
  );
}
