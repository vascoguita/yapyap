import type { paintWhatsAppTheme, Scope, shadowPart, strokeIcon } from './page-kit.ts';

/** YapYap's own words on the bar, in the user's language. */
interface BarLabels {
  readonly label: string;
  readonly suggestions: string;
  readonly use: string;
  readonly collapse: string;
  readonly expand: string;
  /** The folded suggestions' own label. */
  readonly folded: string;
  /** Said to screen readers while suggestions are being written. */
  readonly writing: string;
  readonly close: string;
  /** What the summary's box says while it is written (#705). */
  readonly summarizing: string;
  readonly closeSummary: string;
}

/** The summary of the unread messages, with its words in the user's language (#705). */
export interface SummaryContent {
  readonly stage: 'working' | 'shown' | 'failed';
  /** The box's heading, which names it. */
  readonly title: string;
  /** What screen readers hear once it shows. */
  readonly ready: string;
  /** Its points, what needs the user first. */
  readonly points: readonly string[];
  /** That it covers only the newest messages, as the history limit allows; empty when it covers all. */
  readonly covers: string;
  /** Why no summary came; empty unless it failed. */
  readonly problem: string;
  /** Try Again's label, or empty when asking again will not help. */
  readonly retry: string;
}

/** Everything the bar shows, as plain JSON: YapYap's labels and the assistant's text. */
export interface BarContent {
  readonly visible: boolean;
  readonly labels: BarLabels;
  readonly suggestions: readonly string[];
  /** The chat the bar follows, by its header's fingerprint; null while none is open. */
  readonly chat: string | null;
  /** The user folded the suggestions away (#729). */
  readonly collapsed: boolean;
  /** Suggestions are being written (#703). */
  readonly writing: boolean;
  /** What a rewrite did, or what keeps the assistant from answering, with its one button. */
  readonly notice: {
    readonly text: string;
    readonly button: { readonly id: string; readonly label: string } | null;
  } | null;
  /** The summary of the unread messages, being written, shown or failed; null for none (#705). */
  readonly summary: SummaryContent | null;
  /** YapYap's one-time tip about a feature that is off, with its own words; null for none (#706). */
  readonly hint: HintContent | null;
}

/** A tip, its button, and the two ways to dismiss it, in the user's words (#706). */
export interface HintContent {
  /** The row's name for screen readers, which tells it from the assistant's own rows. */
  readonly label: string;
  readonly text: string;
  readonly action: string;
  /** The cross's name: hides it until YapYap next starts. */
  readonly later: string;
  readonly never: string;
  /** Waits until the user first types in the message box, where it applies. */
  readonly whenTyping: boolean;
}

/** Where the bar goes and what it keeps, fixed for every render. */
export interface BarPlaces {
  /** The open chat's message box row, which the bar sits right above, and the box itself. */
  readonly footer: string;
  readonly field: string;
  /** The message the user replies to, which WhatsApp quotes over the space above the message box. */
  readonly quote: string;
  /** The open chat and a message in it, to find the list the bar takes room from. */
  readonly conversation: string;
  /** The open chat's header, which the summary's box hangs below (#705). */
  readonly header: string;
  readonly message: string;
  /** The open chat's name in its header, fingerprinted as the look at the page does. */
  readonly chatName: string;
  /** The adapter world's global that holds the bar between renders. */
  readonly store: string;
  /** The adapter world's global the WhatsApp preload exposes for the bar's actions. */
  readonly bridge: string;
  readonly style: string;
  readonly icons: {
    readonly sparkle: string;
    readonly close: string;
    readonly fold: string;
    readonly unfold: string;
    readonly bulb: string;
  };
}

