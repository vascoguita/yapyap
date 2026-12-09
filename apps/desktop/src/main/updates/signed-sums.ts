import { createHash, verify } from 'node:crypto';
import { createReadStream } from 'node:fs';

/**
 * The public halves of the Ed25519 keys that may sign a release's
 * SHA256SUMS (#822, ADR 0003). The private half lives only in the
 * `signing` environment, apart from whoever can write release files: the
 * checksums there come from the same release as the update, so on their
 * own they prove nothing. Two only while the key rotates (CONTRIBUTING).
 */
export const UPDATE_PUBLIC_KEYS: readonly string[] = [
  `-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEARcSs/p3899mhxX4pw2zYtjUrBXvZQ948J82lsiTav6k=
-----END PUBLIC KEY-----
`,
];

/** Where each release keeps its files. */
const RELEASE_FILES = 'https://github.com/vascoguita/yapyap/releases/download';

/** A version as release tags name one, and nothing that could change the URL. */
const VERSION = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.]+)?$/;

/** SHA256SUMS lists some 40 files; a larger answer is not one. */
const MAX_SUMS = 64 * 1024;

export interface SignedSumsDependencies {
  /** The text at `url`, at most `limit` bytes; rejects on any failure. */
  readonly fetchText: (url: string, limit: number) => Promise<string>;
  /** The SHA-256 of the file at `path`, in hex. */
  readonly sha256: (path: string) => Promise<string>;
  readonly publicKeys: readonly string[];
}

/** Whether `signature`, in base64, is a release key's signature of `sums`. */
export function signedByRelease(
  sums: string,
  signature: string,
  publicKeys: readonly string[],
): boolean {
  // Base64 decoding skips the newline a signature file ends with. The keys
  // are YapYap's own, checked by its tests, so only a broken build throws.
  const bytes = Buffer.from(signature, 'base64');
  return publicKeys.some((key) => verify(null, Buffer.from(sums), key, bytes));
}

/**
 * Whether `sums` lists `hash` for one of `version`'s own files. The name
 * must hold the version, so an older release's signed file cannot pass as
 * a newer one.
 */
export function listedFor(sums: string, hash: string, version: string): boolean {
  // A hash is hex, so only the file name can hold the version.
  return sums
    .split('\n')
    .some(
      (line) =>
        (line.startsWith(`${hash}  `) || line.startsWith(`${hash} *`)) &&
        line.includes(`-${version}-`),
    );
}

/**
 * Whether the update electron-updater downloaded to `file` is `version`'s,
 * as the release's signed SHA256SUMS lists it. electron-updater checks the
 * download only against `latest*.yml`, which anyone who can write release
 * files could change along with it (#822). Any failure means no.
 */
export async function signedUpdate(
  deps: SignedSumsDependencies,
  version: string,
  file: string,
): Promise<boolean> {
  if (!VERSION.test(version)) {
    return false;
  }
  const base = `${RELEASE_FILES}/v${version}/SHA256SUMS`;
  try {
    const [sums, signature, hash] = await Promise.all([
      deps.fetchText(base, MAX_SUMS),
      deps.fetchText(`${base}.sig`, 1024),
      deps.sha256(file),
    ]);
    return signedByRelease(sums, signature, deps.publicKeys) && listedFor(sums, hash, version);
  } catch {
    return false;
  }
}

/** Fetches text, refusing a failed answer or one longer than its limit. */
export function textFetcher(
  fetch: (url: string) => Promise<Response>,
): SignedSumsDependencies['fetchText'] {
  return async (url, limit) => {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`GitHub answered ${String(response.status)}.`);
    }
    const text = await response.text();
    if (text.length > limit) {
      throw new Error('The answer is too long.');
    }
    return text;
  };
}

/** The SHA-256 of a file, read as a stream: an installer is too large to hold at once. */
export async function fileSha256(path: string): Promise<string> {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(path)) {
    hash.update(chunk as Buffer);
  }
  return hash.digest('hex');
}
