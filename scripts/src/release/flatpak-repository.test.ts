import { describe, expect, it } from 'vitest';
import {
  flatpakBranches,
  flatpakBundles,
  flatpakPlan,
  flatpakRedirects,
  flatpakRefFile,
  flatpakRepoFile,
} from './flatpak-repository.ts';
import type { RepositoryRelease } from './repository.ts';

const X86 = 'a'.repeat(64);
const ARM = 'b'.repeat(64);

const objects = (x86 = X86, arm = ARM) => [
  `yapyap-x86_64-flatpak-${x86}.filez`,
  `yapyap-aarch64-flatpak-${arm}.filez`,
];

const release = (tag: string, extra: Partial<RepositoryRelease> = {}): RepositoryRelease => ({
  tag,
  prerelease: tag.includes('-'),
  draft: false,
  assets: ['yapyap-x86_64.flatpak', 'yapyap-aarch64.flatpak', ...objects(), 'SHA256SUMS'],
  ...extra,
});

const download = 'https://github.com/vascoguita/yapyap/releases/download';

describe('flatpakBranches', () => {
  it('puts the newest release on stable and the newest beta or release on beta', () => {
    const branches = flatpakBranches([
      release('v0.2.0-beta.1'),
      release('v0.1.0'),
      release('v0.0.9'),
    ]);
    expect(branches.stable?.tag).toBe('v0.1.0');
    expect(branches.beta?.tag).toBe('v0.2.0-beta.1');
  });

  it('gives beta the release once it is the newest', () => {
    const branches = flatpakBranches([release('v0.1.0'), release('v0.1.0-beta.1')]);
    expect(branches.stable?.tag).toBe('v0.1.0');
    expect(branches.beta?.tag).toBe('v0.1.0');
  });

  it('leaves a branch empty while no release has a Flatpak', () => {
    expect(flatpakBranches([release('v0.1.0-beta.1')]).stable).toBeUndefined();
    expect(flatpakBranches([])).toEqual({ stable: undefined, beta: undefined });
  });

  it('skips drafts, odd tags, and releases missing a bundle or the large objects of an architecture', () => {
    const branches = flatpakBranches([
      release('v0.5.0', { draft: true }),
      release('../v0.4.0'),
      release('v0.3.0', { assets: ['yapyap-x86_64.flatpak', ...objects()] }),
      release('v0.2.0', {
        assets: ['yapyap-x86_64.flatpak', 'yapyap-aarch64.flatpak', objects()[0] ?? ''],
      }),
      release('v0.1.5', {
        assets: [
          'yapyap-x86_64.flatpak',
          'yapyap-aarch64.flatpak',
          `yapyap-aarch64-flatpak-${'c'.repeat(63)}.filez`,
        ],
      }),
      release('v0.1.0'),
    ]);
    expect(branches.stable?.tag).toBe('v0.1.0');
    expect(branches.beta?.tag).toBe('v0.1.0');
  });
});

describe('flatpakBundles', () => {
  it('downloads each branch release’s bundles once', () => {
    const shared = release('v0.1.0');
    expect(flatpakBundles({ stable: shared, beta: shared })).toEqual([
      { tag: 'v0.1.0', file: 'yapyap-x86_64.flatpak' },
      { tag: 'v0.1.0', file: 'yapyap-aarch64.flatpak' },
    ]);
    expect(flatpakBundles({ stable: undefined, beta: release('v0.2.0-beta.1') })).toEqual([
      { tag: 'v0.2.0-beta.1', file: 'yapyap-x86_64.flatpak' },
      { tag: 'v0.2.0-beta.1', file: 'yapyap-aarch64.flatpak' },
    ]);
  });
});

describe('flatpakPlan', () => {
  it('names the release of each branch that has one', () => {
    expect(flatpakPlan({ stable: release('v0.1.0'), beta: release('v0.2.0-beta.1') })).toEqual([
      'stable v0.1.0',
      'beta v0.2.0-beta.1',
    ]);
    expect(flatpakPlan({ stable: undefined, beta: release('v0.2.0-beta.1') })).toEqual([
      'beta v0.2.0-beta.1',
    ]);
  });
});

describe('flatpakRedirects', () => {
  it('sends each large object to its copy on GitHub, once', () => {
    const stable = release('v0.1.0');
    const beta = release('v0.2.0-beta.1', {
      assets: ['yapyap-x86_64.flatpak', ...objects(X86, 'd'.repeat(64))],
    });
    expect(flatpakRedirects({ stable, beta })).toEqual([
      `/flatpak/objects/aa/${'a'.repeat(62)}.filez ${download}/v0.2.0-beta.1/yapyap-x86_64-flatpak-${X86}.filez 302`,
      `/flatpak/objects/bb/${'b'.repeat(62)}.filez ${download}/v0.1.0/yapyap-aarch64-flatpak-${ARM}.filez 302`,
      `/flatpak/objects/dd/${'d'.repeat(62)}.filez ${download}/v0.2.0-beta.1/yapyap-aarch64-flatpak-${'d'.repeat(64)}.filez 302`,
    ]);
    expect(flatpakRedirects({ stable: undefined, beta: undefined })).toEqual([]);
  });
});

describe('Flatpak files', () => {
  it('adds the remote with stable as its default branch', () => {
    const file = flatpakRepoFile();
    expect(file).toMatch(/^\[Flatpak Repo\]\n/);
    expect(file).toContain('\nUrl=https://packages.guita.org/flatpak/\n');
    expect(file).toContain('\nDefaultBranch=stable\n');
    expect(file).not.toContain('GPGKey');
  });

  it('installs each channel’s branch from the remote, with the runtime from Flathub', () => {
    for (const channel of ['stable', 'beta'] as const) {
      const file = flatpakRefFile(channel);
      expect(file).toMatch(/^\[Flatpak Ref\]\n/);
      expect(file).toContain('\nName=org.guita.YapYap\n');
      expect(file).toContain(`\nBranch=${channel}\n`);
      expect(file).toContain('\nUrl=https://packages.guita.org/flatpak/\n');
      expect(file).toContain('\nSuggestRemoteName=yapyap\n');
      expect(file).toContain('\nRuntimeRepo=https://dl.flathub.org/repo/flathub.flatpakrepo\n');
    }
  });
});
