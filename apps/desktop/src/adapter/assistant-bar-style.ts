import { edgeTurn, WORKING_EDGE } from '../shared/working-edge.ts';
import { ASSISTANT_THEME } from './assistant-look.ts';

/**
 * The bar's own styles, inside its shadow root. There is no band: the
 * notice and the suggestions float on the chat's wallpaper above WhatsApp's
 * message box, lined up with its edges (#743). They are flat pills in the
 * assistant's tint, as its rewrite button is, never white and shadowed:
 * that is how WhatsApp draws messages, and they read as ones received. First in the suggestions' row is the one
 * control that folds them away and, folded, shows them again, in the same
 * place either way (#729). The chips wrap onto more lines, each at most two
 * lines high (#709); while they are written, one chip says so with a light
 * travelling round its edge (#703, `WORKING_EDGE`); while the user types,
 * they stay, a little quieter. Logical properties only, so it mirrors for
 * right-to-left languages (ADR 0012).
 */
export const BAR_STYLE = `${ASSISTANT_THEME}${WORKING_EDGE}
:host {
  display: block;
  --tray: var(--chip);
  --tray-chip: color-mix(in srgb, var(--text) 6%, var(--tray));
  --tray-chip-hover: color-mix(in srgb, var(--text) 11%, var(--tray));
  --tray-line: color-mix(in srgb, var(--text) 10%, var(--tray));
}
[hidden] { display: none !important; }
.bar {
  position: relative; display: flex; flex-direction: column; gap: var(--space-1); box-sizing: border-box;
  padding-block: 6px var(--space-2); padding-inline: var(--space-4); background: transparent;
  color: var(--text); font-family: inherit; font-size: var(--font-body);
}
/* The sparkle and the arrow centred 26px in from the box's edges, over its first and last buttons. */
.bar[data-tray='true'] {
  isolation: isolate; padding-block: var(--space-2) 10px; padding-inline: 18px 10px;
}
.bar[data-tray='true']::before {
  content: ''; position: absolute; inset: 0; z-index: -1;
  border-start-start-radius: 26px; border-start-end-radius: 26px; background: var(--tray);
  box-shadow: var(--tray-shadow, none); clip-path: inset(-16px -16px 0 -16px);
}
.bar[data-tray='true'][data-joined='quote']::before { border-radius: 0; clip-path: inset(0 -16px); }
.bar[data-tray='true']::after {
  content: ''; position: absolute; inset-inline: var(--space-4); inset-block-end: 0;
  block-size: 1px; background: var(--tray-line);
}
.row { display: flex; align-items: center; gap: var(--space-2); min-inline-size: 0; }
svg {
  flex: none; inline-size: 20px; block-size: 20px; fill: none; stroke: currentColor;
  stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
}
.mark { color: var(--ai); }
button { font: inherit; cursor: pointer; }
button:focus-visible { outline: 2px solid var(--ai); outline-offset: 2px; }
.notice { min-block-size: 36px; }
/* YapYap's tip: neutral, never the assistant's tint; its controls wrap below its line together (#706). */
.tip { flex-wrap: wrap; column-gap: var(--space-2); }
.tip .bulb { color: var(--muted); }
.tip .text { flex: 1 1 16em; }
.controls { display: flex; flex: none; align-items: center; gap: var(--space-1); margin-inline-start: auto; }
.quiet {
  flex: none; min-block-size: 32px; padding-inline: var(--space-2); border: 0;
  border-radius: var(--radius-pill); background: transparent; color: var(--muted); font-size: var(--font-hint);
}
.quiet:hover { background: var(--hover); color: var(--text); }
.text { flex: 1; min-inline-size: 0; padding-block: 6px; overflow-wrap: anywhere; }
.action {
  flex: none; min-block-size: 32px; padding-inline: var(--space-3);
  border: 0; border-radius: var(--radius-pill); background: var(--tray-chip); color: var(--ai); font-weight: 600;
}
.action:hover { background: var(--tray-chip-hover); }
.icon {
  display: grid; flex: none; place-items: center; inline-size: 32px; block-size: 32px;
  padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--muted);
}
.icon:hover { background: var(--hover); }
.chips { display: flex; flex-direction: column; gap: var(--space-1); }
.head { min-block-size: 32px; }
.head .mark, .folded .mark { inline-size: 16px; block-size: 16px; }
.heading { flex: 1; min-inline-size: 0; color: var(--muted); font-size: var(--font-hint); }
.list {
  display: flex; flex-wrap: wrap; gap: var(--space-2); min-inline-size: 0; margin: 0;
  padding: var(--space-1) var(--space-2) 0 0; list-style: none;
}
li { display: flex; min-inline-size: 0; max-inline-size: 100%; }
.chip {
  display: -webkit-box; min-block-size: 36px; max-inline-size: 100%; padding-block: 7px;
  padding-inline: 14px; overflow: hidden; border: 0; border-radius: 18px;
  background: var(--tray-chip); color: var(--text); font-size: var(--font-body); line-height: 1.3;
  text-align: start; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2;
  overflow-wrap: anywhere;
}
.chip:hover { background: var(--tray-chip-hover); }
.placeholder {
  --edge: var(--ai); --edge-track: var(--tray-line); --edge-fill: var(--tray-chip);
  --edge-turn: ${edgeTurn(184, 36)};
  flex: none; align-items: center; box-sizing: border-box; inline-size: 184px; block-size: 36px;
  padding-inline: 14px; overflow: hidden; border: 0; border-radius: var(--radius-pill);
  background: var(--tray-chip); color: var(--muted); white-space: nowrap;
  text-overflow: ellipsis;
}
.status {
  position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%);
  white-space: nowrap;
}
.fold {
  display: flex; flex: 1; align-items: center; gap: var(--space-2); min-block-size: 32px;
  padding: 0; border: 0; background: transparent; color: var(--muted);
  font-size: var(--font-hint); text-align: start;
}
/* As big as the fold button's, and in the 32px it has, so the arrow keeps its place as they fold (#764). */
.head .chevron, .fold .chevron { inline-size: 18px; block-size: 18px; }
.fold .chevron { margin-inline: 7px; }
.fold-label { flex: 1; }
.bar[data-typed='true'] .chips { opacity: 0.7; }
.bar[data-typed='true'] .chips:hover, .bar[data-typed='true'] .chips:focus-within { opacity: 1; }
.card {
  position: absolute; inset-inline-end: var(--space-4); inline-size: min(360px, calc(100% - 2 * var(--space-4)));
  display: flex; flex-direction: column; box-sizing: border-box; overflow: hidden;
  border: 1px solid var(--ai-border); border-radius: 16px; background: var(--ai-tint);
  box-shadow: 0 4px 16px var(--shadow);
  --edge: var(--ai); --edge-track: var(--ai-border); --edge-fill: var(--ai-tint);
}
.card:focus-visible { outline: 2px solid var(--ai); outline-offset: 2px; }
.card-head {
  display: flex; flex: none; align-items: center; gap: var(--space-2);
  padding-block: var(--space-1); padding-inline: var(--space-3) var(--space-1);
}
.card-title { flex: 1; min-inline-size: 0; margin: 0; font-size: var(--font-body); font-weight: 600; }
.card-body {
  flex: 1 1 auto; min-block-size: 0; overflow-y: auto; padding-inline: var(--space-3); padding-block-end: var(--space-2);
  scrollbar-width: thin; scrollbar-color: var(--ai-border) transparent;
}
.card-body ul { margin: 0; padding-inline-start: var(--space-4); }
.card-body li { display: list-item; margin-block-end: var(--space-1); overflow-wrap: anywhere; line-height: 1.35; }
.card-line { margin: 0; color: var(--muted); line-height: 1.35; overflow-wrap: anywhere; }
.card-foot {
  display: flex; flex: none; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: var(--space-2); padding-block: 0 var(--space-2); padding-inline: var(--space-3);
}
.card-foot:not(:has(> :not([hidden]))) { display: none; }
.covers { flex: 1 1 12em; margin: 0; color: var(--muted); font-size: var(--font-hint); }
.card-foot .action { margin-inline-start: auto; }
`;
