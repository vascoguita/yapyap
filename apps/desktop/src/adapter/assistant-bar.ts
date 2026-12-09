import { ASSISTANT_BAR_BRIDGE } from '../shared/api/assistant-bar-api.ts';
import { edgeTurn } from '../shared/working-edge.ts';
import {
  alignAssistantBar,
  assistantBoxSquared,
  assistantQuoteLayer,
  assistantTrayBox,
  fitAssistantTray,
  holdAssistantBarRoom,
  joinAssistantBar,
  raiseAssistantQuote,
  squareAssistantBox,
} from './assistant-bar-layout.ts';
import { BAR_STYLE } from './assistant-bar-style.ts';
import type {
  BarContent,
  BarDocument,
  BarHidden,
  BarKit,
  BarNode,
  BarParts,
  BarPlaces,
  BarRefresh,
  BarStore,
  HintContent,
  SummaryParts,
  TipParts,
} from './assistant-bar-types.ts';
import { ASSISTANT_ICONS } from './assistant-look.ts';
import {
  assistantSummaryCard,
  assistantSummarySections,
  closeAssistantSummary,
  fitAssistantSummary,
  summaryAssistantBar,
} from './assistant-summary.ts';
import { fingerprint } from './incoming.ts';
import {
  type Actions,
  paintWhatsAppTheme,
  type Scope,
  shadowPart,
  strokeIcon,
} from './page-kit.ts';
import { pagePart, type Placement } from './page-part.ts';
import { LANDMARKS } from './page-state.ts';

/**
 * Keeps the assistant's bar right above the open chat's message box, so
 * the conversation moves up to make room (ADR 0013). Runs in the adapter's
 * isolated world as source text, so it uses only its arguments. WhatsApp
 * drops the bar when it redraws a chat, so every render puts the same bar
 * back; it changes the bar only when its content changed. The page tells
 * it when the user types, so suggestions go as soon as the user writes
 * their own. It reports only where the bar is.
 */
export function renderAssistantBar(
  doc: BarDocument,
  scope: Scope,
  content: BarContent,
  places: BarPlaces,
  kit: BarKit,
): Placement {
  const footer = doc.querySelector(places.footer) as BarNode | null;
  const kept = scope[places.store] as BarStore | undefined;
  if (!content.visible || footer === null) {
    kept?.host.remove();
    return 'away';
  }
  const store = kept ?? kit.build(doc, scope, places, kit);
  scope[places.store] = store;
  const placed = footer.previousElementSibling !== store.host;
  const shown = kit.here(doc, content, places, kit.fingerprint);
  const place = (): void => {
    footer.before(store.host);
  };
  kit.refresh(doc, scope, places, { store, shown, placed, place }, kit);
  store.sync();
  kit.fit(doc, places, store.parts, kit);
  kit.align(scope, store.host, footer);
  kit.paint(scope, store.host, footer);
  kit.join(scope, footer, places, store, kit);
  if (placed) {
    // Into a chat that opened: WhatsApp may still be building its message box.
    store.follow();
  }
  return placed ? 'placed' : 'kept';
}

/**
 * What the bar shows in the chat open now: nothing of another chat's. The
 * main process learns that another chat opened only at its next look, up
 * to a second and a half later, while WhatsApp draws the new chat at once
 * and the bar comes back into it within a second, so the page tells
 * itself (#730). It names the open chat exactly as the look does, by the
 * fingerprint of its header's `textContent`: the laid-out `innerText` can
 * read differently from one moment to the next, which hid suggestions made
 * for the very chat on screen (#741).
 */
export function assistantBarHere(
  doc: BarDocument,
  content: BarContent,
  places: BarPlaces,
  hash: (text: string) => string,
): BarContent {
  const header = doc.querySelector(places.chatName) as BarNode | null;
  const open = header === null ? null : hash(header.textContent ?? '');
  return content.chat === null || content.chat === open
    ? content
    : { ...content, suggestions: [], notice: null, summary: null };
}

/**
 * Shows new content, and puts the bar back above a message box WhatsApp
 * drew anew, keeping the chat where the user left it. Putting it back
 * belongs inside that change: the chat's list gets shorter as the bar comes
 * in, so a chat WhatsApp opened at its end, measured after, read as
 * scrolled back by the bar's height and stayed there, its last messages
 * hidden (#743). Content that did not change is left alone.
 */
