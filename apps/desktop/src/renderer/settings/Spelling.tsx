import type { JSX } from 'preact';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import {
  MAX_SPELLING_LANGUAGES,
  type ChromeApi,
  type SettingsSnapshot,
  type SpellingLanguages,
} from '../../shared/api/chrome-api.ts';
import { en } from '../../shared/messages/en.ts';
import { edgeTurn } from '../../shared/working-edge.ts';
import { Icon } from '../shared/icons.tsx';
import { useShownDictionaries, type ShownDictionary } from './dictionary-states.ts';
import { fieldsOf, Group, type Change } from './Field.tsx';

const text = en.spellingLanguages;
const groups = en.settings.groups;

/** A language's name in a locale; the code itself where the locale has none. */
function nameIn(locale: string, code: string): string {
  const names = new Intl.DisplayNames([locale], {
    type: 'language',
    languageDisplay: 'standard',
    fallback: 'none',
  });
  return names.of(code) ?? code;
}

/** Each language in itself, so people find their own, and in English. */
export function languageNames(code: string): { readonly own: string; readonly english: string } {
  return { own: nameIn(code, code), english: nameIn('en', code) };
}

/** Lowercase without accents, so “portugues” finds “Português”. */
const folded = (value: string): string =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

interface Language {
  readonly code: string;
  readonly own: string;
  readonly english: string;
}

/** The chosen languages first, then the rest by English name, keeping those the search matches. */
function listed(state: SpellingLanguages, query: string): Language[] {
  const wanted = folded(query.trim());
  return state.available
    .map((code) => ({ code, ...languageNames(code) }))
    .filter((language) =>
      [language.code, language.own, language.english].some((name) => folded(name).includes(wanted)),
    )
    .sort(
      (a, b) =>
        Number(state.chosen.includes(b.code)) - Number(state.chosen.includes(a.code)) ||
        a.english.localeCompare(b.english, 'en'),
    );
}

interface PickerProps {
  readonly state: SpellingLanguages;
  /** Faded while spell checking is off; the choice still applies once it is on. */
  readonly dimmed: boolean;
  readonly onChoose: (languages: readonly string[]) => void;
  /** Asks again for the dictionaries that could not be downloaded (#704). */
  readonly onRetry: () => void;
  /** What each language's row shows about its dictionary (#741). */
  readonly shown: Readonly<Record<string, ShownDictionary>>;
}

/** The pill that works while a dictionary downloads, its light at the pace of every other (#741). */
function Downloading(): JSX.Element {
  const pill = useRef<HTMLOutputElement>(null);
  useLayoutEffect(() => {
    const node = pill.current;
    node?.style.setProperty('--edge-turn', edgeTurn(node.offsetWidth, node.offsetHeight));
  }, []);
  return (
    <output ref={pill} class="dictionary-pill working">
      {text.downloading}
    </output>
  );
}

/**
 * How a language's dictionary stands, beside its name (#741): a small pill
 * with the working edge while it downloads, a check and "Downloaded" once
 * it has, and "Could not download" with Try Again when it failed. Each
 * change is announced.
 */
function Dictionary(props: {
  readonly shown: ShownDictionary | undefined;
  readonly onRetry: () => void;
}): JSX.Element | null {
  switch (props.shown) {
    case 'downloading':
      return (
        <span class="dictionary">
          <Downloading />
        </span>
      );
    case 'downloaded':
      return (
        <span class="dictionary downloaded">
          <Icon name="check" />
          <output>{text.downloaded}</output>
        </span>
      );
    case 'failed':
      return (
        <span class="dictionary failed">
          <output>{text.failed}</output>
          <button type="button" onClick={props.onRetry}>
            {text.retry}
          </button>
        </span>
      );
    default:
      return null;
  }
}

const rowClass = (dimmed: boolean): string => (dimmed ? 'row dimmed' : 'row');

/** What is checked now, in words, as the row's name and its hint. */
function summaryOf({ chosen, inUse }: SpellingLanguages): { label: string; hint: string } {
  const max = MAX_SPELLING_LANGUAGES;
  if (chosen.length > 0) {
    // The count and the limit apart, so the limit cannot read as how many languages there are.
    const hint = chosen.length >= max ? text.limitReached : text.limit({ max });
    return { label: text.chosen({ count: chosen.length }), hint };
  }
  if (inUse.length === 0) {
    return { label: text.noSystem, hint: text.noSystemHint({ max }) };
  }
  const names = inUse.map((code) => languageNames(code).own).join(', ');
  return { label: text.system({ names }), hint: text.systemHint({ max }) };
}

function Summary(props: PickerProps): JSX.Element {
  const { label, hint } = summaryOf(props.state);
  // Several downloads at once are told here too, as their rows may be scrolled away (#741).
  const downloading = Object.values(props.shown).filter((shown) => shown === 'downloading').length;
  return (
    <div class={rowClass(props.dimmed)}>
      <div class="row-text">
        <span class="row-label">{label}</span>
        <p class="hint">{hint}</p>
        {downloading < 2 ? null : (
          <p class="hint">{text.downloadingCount({ count: downloading })}</p>
        )}
      </div>
      {props.state.chosen.length === 0 ? null : (
        <div class="row-control">
          <button
            type="button"
            onClick={() => {
              props.onChoose([]);
            }}
          >
            {text.useSystem}
          </button>
        </div>
      )}
    </div>
  );
}

