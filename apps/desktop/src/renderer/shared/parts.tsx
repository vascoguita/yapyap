import type { ComponentChildren, JSX } from 'preact';
import { en } from '../../shared/messages/en.ts';
import { Icon } from './icons.tsx';

export type Tone = 'success' | 'warning' | 'neutral' | 'accent';

const TONE_ICONS = {
  success: 'check',
  warning: 'alert',
  neutral: 'circle',
  accent: 'downloads',
} as const;

/** A short status, with an icon so it never rests on color alone. */
export function Pill(props: { readonly tone: Tone; readonly label: string }): JSX.Element {
  return (
    <span class={`pill ${props.tone}`}>
      <Icon name={TONE_ICONS[props.tone]} />
      {props.label}
    </span>
  );
}

/**
 * A row in the settings style: its label and hint, and the control they
 * describe. `for` names the field the label is for; `labelId` and `hintId`
 * let a control such as a radio group or a button point at them.
 */
export function Row(props: {
  readonly label: string;
  readonly for?: string;
  readonly labelId?: string;
  readonly hint?: string;
  readonly hintId?: string;
  readonly children: ComponentChildren;
}): JSX.Element {
  return (
    <div class="row">
      <div class="row-text">
        {props.for === undefined ? (
          <span id={props.labelId} class="row-label">
            {props.label}
          </span>
        ) : (
          <label class="row-label" for={props.for}>
            {props.label}
          </label>
        )}
        {props.hint === undefined ? null : (
          <p id={props.hintId} class="hint">
            {props.hint}
          </p>
        )}
      </div>
      <div class="row-control">{props.children}</div>
    </div>
  );
}

/** Rows that belong together, in one card under a short title. */
export function Group(props: {
  readonly id: string;
  readonly title: string;
  readonly children: ComponentChildren;
}): JSX.Element {
  return (
    <fieldset class="group-section" aria-labelledby={`${props.id}-group`}>
      <h2 id={`${props.id}-group`} class="group-title">
        {props.title}
      </h2>
      <div class="group">{props.children}</div>
    </fieldset>
  );
}

/**
 * A window in the settings style while what it shows loads, or once it
 * could not be read: its title and a line that says which.
 */
export function NotLoaded(props: {
  readonly loading: boolean;
  readonly title: string;
  readonly unavailable: string;
}): JSX.Element {
  return (
    <main class="settings-pane" aria-busy={props.loading}>
      <div class="settings-content">
        <h1>{props.title}</h1>
        <p role={props.loading ? undefined : 'alert'}>
          {props.loading ? en.common.loading : props.unavailable}
        </p>
      </div>
    </main>
  );
}