export function refreshAssistantBar(
  doc: BarDocument,
  scope: Scope,
  places: BarPlaces,
  { store, shown, placed, place }: BarRefresh,
  kit: BarKit,
): void {
  const key = JSON.stringify(shown);
  const fresh = store.key !== key;
  store.key = key;
  if (fresh || placed) {
    kit.room(scope, places, store.parts.bar, () => {
      if (placed) {
        place();
      }
      if (fresh) {
        kit.update(doc, store.parts, shown);
        kit.summary(doc, store.parts, shown, kit);
        kit.mark(store.parts, shown);
        kit.notice(store.parts, shown.notice);
        kit.tip(store.parts, shown.hint);
      }
    });
  }
}

/**
 * Builds the bar in a closed shadow root: WhatsApp's scripts cannot reach
 * into it to read what the assistant wrote, and its styles cannot restyle
 * it. One row says what a rewrite did, with Undo; the other holds the
 * suggestions, which show only while the message box is empty. The page
 * tells the bar when the user types, once, as the bar is built once per
 * world; nothing about the draft leaves the page.
 */
export function buildAssistantBar(
  doc: BarDocument,
  scope: Scope,
  places: BarPlaces,
  kit: BarKit,
): BarStore {
  const host = doc.createElement('div');
  const shadow = host.attachShadow({ mode: 'closed' });
  kit.node(doc, 'style', 'style', shadow).textContent = places.style;
  const bar = kit.node(doc, 'section', 'bar', shadow);
  const parts: BarParts = {
    ...kit.tipRow(doc, bar, places, kit),
    ...kit.rows(doc, bar, places, kit),
    ...kit.card(doc, bar, places, kit),
  };
  // Nothing shows until the first render says what to, so the room it takes is measured from none.
  for (const part of [parts.tip, parts.notice, parts.chips, parts.folded, parts.card]) {
    part.hidden = true;
  }
  host.style.display = 'none';
  kit.wire(shadow, scope, places, kit);
  const sync = (): void => {
    kit.show(doc, scope, places, store, kit);
    const footer = doc.querySelector(places.footer) as BarNode | null;
    if (footer !== null) {
      kit.join(scope, footer, places, store, kit);
    }
  };
  const store: BarStore = {
    host,
    parts,
    key: null,
    raised: undefined,
    squared: undefined,
    sync,
    follow: kit.watchPage(doc, scope, sync),
  };
  return store;
}

/**
 * Looks again as the user types, and after a click, which may start or
 * close a reply that WhatsApp shows at once and then animates (#764):
 * before every frame drawn in the second after it, so the tray follows
 * WhatsApp through its animation rather than at the next render, up to a
 * second later. It then stops. It returns that following, for the render
 * to start as the tray goes into a chat whose message box WhatsApp is
 * still building; following again starts the second anew.
 */
export function listenToAssistantPage(
  doc: BarDocument,
  scope: Scope,
  sync: () => void,
): () => void {
  doc.addEventListener('input', sync, true);
  // WhatsApp's editor deletes without an `input` event, so a key let go looks again.
  doc.addEventListener('keyup', sync, true);
  const frame = scope['requestAnimationFrame'] as (callback: (now: number) => void) => unknown;
  let start: number | undefined;
  let running = false;
  const step = (now: number): void => {
    start ??= now;
    sync();
    running = now - start < 1000;
    if (running) {
      frame.call(scope, step);
    }
  };
  const follow = (): void => {
    start = undefined;
    if (!running) {
      running = true;
      frame.call(scope, step);
    }
  };
  doc.addEventListener('click', follow, true);
  return follow;
}

/**
 * The bar's rows, each starting with the sparkle: the notice, with its
 * text, its button and close; the suggestions, under their heading, which
 * ends with the button that folds them away, with what tells screen
 * readers they are being written; and the one button they fold into, which
 * shows them again (#729, #764).
 */
