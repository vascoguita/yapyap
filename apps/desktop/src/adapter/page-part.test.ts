import { runInNewContext } from 'node:vm';
import { describe, expect, it, vi } from 'vitest';
import { NOT_INSTALLED, pagePart, renderPart } from './page-part.ts';

function drawTwice(
  _doc: unknown,
  scope: Record<string, unknown>,
  content: number,
  places: { by: number },
  kit: { add: (a: number, b: number) => number },
): number {
  scope['drawn'] = kit.add(content, places.by);
  return kit.add(content, places.by);
}

const add = (a: number, b: number): number => a + b;
const PART = pagePart<number>('sum', drawTwice, { by: 2 }, { add });

describe('pagePart', () => {
  it('installs once, then renders with content alone (#833)', () => {
    const world: Record<string, unknown> = { document: {} };
    expect(runInNewContext(PART.render(1), world)).toBe(NOT_INSTALLED);
    expect(runInNewContext(PART.install(1), world)).toBe(3);
    expect(PART.render(5)).not.toContain('drawTwice');
    expect(runInNewContext(PART.render(5), world)).toBe(7);
    expect(world['drawn']).toBe(7);
  });
});

describe('renderPart', () => {
  it('sends the content alone to a page that has the part', async () => {
    const page = { executeJavaScriptInIsolatedWorld: vi.fn(() => Promise.resolve('kept')) };
    await expect(renderPart(page, PART, 1)).resolves.toBe('kept');
    expect(page.executeJavaScriptInIsolatedWorld).toHaveBeenCalledExactlyOnceWith(1000, [
      { code: PART.render(1) },
    ]);
  });

  it('installs the part in a page that loaded again', async () => {
    const page = {
      executeJavaScriptInIsolatedWorld: vi
        .fn<() => Promise<unknown>>()
        .mockResolvedValueOnce(NOT_INSTALLED)
        .mockResolvedValueOnce('placed'),
    };
    await expect(renderPart(page, PART, 1)).resolves.toBe('placed');
    expect(page.executeJavaScriptInIsolatedWorld).toHaveBeenLastCalledWith(1000, [
      { code: PART.install(1) },
    ]);
  });
});
