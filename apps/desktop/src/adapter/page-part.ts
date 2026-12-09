import { runInAdapterWorld, type AdapterPage } from './world.ts';

/** Where a render left its part: just put on the page, kept there, or taken off. */
export type Placement = 'away' | 'kept' | 'placed';

/** Any function the adapter world gets as source text; it uses only its arguments. */
type SourceFunction = (...args: never[]) => unknown;

/**
 * A part YapYap draws in WhatsApp's page (#650): the assistant's bar, its
 * rewrite button or the chat list's divider. Its code, some 50 KB with its
 * helpers, goes into the adapter world once (#833); each render after that
 * sends only the content.
 */
export interface PagePart<C> {
  /** Puts the part's code in the world, then renders `content`. */
  readonly install: (content: C) => string;
  /** Renders `content` with the code already there, or answers {@link NOT_INSTALLED}. */
  readonly render: (content: C) => string;
}

/** What a render answers in a world without the part, as after WhatsApp's page loaded again. */
export const NOT_INSTALLED = 'yapyap:not-installed';

const PARTS = 'yapyapParts';

/**
 * A part rendered by `render(document, globalThis, content, places, kit)`.
 * `places` goes as JSON, and each helper in `kit` as its source text.
 */
export function pagePart<C>(
  name: string,
  render: SourceFunction,
  places: unknown,
  kit: Readonly<Record<string, SourceFunction>>,
): PagePart<C> {
  const helpers = Object.entries(kit)
    .map(([key, helper]) => key + ': ' + helper.toString())
    .join(', ');
  const define =
    `(globalThis.${PARTS} ??= {})[${JSON.stringify(name)}] = ((render, places, kit) => (content) => ` +
    `render(document, globalThis, content, places, kit))(${render.toString()}, ${JSON.stringify(places)}, { ${helpers} });`;
  const call = (content: C): string =>
    `(() => { const part = globalThis.${PARTS}?.[${JSON.stringify(name)}]; ` +
    `return part === undefined ? ${JSON.stringify(NOT_INSTALLED)} : part(${JSON.stringify(content)}); })()`;
  return {
    install: (content) => define + ' ' + call(content),
    render: call,
  };
}

/** Renders `part` in `page`, installing it first when the world does not have it yet. */
export async function renderPart<C>(
  page: AdapterPage,
  part: PagePart<C>,
  content: C,
): Promise<unknown> {
  const answer = await runInAdapterWorld(page, part.render(content));
  return answer === NOT_INSTALLED ? runInAdapterWorld(page, part.install(content)) : answer;
}