export function assistantBarRows(
  doc: BarDocument,
  bar: BarNode,
  places: BarPlaces,
  kit: BarKit,
): Omit<BarParts, keyof SummaryParts | keyof TipParts> {
  const make = (tag: string, name: string, parent: BarNode, action?: string): BarNode =>
    kit.node(doc, tag, name, parent, action);
  const icon = (name: keyof BarPlaces['icons'], role: string): BarNode =>
    kit.icon(doc, places.icons[name], role);
  const notice = make('div', 'row notice', bar);
  notice.setAttribute('role', 'status');
  notice.append(icon('sparkle', 'mark'));
  const chips = make('div', 'chips', bar);
  const head = make('div', 'row head', chips);
  head.append(icon('sparkle', 'mark'));
  const folded = make('div', 'row folded', bar);
  const parts = {
    bar,
    notice,
    text: make('span', 'text', notice),
    action: make('button', 'action', notice, 'button'),
    close: make('button', 'icon', notice, 'button'),
    chips,
    heading: make('span', 'heading', head),
    collapse: make('button', 'icon', head, 'collapse'),
    list: make('ul', 'list', chips),
    status: make('span', 'status', chips),
    folded,
    expand: make('button', 'fold', folded, 'expand'),
    foldLabel: doc.createElement('span'),
  };
  parts.status.setAttribute('role', 'status');
  parts.foldLabel.setAttribute('class', 'fold-label');
  parts.close.dataset['id'] = 'close';
  parts.close.append(icon('close', 'cross'));
  parts.collapse.append(icon('fold', 'chevron'));
  parts.expand.append(icon('sparkle', 'mark'), parts.foldLabel, icon('unfold', 'chevron'));
  return parts;
}

/**
 * Which of the bar's rows hide: the suggestions while they are folded
 * away, or while there are none and none are being written; the button
 * they fold into unless they are folded and there are some to show again;
 * and the summary's box while there is none (#705), which has its own
 * place at the top of the chat. Neither row hides while the user types
 * (#743).
 */
export function assistantBarHidden(parts: BarParts): BarHidden {
  const { items = '0', writing } = parts.list.dataset;
  const collapsed = parts.bar.dataset['collapsed'] === 'true';
  const card = (parts.bar.dataset['summary'] ?? 'none') === 'none';
  const nothing = items === '0' && writing !== 'true';
  const chips = collapsed || nothing;
  const folded = !collapsed || items === '0';
  const tip = parts.tip.dataset['state'] !== 'shown';
  const tray = [chips, folded, parts.notice.hidden, tip].every(Boolean);
  return { chips, folded, card, tip, tray, bar: tray && card };
}

/**
 * Shows the suggestions only while the message box is empty, and the bar
 * only with something in it. Measuring forces a layout, and the bar
 * renders about once a second, so only a change in what shows, which alone
 * moves its height, measures it.
 */
export function showAssistantBar(
  doc: BarDocument,
  scope: Scope,
  places: BarPlaces,
  { host, parts }: Pick<BarStore, 'host' | 'parts'>,
  kit: BarKit,
): void {
  const field = doc.querySelector(places.field) as BarNode | null;
  const typed = (field?.textContent ?? '').trim() !== '';
  // They stay while the user types, a little quieter (#743).
  parts.bar.dataset['typed'] = String(typed);
  // A tip that waits for typing stays once it showed, until the user answers it (#706).
  if (typed && parts.tip.dataset['state'] === 'waiting') {
    parts.tip.dataset['state'] = 'shown';
  }
  const hidden = kit.hidden(parts);
  const display = hidden.bar ? 'none' : '';
  const same = (['chips', 'folded', 'card', 'tip'] as const).every(
    (row) => parts[row].hidden === hidden[row],
  );
  const tray = String(!hidden.tray);
  if (
    !same ||
    `${host.style.display}/${String(parts.bar.dataset['tray'])}` !== `${display}/${tray}`
  ) {
    kit.room(scope, places, parts.bar, () => {
      parts.chips.hidden = hidden.chips;
      parts.folded.hidden = hidden.folded;
      parts.card.hidden = hidden.card;
      parts.tip.hidden = hidden.tip;
      parts.bar.dataset['tray'] = tray;
      host.style.display = display;
    });
  }
}

/**
 * Acts on the user's clicks and keys, never on ones a page script made up,
 * and keeps keys pressed on the bar from reaching WhatsApp's own
 * shortcuts. Escape in the summary's box closes it (#705).
 */