function LanguageList(props: PickerProps & { readonly query: string }): JSX.Element {
  const { chosen } = props.state;
  const languages = listed(props.state, props.query);
  if (languages.length === 0) {
    return (
      <div class="row">
        <p class="hint">{text.noMatch}</p>
      </div>
    );
  }
  const full = chosen.length >= MAX_SPELLING_LANGUAGES;
  return (
    <ul class={props.dimmed ? 'languages dimmed' : 'languages'}>
      {languages.map(({ code, own, english }) => {
        const checked = chosen.includes(code);
        return (
          <li key={code}>
            <label>
              <input
                type="checkbox"
                checked={checked}
                disabled={!checked && full}
                onChange={() => {
                  props.onChoose(
                    checked ? chosen.filter((other) => other !== code) : [...chosen, code],
                  );
                }}
              />
              <span lang={code}>{own}</span>
              {own === english ? null : <span class="hint">{english}</span>}
            </label>
            <Dictionary shown={props.shown[code]} onRetry={props.onRetry} />
          </li>
        );
      })}
    </ul>
  );
}

export function Picker(props: PickerProps): JSX.Element {
  const [query, setQuery] = useState('');
  return (
    <>
      <Summary {...props} />
      <div class="row spelling-search">
        <input
          type="search"
          aria-label={text.search}
          placeholder={text.search}
          value={query}
          onInput={(event) => {
            setQuery(event.currentTarget.value);
          }}
        />
      </div>
      <LanguageList {...props} query={query} />
    </>
  );
}

/** macOS lists no dictionaries: its own spell checker follows the system's languages. */
function ChosenByMacos({ dimmed }: { readonly dimmed: boolean }): JSX.Element {
  return (
    <div class={rowClass(dimmed)}>
      <div class="row-text">
        <span class="row-label">{text.macosLabel}</span>
        <p class="hint">{text.macos}</p>
      </div>
    </div>
  );
}

/**
 * Where the downloaded dictionaries stay, and the ones no language in use
 * needs, to remove (#704).
 */
function Dictionaries(props: {
  readonly state: SpellingLanguages;
  readonly api: ChromeApi;
  readonly onState: (state: SpellingLanguages) => void;
}): JSX.Element {
  const { state, api } = props;
  return (
    <Group id="spelling-dictionaries" title={text.dictionaries}>
      <div class="row">
        <div class="row-text">
          <p class="hint">{text.dictionariesHint({ folder: state.folder })}</p>
        </div>
        <div class="row-control">
          <button type="button" onClick={() => void api.spelling.showFolder()}>
            {text.showFolder}
          </button>
        </div>
      </div>
      {state.unused === 0 ? null : (
        <div class="row">
          <div class="row-text">
            <p class="hint">{text.unused({ count: state.unused })}</p>
          </div>
          <div class="row-control">
            <button
              type="button"
              onClick={() => void api.spelling.removeUnused().then(props.onState)}
            >
              {text.removeUnused}
            </button>
          </div>
        </div>
      )}
    </Group>
  );
}

/** The languages and dictionaries, and what changes them. */
interface Spelling {
  readonly state: SpellingLanguages | undefined;
  readonly setState: (state: SpellingLanguages) => void;
  readonly choose: (languages: readonly string[]) => void;
  readonly retry: () => void;
}

/** The languages and dictionaries, shared by Settings and the welcome (#706). */
export function useSpelling(api: ChromeApi, checking: boolean): Spelling {
  const [state, setState] = useState<SpellingLanguages>();
  // Turning spell checking on starts the downloads, so the page asks again (#741).
  useEffect(() => {
    void api.spelling.languages().then(setState);
  }, [api, checking]);
  const choose = useCallback(
    (languages: readonly string[]): void => {
      void api.spelling.choose(languages).then(setState);
    },
    [api],
  );
  const retry = useCallback((): void => {
    void api.spelling.retry().then(setState);
  }, [api]);
  useDownloads(api, state, setState);
  return { state, setState, choose, retry };
}

/** Asks again how the dictionaries stand every second while one is being downloaded. */
function useDownloads(
  api: ChromeApi,
  state: SpellingLanguages | undefined,
  setState: (state: SpellingLanguages) => void,
): void {
  const downloading = Object.values(state?.dictionaries ?? {}).includes('downloading');
  useEffect(() => {
    if (!downloading) {
      return undefined;
    }
    const timer = setInterval(() => void api.spelling.languages().then(setState), 1000);
    return () => {
      clearInterval(timer);
    };
  }, [api, downloading, setState]);
}

/**
 * Settings › Spelling: the switch, then the languages it checks; none
 * chosen means the system's (#73).
 */
export function SpellingSection(props: {
  readonly api: ChromeApi;
  readonly snapshot: SettingsSnapshot;
  readonly onChange: Change;
}): JSX.Element {
  const { api, snapshot, onChange } = props;
  const { state, setState, choose, retry } = useSpelling(
    api,
    snapshot.values['spelling.enabled'] === true,
  );
  const shown = useShownDictionaries(state?.dictionaries ?? {});
  const dimmed = snapshot.values['spelling.enabled'] !== true;
  return (
    <>
      <Group id="spell-checking" title={groups.spellChecking}>
        {fieldsOf(['spelling.enabled'], snapshot, onChange)}
      </Group>
      {state === undefined || state.available.length === 0 ? null : (
        <Dictionaries state={state} api={api} onState={setState} />
      )}
      {state === undefined ? null : (
        <Group id="spelling-languages" title={groups.spellingLanguages}>
          {state.available.length === 0 ? (
            <ChosenByMacos dimmed={dimmed} />
          ) : (
            <Picker state={state} dimmed={dimmed} onChoose={choose} onRetry={retry} shown={shown} />
          )}
        </Group>
      )}
    </>
  );
}
