import type {
  BarContent,
  BarDocument,
  BarKit,
  BarNode,
  BarParts,
  BarPlaces,
  SummaryContent,
  SummaryParts,
} from './assistant-bar-types.ts';
import type { Actions, Scope } from './page-kit.ts';

/**
 * The assistant's summary card above the message box (#705). Each runs in
 * the adapter world as part of the bar's kit, so it uses only its arguments.
 */

/**
 * The summary's box (#705): a region named by its heading, which starts
 * with the sparkle and ends with a cross to close it; the sections, which
 * scroll inside it; and its foot, which says how much it covers, or offers
 * Try Again. It opens on its own, so it never takes the focus from the
 * message box; screen readers hear once that it is ready.
 */
export function assistantSummaryCard(
  doc: BarDocument,
  bar: BarNode,
  places: BarPlaces,
  kit: BarKit,
): SummaryParts {
  const card = kit.node(doc, 'section', 'card', bar);
  card.setAttribute('role', 'region');
  card.setAttribute('aria-labelledby', 'summary-title');
  card.dataset['card'] = 'true';
  const head = kit.node(doc, 'div', 'card-head', card);
  head.append(kit.icon(doc, places.icons.sparkle, 'mark'));
  const cardTitle = kit.node(doc, 'h2', 'card-title', head);
  cardTitle.setAttribute('id', 'summary-title');
  const ready = kit.node(doc, 'span', 'status', head);
  ready.setAttribute('role', 'status');
  const cardClose = kit.node(doc, 'button', 'icon', head, 'closeSummary');
  cardClose.append(kit.icon(doc, places.icons.close, 'cross'));
  const cardBody = kit.node(doc, 'div', 'card-body', card);
  const foot = kit.node(doc, 'div', 'card-foot', card);
  const covers = kit.node(doc, 'p', 'covers', foot);
  const retry = kit.node(doc, 'button', 'action', foot, 'summarize');
  return { card, cardTitle, cardClose, ready, cardBody, covers, retry };
}

/**
 * Closes the summary, and gives the message box the focus back, which a
 * click on the box's cross had taken (#705).
 */
export function closeAssistantSummary(doc: BarDocument, scope: Scope, places: BarPlaces): void {
  ((scope[places.bridge] ?? {}) as Actions)['closeSummary']?.();
  (doc.querySelector(places.field) as BarNode | null)?.focus();
}

/**
 * Hangs the summary's box just below the open chat's header, at its
 * inline end, at most half as high as the space down to the bar (and
 * 420px), so the chat shows around it; the box scrolls inside (#705). It
 * is drawn over the chat, which keeps its height. The box is the bar's,
 * so it is placed from the bar's own top. Measuring forces a layout, so it
 * measures only while the box shows; it also times the working light to
 * the box's size.
 */
export function fitAssistantSummary(
  doc: BarDocument,
  places: BarPlaces,
  parts: BarParts,
  kit: Pick<BarKit, 'turn'>,
): void {
  const header = doc.querySelector(places.header) as BarNode | null;
  if (parts.card.hidden || header === null) {
    return;
  }
  const below = header.getBoundingClientRect().bottom + 12;
  const top = parts.bar.getBoundingClientRect().top;
  parts.card.style.insetBlockStart = `${String(Math.round(below - top))}px`;
  const room = Math.min(420, Math.max(96, (top - below) / 2));
  parts.card.style.maxBlockSize = `${String(Math.round(room))}px`;
  const box = parts.card.getBoundingClientRect();
  parts.card.style.setProperty('--edge-turn', kit.turn(box.width, box.height));
}

/**
 * Shows the summary's box (#705): while it is written, its heading and a
 * line that says so, with the light round its edge; then its sections; or
 * why none came, with Try Again when asking again may help. Screen readers
 * hear once that it is ready.
 */
export function summaryAssistantBar(
  doc: BarDocument,
  parts: BarParts,
  content: BarContent,
  kit: BarKit,
): void {
  const { summary, labels } = content;
  parts.bar.dataset['summary'] = summary?.stage ?? 'none';
  if (summary === null) {
    parts.ready.textContent = '';
    return;
  }
  parts.card.setAttribute('class', summary.stage === 'working' ? 'card working' : 'card');
  parts.card.setAttribute('aria-busy', String(summary.stage === 'working'));
  parts.cardTitle.textContent = summary.title;
  parts.cardClose.setAttribute('aria-label', labels.closeSummary);
  parts.cardClose.setAttribute('title', labels.closeSummary);
  parts.ready.textContent = summary.stage === 'shown' ? summary.ready : '';
  if (summary.stage === 'shown') {
    kit.sections(doc, parts, summary);
    return;
  }
  const line = doc.createElement('p');
  line.setAttribute('class', 'card-line');
  line.textContent = summary.stage === 'working' ? labels.summarizing : summary.problem;
  parts.cardBody.replaceChildren(line);
  parts.covers.hidden = true;
  parts.retry.hidden = summary.retry === '';
  parts.retry.textContent = summary.retry;
}

/** Fills the summary's box: its points as one list, as text, never markup, and its foot. */
export function assistantSummarySections(
  doc: BarDocument,
  parts: BarParts,
  summary: SummaryContent,
): void {
  const list = doc.createElement('ul');
  for (const text of summary.points) {
    const item = doc.createElement('li');
    item.textContent = text;
    list.append(item);
  }
  parts.cardBody.replaceChildren(list);
  parts.cardBody.scrollTop = 0;
  parts.covers.textContent = summary.covers;
  parts.covers.hidden = summary.covers === '';
  parts.retry.hidden = true;
}