export function wireAssistantBar(
  shadow: BarNode,
  scope: Scope,
  places: BarPlaces,
  kit: BarKit,
): void {
  const doc = shadow.ownerDocument;
  shadow.addEventListener('keydown', (event) => {
    event.stopPropagation();
    const inCard = event.isTrusted && (event.target as BarNode).closest('[data-card]') !== null;
    if (inCard && event.key === 'Escape') {
      kit.close(doc, scope, places);
    }
  });
  shadow.addEventListener('click', (event) => {
    const control = event.isTrusted ? (event.target as BarNode).closest('[data-action]') : null;
    if (control !== null) {
      kit.act(doc, scope, places, control, kit);
    }
  });
}

/**
 * Does what the user clicked: closing the summary also gives the message
 * box the focus back; anything else goes to the main process. A
 * suggestion is named by its index, the notice's button by its ID;
 * folding takes nothing.
 */
export function actOnAssistantBar(
  doc: BarDocument,
  scope: Scope,
  places: BarPlaces,
  control: BarNode,
  kit: BarKit,
): void {
  const { action, index, id } = control.dataset;
  if (action === 'closeSummary') {
    kit.close(doc, scope, places);
    return;
  }
  const act = (...value: [unknown?]): void => {
    ((scope[places.bridge] ?? {}) as Actions)[String(action)]?.(...value);
  };
  if (index !== undefined) {
    act(Number(index));
  } else if (id === undefined) {
    act();
  } else {
    act(id);
  }
  // The tip goes once answered, so the focus goes back to the message box rather than nowhere (#706).
  if (action === 'hint') {
    (doc.querySelector(places.field) as BarNode | null)?.focus();
  }
}

/** Shows new content, writing the assistant's text only as text, never as markup. */
export function updateAssistantBar(doc: BarDocument, parts: BarParts, content: BarContent): void {
  const { labels, suggestions } = content;
  const named = (node: BarNode, name: string): void => {
    node.setAttribute('aria-label', name);
    node.setAttribute('title', name);
  };
  parts.bar.setAttribute('aria-label', labels.label);
  parts.chips.setAttribute('aria-label', labels.suggestions);
  parts.heading.textContent = labels.suggestions;
  named(parts.collapse, labels.collapse);
  named(parts.expand, labels.expand);
  named(parts.close, labels.close);
  parts.foldLabel.textContent = labels.folded;
  // While suggestions are written, three blank chips hold their place (#703).
  const writing = content.writing && suggestions.length === 0;
  const chip = (text: string, index: number): BarNode => {
    const item = doc.createElement('li');
    const button = doc.createElement('button');
    button.setAttribute('class', 'chip');
    button.setAttribute('type', 'button');
    button.setAttribute('title', `${text}\n${labels.use}`);
    button.dataset['action'] = 'use';
    button.dataset['index'] = String(index);
    button.textContent = text;
    item.append(button);
    return item;
  };
  // One chip says they are being written; the status tells screen readers instead (#743).
  const blank = (): BarNode => {
    const item = doc.createElement('li');
    item.setAttribute('class', 'placeholder working');
    item.setAttribute('aria-hidden', 'true');
    item.textContent = labels.writing;
    return item;
  };
  const items = writing ? [blank()] : suggestions.map((text, index) => chip(text, index));
  parts.list.replaceChildren(...items);
}

/**
 * Marks what the row is doing, for its styles, for the rows that show, and
 * for screen readers: folded away or not (#729), and how many suggestions
 * there are, or that they are being written (#703).
 */
export function markAssistantBar(parts: BarParts, content: BarContent): void {
  const writing = content.writing && content.suggestions.length === 0;
  parts.bar.dataset['collapsed'] = String(content.collapsed);
  parts.collapse.setAttribute('aria-expanded', 'true');
  parts.expand.setAttribute('aria-expanded', 'false');
  parts.list.dataset['items'] = String(content.suggestions.length);
  parts.list.dataset['writing'] = String(writing);
  parts.list.setAttribute('aria-busy', String(writing));
  parts.status.textContent = writing ? content.labels.writing : '';
}

/**
 * YapYap's tip (#706): a light bulb, never the assistant's sparkle, as the
 * tip is YapYap's own; its line; its button; Don’t Show Again; and the
 * cross, which is Later. Screen readers hear it once, politely, by its
 * name, so it never interrupts typing.
 */
