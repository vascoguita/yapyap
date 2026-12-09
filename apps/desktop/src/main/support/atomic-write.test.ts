import {
  lstatSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Type } from 'typebox';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readChecked, readIfPresent, textFileAt } from './atomic-write.ts';

let dir: string;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'yapyap-atomic-'));
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

describe('textFileAt', () => {
  it('throws on a read before anything is saved', () => {
    const file = textFileAt(join(dir, 'state.json'));
    expect(() => file.read()).toThrow();
  });

  it('replaces the whole file, leaving no temporary file', () => {
    const file = textFileAt(join(dir, 'state.json'));
    file.write('{"a":1}');
    file.write('{}');
    expect(file.read()).toBe('{}');
    expect(readdirSync(dir)).toEqual(['state.json']);
  });

  it.skipIf(process.platform === 'win32')('keeps every file readable by its owner only', () => {
    textFileAt(join(dir, 'private.json')).write('{}');
    expect(statSync(join(dir, 'private.json')).mode & 0o777).toBe(0o600);
  });

  it.skipIf(process.platform === 'win32')(
    'never writes through a link planted where the temporary file goes',
    () => {
      const target = join(dir, 'elsewhere');
      writeFileSync(target, 'untouched');
      symlinkSync(target, join(dir, 'state.json.tmp'));
      textFileAt(join(dir, 'state.json')).write('{}');
      expect(readFileSync(target, 'utf8')).toBe('untouched');
      expect(readFileSync(join(dir, 'state.json'), 'utf8')).toBe('{}');
      expect(lstatSync(join(dir, 'state.json')).isSymbolicLink()).toBe(false);
    },
  );
});

describe('readIfPresent', () => {
  it('reads a saved file, and nothing from one that is missing', () => {
    const file = textFileAt(join(dir, 'state.json'));
    expect(readIfPresent(file)).toBeUndefined();
    file.write('{}');
    expect(readIfPresent(file)).toBe('{}');
  });
});

describe('readChecked', () => {
  const schema = Type.Object({ version: Type.Literal(1) });

  it('reads JSON that matches the schema', () => {
    const file = textFileAt(join(dir, 'state.json'));
    file.write('{"version":1}');
    expect(readChecked(file, schema)).toEqual({ version: 1 });
  });

  it('reads nothing from a missing, damaged or other-version file', () => {
    const file = textFileAt(join(dir, 'state.json'));
    expect(readChecked(file, schema)).toBeUndefined();
    file.write('{"version":');
    expect(readChecked(file, schema)).toBeUndefined();
    file.write('{"version":2}');
    expect(readChecked(file, schema)).toBeUndefined();
  });
});
