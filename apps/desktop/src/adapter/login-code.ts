import { LANDMARKS } from './page-state.ts';

interface CodePixels {
  readonly data: ArrayLike<number>;
}

interface CodeCanvas {
  readonly width: number;
  readonly height: number;
  getContext(kind: '2d'): {
    getImageData(x: number, y: number, width: number, height: number): CodePixels;
  } | null;
}

interface CodeDocument {
  querySelector(selectors: string): unknown;
}

/** A QR code's smallest and largest sizes, in modules a side. */
const MIN_MODULES = 21;
const MAX_MODULES = 177;

/**
 * The login QR code WhatsApp draws on the canvas inside `selector`, as rows
 * of `1` (dark) and `0` (light) modules, or null while there is none (ADR
 * 0021). Runs inside the page as source text, so it stays self-contained.
 * The first column and row holding a dark pixel are the code's left and top
 * edges, which its top-left finder pattern, 7 modules wide, starts; that
 * pattern gives the module size, and the top-right one where the code ends.
 * Each module is read at its middle. It returns no pixels and no text, and
 * the logged-out page holds no chats.
 */
export function readLoginCode(doc: CodeDocument, selector: string): string[] | null {
  const canvas = doc.querySelector(`${selector} canvas`) as CodeCanvas | null;
  const context = canvas?.getContext('2d') ?? null;
  if (canvas === null || context === null) {
    return null;
  }
  const { width, height } = canvas;
  const { data } = context.getImageData(0, 0, width, height);
  const dark = (x: number, y: number): boolean => {
    const at = (y * width + x) * 4;
    // Transparent pixels read as light, whatever their color.
    return (
      Number(data[at + 3]) > 127 &&
      Number(data[at]) + Number(data[at + 1]) + Number(data[at + 2]) < 384
    );
  };
  /** The first position from `from`, moving by `step`, where `going` stops holding. */
  const scan = (from: number, step: number, going: (at: number) => boolean): number => {
    let at = from;
    while (going(at)) {
      at += step;
    }
    return at;
  };
  const any = (length: number, holds: (at: number) => boolean): boolean =>
    Array.from({ length }, (_unused, at) => at).some(holds);
  // The edges are found apart, as a canvas can leave more margin on one side.
  const left = scan(0, 1, (x) => x < width && !any(height, (y) => dark(x, y)));
  const top = scan(0, 1, (y) => y < height && !any(width, (x) => dark(x, y)));
  const end = scan(width, -1, (x) => x > left && !dark(x - 1, top));
  const size = (scan(left, 1, (x) => dark(x, top)) - left) / 7;
  const count = Math.round((end - left) / size);
  const middle = (from: number, index: number): number => Math.floor(from + (index + 0.5) * size);
  const row = (y: number): string =>
    Array.from({ length: count }, (_cell, x) =>
      dark(middle(left, x), middle(top, y)) ? '1' : '0',
    ).join('');
  // A blank canvas has no finder, which makes the count NaN.
  return count >= 21 && count <= 177 ? Array.from({ length: count }, (_row, y) => row(y)) : null;
}

/** The finder patterns' top-left corners, in a code of `size` modules a side. */
const finderCorners = (size: number): readonly (readonly [number, number])[] => [
  [0, 0],
  [size - 7, 0],
  [0, size - 7],
];

/**
 * Whether the three corners hold finder patterns: 7 by 7 modules, dark but
 * for a light ring one module in. A code read out of line fails this, and
 * would not scan.
 */
function hasFinders(rows: readonly string[]): boolean {
  const size = rows.length;
  const modules = rows.join('');
  return finderCorners(size).every(([left, top]) =>
    Array.from({ length: 49 }, (_cell, at) => [at % 7, Math.floor(at / 7)] as const).every(
      ([dx, dy]) =>
        (modules.charAt((top + dy) * size + left + dx) === '1') ===
        (Math.max(Math.abs(dx - 3), Math.abs(dy - 3)) !== 2),
    ),
  );
}

/**
 * Accepts only a QR code's shape: a square of 21 to 177 modules a side, in
 * steps of 4, with its three finder patterns where they belong.
 */
export function parseLoginCode(value: unknown): readonly string[] | undefined {
  if (!Array.isArray(value)) {
    return undefined;
  }
  const size = value.length;
  const square = value.every(
    (row: unknown) => typeof row === 'string' && row.length === size && /^[01]+$/.test(row),
  );
  const shaped = size >= MIN_MODULES && size <= MAX_MODULES && (size - MIN_MODULES) % 4 === 0;
  return square && shaped && hasFinders(value as string[]) ? (value as string[]) : undefined;
}

/** The probe as code for `executeJavaScriptInIsolatedWorld`. */
export const LOGIN_CODE = `(${readLoginCode.toString()})(document, ${JSON.stringify(LANDMARKS.loginCode)})`;