export function assistantTipRow(
  doc: BarDocument,
  bar: BarNode,
  places: BarPlaces,
  kit: BarKit,
): TipParts {
  const tip = kit.node(doc, 'div', 'row notice tip', bar);
  tip.setAttribute('role', 'status');
  tip.append(kit.icon(doc, places.icons.bulb, 'bulb'));
  const tipText = kit.node(doc, 'span', 'text', tip);
  const controls = kit.node(doc, 'span', 'controls', tip);
  const button = (name: string, id: string): BarNode => {
    const made = kit.node(doc, 'button', name, controls, 'hint');
    made.dataset['id'] = id;
    return made;
  };
  const tipAction = button('action', 'act');
  const tipNever = button('quiet', 'never');
  const tipLater = button('icon', 'later');
  tipLater.append(kit.icon(doc, places.icons.close, 'cross'));
  return { tip, tipText, tipAction, tipNever, tipLater };
}

/**
 * Shows the tip, as text only. A tip that waits for typing shows once the
 * user types, and stays; one the user already saw keeps showing while its
 * words are the same, whatever else changes on the bar.
 */
export function tipAssistantBar(parts: TipParts, hint: HintContent | null): void {
  const key = JSON.stringify(hint);
  if (parts.tip.dataset['key'] === key) {
    return;
  }
  parts.tip.dataset['key'] = key;
  const none = { label: '', text: '', action: '', later: '', never: '', whenTyping: false };
  const { label, text, action, later, never, whenTyping } = hint ?? none;
  parts.tip.dataset['state'] = hint === null ? 'none' : ['shown', 'waiting'][Number(whenTyping)];
  parts.tip.setAttribute('aria-label', label);
  parts.tipText.textContent = text;
  parts.tipAction.textContent = action;
  parts.tipNever.textContent = never;
  parts.tipLater.setAttribute('aria-label', later);
  parts.tipLater.setAttribute('title', later);
}

/** Shows what a rewrite did, or what keeps the assistant from answering, with its one button. */
export function noticeAssistantBar(parts: BarParts, notice: BarContent['notice']): void {
  const { text, button } = notice ?? { text: '', button: null };
  parts.notice.hidden = notice === null;
  parts.text.textContent = text;
  parts.action.hidden = button === null;
  parts.action.textContent = button?.label ?? '';
  parts.action.dataset['id'] = button?.id ?? '';
  // Undo answers the rewrite the notice is about, which goes once the user sends or undoes it.
  parts.close.hidden = button?.id === 'undo';
}

const PLACES: BarPlaces = {
  footer: LANDMARKS.composerFooter,
  field: LANDMARKS.composer,
  quote: LANDMARKS.composerQuote,
  conversation: LANDMARKS.conversation,
  header: LANDMARKS.conversationHeader,
  message: LANDMARKS.message,
  chatName: LANDMARKS.chatName,
  store: 'yapyapAssistantBarView',
  bridge: ASSISTANT_BAR_BRIDGE,
  style: BAR_STYLE,
  icons: {
    sparkle: ASSISTANT_ICONS.sparkle,
    close: ASSISTANT_ICONS.close,
    fold: ASSISTANT_ICONS.fold,
    unfold: ASSISTANT_ICONS.caret,
    bulb: ASSISTANT_ICONS.bulb,
  },
};

/** The assistant bar, as it goes into WhatsApp's page (#833). */
export const ASSISTANT_BAR = pagePart<BarContent>('assistant-bar', renderAssistantBar, PLACES, {
  align: alignAssistantBar,
  join: joinAssistantBar,
  box: assistantTrayBox,
  raise: raiseAssistantQuote,
  fitTray: fitAssistantTray,
  square: squareAssistantBox,
  squaredBy: assistantBoxSquared,
  layer: assistantQuoteLayer,
  watchPage: listenToAssistantPage,
  paint: paintWhatsAppTheme,
  room: holdAssistantBarRoom,
  build: buildAssistantBar,
  rows: assistantBarRows,
  node: shadowPart,
  show: showAssistantBar,
  wire: wireAssistantBar,
  update: updateAssistantBar,
  notice: noticeAssistantBar,
  icon: strokeIcon,
  here: assistantBarHere,
  fingerprint: fingerprint,
  hidden: assistantBarHidden,
  mark: markAssistantBar,
  refresh: refreshAssistantBar,
  card: assistantSummaryCard,
  summary: summaryAssistantBar,
  sections: assistantSummarySections,
  fit: fitAssistantSummary,
  act: actOnAssistantBar,
  turn: edgeTurn,
  close: closeAssistantSummary,
  tipRow: assistantTipRow,
  tip: tipAssistantBar,
});
