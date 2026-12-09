import {
  closeSync,
  fsyncSync,
  openSync,
  readFileSync,
  renameSync,
  rmSync,
  writeSync,
} from 'node:fs';
import type { Static, TSchema } from 'typebox';
import { Value } from 'typebox/value';

/**
 * Writes `text` to a temporary file, flushes it to disk, then renames it
 * over `path`, so a crash or power cut leaves the old file or the new one,
 * never half of one. Every file YapYap keeps is readable by its owner only,
 * and the temporary file is always a new one: a leftover is removed first
 * and `wx` refuses to follow a link planted in its place (#823).
 */
export function writeTextAtomically(path: string, text: string): void {
  const temporary = `${path}.tmp`;
  rmSync(temporary, { force: true });
  const fd = openSync(temporary, 'wx', OWNER_ONLY);
  try {
    writeSync(fd, text);
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  renameSync(temporary, path);
}

const OWNER_ONLY = 0o600;

/** A small file YapYap reads whole and replaces whole, such as `window-state.json`. */
export interface TextFile {
  /** May throw, for example when nothing was saved yet. */
  readonly read: () => string;
  readonly write: (text: string) => void;
}

/** The file at `path`, always replaced atomically. */
export function textFileAt(path: string): TextFile {
  return {
    read: () => readFileSync(path, 'utf8'),
    write: (text) => {
      writeTextAtomically(path, text);
    },
  };
}

/** The file's text, or undefined when it is missing or cannot be read. */
export function readIfPresent(file: TextFile): string | undefined {
  try {
    return file.read();
  } catch {
    return undefined;
  }
}

/**
 * The file's JSON when it matches `schema`, or undefined when the file is
 * missing, damaged or of another version, so a store starts empty instead.
 */
export function readChecked<Schema extends TSchema>(
  file: TextFile,
  schema: Schema,
): Static<Schema> | undefined {
  try {
    const value: unknown = JSON.parse(file.read());
    return Value.Check(schema, value) ? value : undefined;
  } catch {
    return undefined;
  }
}
