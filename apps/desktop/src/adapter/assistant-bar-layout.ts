import type { BarKit, BarNode, BarPlaces, BarStore } from './assistant-bar-types.ts';
import type { Scope } from './page-kit.ts';

/**
 * Where the assistant's bar sits around WhatsApp's message box, and how it
 * shares the room there (ADR 0013). Each runs in the adapter world as part
 * of the bar's kit, so it uses only its arguments.
 */

/**
 * Puts the bar where the message box is in WhatsApp's layout. WhatsApp
 * orders the open chat's parts with flexbox `order` and lays a positioned
 * wallpaper over the chat, so the bar takes the message box's order and
 * stacking, read anew on every render in case WhatsApp changes them (#466).
 */
export function alignAssistantBar(scope: Scope, host: BarNode, footer: BarNode): void {
  const computed = scope['getComputedStyle'] as (node: BarNode) => {
    readonly order: string;
    readonly zIndex: string;
  };
  const { order, zIndex } = computed.call(scope, footer);
  host.style.order = order;
  host.style.position = 'relative';
  host.style.zIndex = zIndex;
}

/**
 * WhatsApp's message box: the field's nearest box with a fill of its own,
 * whose width, fill and corners the tray takes on (#764); null without one.
 */
export function assistantTrayBox(scope: Scope, footer: BarNode, places: BarPlaces): BarNode | null {
  const computed = scope['getComputedStyle'] as (node: BarNode) => {
    readonly backgroundColor: string;
  };
  // A box without a fill of its own reads as no colour, transparent, or one with no alpha.
  const clear = (node: BarNode): boolean =>
    /^(transparent|rgba\(.*,\s*0\))?$/.test(computed.call(scope, node).backgroundColor);
  const field = footer.ownerDocument.querySelector(places.field) as BarNode | null;
  let box = field?.parentElement ?? null;
  while (box !== null && box !== footer && clear(box)) {
    box = box.parentElement;
  }
  return box === footer ? null : box;
}

/**
 * Joins the tray of suggestions to WhatsApp's message box, which grows
 * upward to hold them, as it does for the quote of a message the user
 * replies to (#764): the tray takes the box's edges, fill and shadow, and
 * the box's top corners go square while the tray sits on it; the tray is
 * drawn over the box's own shadow there, so the two read as one box. While
 * the user replies, WhatsApp draws that quote right on top of the box; it
 * goes up by the tray's height, so the quote comes first, then the
 * suggestions, then the box. Measuring forces a layout, as every render
 * already does to put the bar in place.
 */
export function joinAssistantBar(
  scope: Scope,
  footer: BarNode,
  places: BarPlaces,
  store: Pick<BarStore, 'host' | 'parts' | 'raised' | 'squared'>,
  kit: BarKit,
): void {
  const { host, parts } = store;
  const box = kit.box(scope, footer, places);
  // Hidden, the bar's tray holds nothing either.
  const tray = parts.bar.dataset['tray'] === 'true';
  const layer = kit.layer(footer, places);
  // The user replies while WhatsApp squares the box's top under its quote; a quote it is
  // still taking away, as the user closed it, leaves the box rounded already.
  const replying = kit.squaredBy(scope, box, layer);
  parts.bar.dataset['joined'] = replying ? 'quote' : 'box';
  if (box !== null) {
    kit.fitTray(scope, footer, store, box);
  }
  // Square under the tray whether or not WhatsApp squares it too, so a quote on its way out
  // never shows the box's rounded top under the tray.
  kit.square(store, tray ? box : null);
  // By its exact height, which a scaled display makes fractional, less the pixel the tray
  // overlaps it by, so no hairline of wallpaper shows between the two.
  // A quote the user closed drops back behind the tray, where its way out goes unseen.
  kit.raise(store, layer, tray && replying ? host.getBoundingClientRect().height - 1 : 0);
}

/**
 * Whether the user replies: WhatsApp shows its quote of the message, in
 * `layer`, and itself squared the message box's top corners under it
 * (#764). The tray's own squaring is set aside for a moment to tell.
 */
export function assistantBoxSquared(
  scope: Scope,
  box: BarNode | null,
  layer: BarNode | undefined,
): boolean {
  if (box === null || layer === undefined) {
    return false;
  }
  const { style } = box;
  const kept = [style.borderStartStartRadius, style.borderStartEndRadius] as const;
  style.borderStartStartRadius = '';
  style.borderStartEndRadius = '';
  // WhatsApp squares both top corners together, so one tells, whichever way the text runs.
  const computed = scope['getComputedStyle'] as (node: BarNode) => {
    readonly borderTopLeftRadius: string;
  };
  const radius = computed.call(scope, box).borderTopLeftRadius;
  [style.borderStartStartRadius, style.borderStartEndRadius] = kept;
  return Number.parseFloat(radius) === 0;
}