/** The few DOM features the bar uses; the main process compiles this without DOM types. */
export interface BarNode {
  textContent: string | null;
  hidden: boolean;
  scrollTop: number;
  readonly getRootNode: () => unknown;
  readonly scrollHeight: number;
  readonly clientHeight: number;
  readonly offsetHeight: number;
  readonly parentElement: BarNode | null;
  readonly ownerDocument: BarDocument;
  readonly previousElementSibling: unknown;
  readonly style: {
    order: string;
    position: string;
    zIndex: string;
    display: string;
    insetBlockStart: string;
    maxBlockSize: string;
    marginInline: string;
    translate: string;
    borderStartStartRadius: string;
    borderStartEndRadius: string;
    transition: string;
    setProperty(name: string, value: string): void;
  };
  readonly dataset: Record<string, string | undefined>;
  setAttribute(name: string, value: string): void;
  append(...nodes: BarNode[]): void;
  prepend(...nodes: BarNode[]): void;
  replaceChildren(...nodes: BarNode[]): void;
  focus(): void;
  scrollIntoView(options: { readonly block: 'start' }): void;
  addEventListener(type: string, listener: (event: BarEvent) => void): void;
  closest(selectors: string): BarNode | null;
  querySelector(selectors: string): unknown;
  readonly children: ArrayLike<BarNode>;
  contains(node: unknown): boolean;
  getBoundingClientRect(): {
    readonly top: number;
    readonly bottom: number;
    readonly left: number;
    readonly right: number;
    readonly width: number;
    readonly height: number;
  };
  before(node: BarNode): void;
  remove(): void;
  attachShadow(init: { readonly mode: 'closed' }): BarNode;
}

interface BarEvent {
  readonly isTrusted: boolean;
  readonly target: unknown;
  readonly key?: string;
  stopPropagation(): void;
}

export interface BarDocument {
  querySelector(selectors: string): unknown;
  querySelectorAll(selectors: string): ArrayLike<BarNode>;
  createElement(tag: string): BarNode;
  createElementNS(namespace: string, tag: string): BarNode;
  addEventListener(type: string, listener: () => void, capture: boolean): void;
}

/** Which of the bar's rows hide, and whether the whole bar does, with nothing in it. */
export interface BarHidden {
  readonly chips: boolean;
  readonly folded: boolean;
  readonly card: boolean;
  /** YapYap's tip, until it has something to say where it applies (#706). */
  readonly tip: boolean;
  /** The tray, which shows only with something in it: the summary's box alone has its own place (#764). */
  readonly tray: boolean;
  readonly bar: boolean;
}

/** The summary's box, at the top of the chat (#705). */
export interface SummaryParts {
  readonly card: BarNode;
  readonly cardTitle: BarNode;
  readonly cardClose: BarNode;
  /** Tells screen readers once the summary shows. */
  readonly ready: BarNode;
  /** The sections, which scroll inside the box, or what it says while it is written or why none came. */
  readonly cardBody: BarNode;
  readonly covers: BarNode;
  readonly retry: BarNode;
}

/** YapYap's tip, first in the bar (#706). */
export interface TipParts {
  readonly tip: BarNode;
  readonly tipText: BarNode;
  readonly tipAction: BarNode;
  readonly tipNever: BarNode;
  readonly tipLater: BarNode;
}

/** The parts of the bar that change with its content. */
export interface BarParts extends SummaryParts, TipParts {
  readonly bar: BarNode;
  readonly notice: BarNode;
  readonly text: BarNode;
  readonly action: BarNode;
  readonly close: BarNode;
  readonly chips: BarNode;
  readonly list: BarNode;
  /** Tells screen readers that suggestions are being written. */
  readonly status: BarNode;
  readonly collapse: BarNode;
  /** The suggestions' heading, beside the sparkle. */
  readonly heading: BarNode;
  /** The row the suggestions fold into, with the button that shows them again. */
  readonly folded: BarNode;
  readonly expand: BarNode;
  readonly foldLabel: BarNode;
}

/** The bar between renders: its host in WhatsApp's page, and what it last showed. */
export interface BarStore {
  readonly host: BarNode;
  readonly parts: BarParts;
  key: string | null;
  /** WhatsApp's layer of the quote of the message the user replies to, while the tray moved it up (#764). */
  raised: BarNode | undefined;
  /** WhatsApp's message box, while the tray squared its top corners (#764). */
  squared: BarNode | undefined;
  /** Shows the suggestions only while the message box is empty, and the bar only with something in it. */
  readonly sync: () => void;
  /** Follows the page before every frame for a second, to join the message box as WhatsApp builds it (#764). */
  readonly follow: () => void;
}

