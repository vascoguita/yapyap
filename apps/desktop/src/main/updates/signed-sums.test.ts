import { createPublicKey, generateKeyPairSync, sign } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it, vi } from 'vitest';
import {
  fileSha256,
  listedFor,
  signedByRelease,
  signedUpdate,
  textFetcher,
  UPDATE_PUBLIC_KEYS,
} from './signed-sums.ts';

const { publicKey, privateKey } = generateKeyPairSync('ed25519');
const PUBLIC = publicKey.export({ type: 'spki', format: 'pem' });
const HASH = 'a'.repeat(64);
const OTHER = 'b'.repeat(64);
const SUMS = `${OTHER}  YapYap-0.2.0-linux-amd64.deb\n${HASH}  YapYap-0.3.0-linux-x86_64.AppImage\n`;
const signatureOf = (text: string) => sign(null, Buffer.from(text), privateKey).toString('base64');

describe('UPDATE_PUBLIC_KEYS', () => {
  it('holds at least the current key', () => {
    expect(UPDATE_PUBLIC_KEYS.length).toBeGreaterThan(0);
  });

  it.each(UPDATE_PUBLIC_KEYS)(
    'holds Ed25519 public keys, each on one line, as the release workflow reads them',
    (key) => {
      expect(createPublicKey(key).asymmetricKeyType).toBe('ed25519');
      expect(key).toMatch(
        /^-----BEGIN PUBLIC KEY-----\n[A-Za-z0-9+/=]+\n-----END PUBLIC KEY-----\n$/,
      );
    },
  );
});

describe('signedByRelease', () => {
  it('accepts only the release key’s signature of those very sums', () => {
    expect(signedByRelease(SUMS, `${signatureOf(SUMS)}\n`, [PUBLIC])).toBe(true);
    expect(signedByRelease(`${SUMS} `, signatureOf(SUMS), [PUBLIC])).toBe(false);
    const other = generateKeyPairSync('ed25519').publicKey.export({ type: 'spki', format: 'pem' });
    expect(signedByRelease(SUMS, signatureOf(SUMS), [other])).toBe(false);
    // While the key rotates, either key's signature passes.
    expect(signedByRelease(SUMS, signatureOf(SUMS), [other, PUBLIC])).toBe(true);
  });
});

describe('listedFor', () => {
  it('finds the hash among the version’s own files, in either sha256sum mode', () => {
    expect(listedFor(SUMS, HASH, '0.3.0')).toBe(true);
    expect(listedFor(`${HASH} *YapYap-0.3.0-win-setup.exe`, HASH, '0.3.0')).toBe(true);
  });

  it('refuses another release’s file and an unknown hash', () => {
    expect(listedFor(SUMS, OTHER, '0.3.0')).toBe(false);
    expect(listedFor(SUMS, 'c'.repeat(64), '0.3.0')).toBe(false);
    expect(listedFor(SUMS, HASH, '0.3')).toBe(false);
  });
});

describe('signedUpdate', () => {
  const deps = (answers: Record<string, string>, hash = HASH) => ({
    fetchText: vi.fn((url: string) =>
      url in answers ? Promise.resolve(answers[url] ?? '') : Promise.reject(new Error('404')),
    ),
    sha256: vi.fn(() => Promise.resolve(hash)),
    publicKeys: [PUBLIC],
  });
  const base = 'https://github.com/vascoguita/yapyap/releases/download/v0.3.0/SHA256SUMS';

  it('trusts a download its release’s signed checksums list', async () => {
    const d = deps({ [base]: SUMS, [`${base}.sig`]: signatureOf(SUMS) });
    await expect(signedUpdate(d, '0.3.0', '/cache/update')).resolves.toBe(true);
    expect(d.fetchText).toHaveBeenCalledWith(base, 65_536);
    expect(d.sha256).toHaveBeenCalledExactlyOnceWith('/cache/update');
  });

  it('refuses a download the checksums do not list, unsigned checksums, or no answer', async () => {
    const signed = { [base]: SUMS, [`${base}.sig`]: signatureOf(SUMS) };
    await expect(signedUpdate(deps(signed, OTHER), '0.3.0', '/f')).resolves.toBe(false);
    await expect(
      signedUpdate(deps({ ...signed, [`${base}.sig`]: signatureOf('x') }), '0.3.0', '/f'),
    ).resolves.toBe(false);
    await expect(signedUpdate(deps({ [base]: SUMS }), '0.3.0', '/f')).resolves.toBe(false);
  });

  it.each(['10.20.30', '1.0.0-beta.12'])('asks the release of version %s', async (version) => {
    const d = deps({});
    await expect(signedUpdate(d, version, '/f')).resolves.toBe(false);
    expect(d.fetchText).toHaveBeenCalledWith(
      `https://github.com/vascoguita/yapyap/releases/download/v${version}/SHA256SUMS`,
      65_536,
    );
  });

  it.each(['x1.0.0', '1.0.0x', '1.0', '1.0.0-', '1.0.0-beta/1'])(
    'asks nothing for %s, which is not a version',
    async (version) => {
      const d = deps({});
      await expect(signedUpdate(d, version, '/f')).resolves.toBe(false);
      expect(d.fetchText).not.toHaveBeenCalled();
    },
  );

  it('asks nothing for a version that is not one', async () => {
    const d = deps({});
    await expect(signedUpdate(d, '0.3.0/../../evil', '/f')).resolves.toBe(false);
    expect(d.fetchText).not.toHaveBeenCalled();
  });
});

describe('textFetcher', () => {
  it('reads an answer up to its limit, and refuses a longer or failed one', async () => {
    const fetch = vi
      .fn<(url: string) => Promise<Response>>()
      .mockResolvedValueOnce(new Response('sums'))
      .mockResolvedValueOnce(new Response('x'.repeat(5)))
      .mockResolvedValueOnce(new Response('gone', { status: 404 }));
    const read = textFetcher(fetch);
    await expect(read('https://example.org/a', 4)).resolves.toBe('sums');
    await expect(read('https://example.org/b', 4)).rejects.toThrow('too long');
    await expect(read('https://example.org/c', 4)).rejects.toThrow('404');
  });
});

describe('fileSha256', () => {
  const dir = mkdtempSync(join(tmpdir(), 'yapyap-sums-'));
  afterAll(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it('hashes a file as sha256sum does', async () => {
    const file = join(dir, 'update');
    writeFileSync(file, 'abc');
    await expect(fileSha256(file)).resolves.toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    );
  });
});