/**
 * Gives the tray the message box's exact edges, fill and shadow, and draws
 * it just over the box, whose shadow it hides where they meet (#764).
 */
export function fitAssistantTray(
  scope: Scope,
  footer: BarNode,
  { host, parts }: Pick<BarStore, 'host' | 'parts'>,
  box: BarNode,
): void {
  const style = (node: BarNode) =>
    (
      scope['getComputedStyle'] as (node: BarNode) => {
        readonly backgroundColor: string;
        readonly boxShadow: string;
        readonly direction: string;
        readonly zIndex: string;
      }
    ).call(scope, node);
  const [inner, outer] = [box.getBoundingClientRect(), host.getBoundingClientRect()];
  const [left, right] = [inner.left - outer.left, outer.right - inner.right];
  const ltr = style(footer).direction !== 'rtl';
  parts.bar.style.marginInline = `${String(ltr ? left : right)}px ${String(ltr ? right : left)}px`;
  const { backgroundColor, boxShadow } = style(box);
  host.style.setProperty('--tray', backgroundColor);
  host.style.setProperty('--tray-shadow', boxShadow);
  // Over the box, to hide its shadow where they meet; level with it while the rewrite
  // button's menu is open in the box, so the menu, which comes later, shows over the tray (#770).
  const menu = footer.querySelector('[data-yapyap-menu="true"]') === null ? 1 : 0;
  host.style.zIndex = String((Number.parseInt(style(footer).zIndex, 10) || 0) + menu);
}

/**
 * Squares the top corners of the message box the tray sits on, and puts
 * back those of one it squared before that it no longer sits on (#764).
 * WhatsApp eases the box's corners over about half a second, which left
 * them rounded under the tray as it first showed, so the box goes without
 * transitions while the tray sits on it.
 */
export function squareAssistantBox(store: Pick<BarStore, 'squared'>, box: BarNode | null): void {
  if (store.squared !== undefined && store.squared !== box) {
    store.squared.style.borderStartStartRadius = '';
    store.squared.style.borderStartEndRadius = '';
    store.squared.style.transition = '';
  }
  if (box !== null) {
    box.style.transition = 'none';
    box.style.borderStartStartRadius = '0';
    box.style.borderStartEndRadius = '0';
  }
  store.squared = box ?? undefined;
}

/**
 * Moves WhatsApp's layer of the quote up `by` pixels, over the tray, and
 * puts back one it moved before that is no longer the quote's (#764).
 */
export function raiseAssistantQuote(
  store: Pick<BarStore, 'raised'>,
  layer: BarNode | undefined,
  by: number,
): void {
  if (store.raised !== undefined && store.raised !== layer) {
    store.raised.style.translate = '';
  }
  if (layer !== undefined) {
    layer.style.translate = by > 0 ? `0 ${String(-by)}px` : '';
  }
  store.raised = by > 0 ? layer : undefined;
}

/**
 * Makes `change` to the bar and keeps the chat where the user left it. The
 * bar takes its room from the message list, so the list gets shorter as the
 * bar grows and taller as it shrinks (#607). The list keeps its distance
 * from the end of the chat, so a chat read to its last message still shows
 * it, whichever way the bar changed. Browsers already pull a list scrolled
 * to its end back as it grows, so moving it by the bar's change in height
 * would move it twice (#616). The list is the nearest scrolling box around a
 * message, inside the open chat. Measuring forces a layout, so it measures
 * only around a change.
 */
export function holdAssistantBarRoom(
  scope: Scope,
  places: BarPlaces,
  bar: BarNode,
  change: () => void,
): void {
  const computed = scope['getComputedStyle'] as (node: BarNode) => { readonly overflowY: string };
  const inChat = (node: BarNode | null): node is BarNode =>
    node !== null && node.closest(places.conversation) !== null;
  const scrolls = (node: BarNode): boolean =>
    ['auto', 'scroll'].includes(computed.call(scope, node).overflowY);
  let list = bar.ownerDocument.querySelector(places.message) as BarNode | null;
  while (inChat(list) && !scrolls(list)) {
    list = list.parentElement;
  }
  if (!inChat(list)) {
    change();
    return;
  }
  const fromEnd = list.scrollHeight - list.scrollTop - list.clientHeight;
  change();
  list.scrollTop = list.scrollHeight - list.clientHeight - fromEnd;
}

/** WhatsApp's layer in the footer that holds the quote of the message the user replies to; none without one. */
export function assistantQuoteLayer(footer: BarNode, places: BarPlaces): BarNode | undefined {
  const quote = footer.ownerDocument.querySelector(places.quote);
  return quote === null
    ? undefined
    : Array.from(footer.children).find((child) => child.contains(quote));
}