/** What a render changes: the content, and whether the bar goes back above the message box. */
export interface BarRefresh {
  readonly store: BarStore;
  readonly shown: BarContent;
  readonly placed: boolean;
  readonly place: () => void;
}

/** The bar's helpers, passed in because each runs as its own source text. */
export interface BarKit {
  readonly align: (scope: Scope, host: BarNode, footer: BarNode) => void;
  readonly join: (
    scope: Scope,
    footer: BarNode,
    places: BarPlaces,
    store: Pick<BarStore, 'host' | 'parts' | 'raised' | 'squared'>,
    kit: BarKit,
  ) => void;
  readonly fitTray: (
    scope: Scope,
    footer: BarNode,
    store: Pick<BarStore, 'host' | 'parts'>,
    box: BarNode,
  ) => void;
  readonly square: (store: Pick<BarStore, 'squared'>, box: BarNode | null) => void;
  readonly squaredBy: (scope: Scope, box: BarNode | null, layer: BarNode | undefined) => boolean;
  readonly layer: (footer: BarNode, places: BarPlaces) => BarNode | undefined;
  readonly watchPage: (doc: BarDocument, scope: Scope, sync: () => void) => () => void;
  readonly box: (scope: Scope, footer: BarNode, places: BarPlaces) => BarNode | null;
  readonly raise: (store: Pick<BarStore, 'raised'>, layer: BarNode | undefined, by: number) => void;
  readonly paint: typeof paintWhatsAppTheme;
  readonly room: (scope: Scope, places: BarPlaces, bar: BarNode, change: () => void) => void;
  readonly build: (doc: BarDocument, scope: Scope, places: BarPlaces, kit: BarKit) => BarStore;
  readonly rows: (
    doc: BarDocument,
    bar: BarNode,
    places: BarPlaces,
    kit: BarKit,
  ) => Omit<BarParts, keyof SummaryParts | keyof TipParts>;
  readonly card: (doc: BarDocument, bar: BarNode, places: BarPlaces, kit: BarKit) => SummaryParts;
  readonly tipRow: (doc: BarDocument, bar: BarNode, places: BarPlaces, kit: BarKit) => TipParts;
  readonly tip: (parts: TipParts, hint: HintContent | null) => void;
  readonly summary: (doc: BarDocument, parts: BarParts, content: BarContent, kit: BarKit) => void;
  readonly sections: (doc: BarDocument, parts: BarParts, summary: SummaryContent) => void;
  readonly fit: (doc: BarDocument, places: BarPlaces, parts: BarParts, kit: BarKit) => void;
  readonly turn: (width: number, height: number) => string;
  readonly act: (
    doc: BarDocument,
    scope: Scope,
    places: BarPlaces,
    control: BarNode,
    kit: BarKit,
  ) => void;
  readonly close: (doc: BarDocument, scope: Scope, places: BarPlaces) => void;
  readonly node: typeof shadowPart;
  readonly show: (
    doc: BarDocument,
    scope: Scope,
    places: BarPlaces,
    store: Pick<BarStore, 'host' | 'parts'>,
    kit: BarKit,
  ) => void;
  readonly wire: (shadow: BarNode, scope: Scope, places: BarPlaces, kit: BarKit) => void;
  readonly update: (doc: BarDocument, parts: BarParts, content: BarContent) => void;
  readonly notice: (parts: BarParts, notice: BarContent['notice']) => void;
  readonly here: (
    doc: BarDocument,
    content: BarContent,
    places: BarPlaces,
    hash: (text: string) => string,
  ) => BarContent;
  readonly fingerprint: (text: string) => string;
  readonly hidden: (parts: BarParts) => BarHidden;
  readonly mark: (parts: BarParts, content: BarContent) => void;
  readonly refresh: (
    doc: BarDocument,
    scope: Scope,
    places: BarPlaces,
    change: BarRefresh,
    kit: BarKit,
  ) => void;
  readonly icon: typeof strokeIcon;
}

/** Where a render left the bar. */
