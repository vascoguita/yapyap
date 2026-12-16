import { RELEASE_DOWNLOADS } from './releases.ts';
import {
  CHANNELS,
  REPOSITORY_URL,
  TAG,
  type Channel,
  type PoolFile,
  type RepositoryRelease,
} from './repository.ts';

/** The architectures the Flatpak is built for, as Flatpak names them. */
const ARCHES = ['x86_64', 'aarch64'] as const;

/** The Flatpak repository's address on the package site, ending in a slash as Flatpak expects. */
const FLATPAK_URL = `${REPOSITORY_URL}/flatpak/`;

/** Flatpak installs the runtime from Flathub, which users may not have added yet. */
const FLATHUB = 'https://dl.flathub.org/repo/flathub.flatpakrepo';

/**
 * A copy of one Flatpak repository object too large for the package site,
 * which the release uploads beside its bundle: `yapyap-<arch>-flatpak-<checksum>.filez`.
 */
const LARGE_OBJECT = /^yapyap-(?:x86_64|aarch64)-flatpak-([0-9a-f]{64})\.filez$/;

/** The release each branch of the Flatpak repository holds, if any. */
type FlatpakBranches = Readonly<Record<Channel, RepositoryRelease | undefined>>;

const bundle = (arch: string): string => `yapyap-${arch}.flatpak`;

/**
 * Whether `release` has a bundle for every architecture, and copies of its
 * large objects for each. Releases from before the Flatpak repository
 * (#866) have bundles alone, which the site could not serve.
 */
function hasFlatpak({ assets }: RepositoryRelease): boolean {
  return ARCHES.every(
    (arch) =>
      assets.includes(bundle(arch)) &&
      assets.some((name) => LARGE_OBJECT.test(name) && name.startsWith(`yapyap-${arch}-`)),
  );
}

/**
 * The release each branch holds: `stable` the newest release, `beta` the
 * newest beta or release, as the other repositories list them. A Flatpak
 * remote holds one commit per branch, since Flatpak always installs the
 * newest and cannot pin an older one from a static site.
 */
export function flatpakBranches(releases: readonly RepositoryRelease[]): FlatpakBranches {
  const usable = releases.filter(
    (release) => !release.draft && TAG.test(release.tag) && hasFlatpak(release),
  );
  return {
    stable: usable.find((release) => !release.prerelease),
    beta: usable[0],
  };
}

/** The bundles the site builds the repository from, once each. */
export function flatpakBundles(branches: FlatpakBranches): PoolFile[] {
  const tags = new Set(CHANNELS.flatMap((channel) => branches[channel]?.tag ?? []));
  return [...tags].flatMap((tag) => ARCHES.map((arch) => ({ tag, file: bundle(arch) })));
}

/** The plan's `<channel> <tag>` lines, one per branch that has a release. */
export function flatpakPlan(branches: FlatpakBranches): string[] {
  return CHANNELS.flatMap((channel) => {
    const release = branches[channel];
    return release === undefined ? [] : [`${channel} ${release.tag}`];
  });
}

/**
 * Cloudflare Pages redirects for the objects too large to serve: each goes
 * to the copy its release uploaded. OSTree names an object by its checksum,
 * split after the first two characters, and checks the content it receives
 * against that name, so a copy from anywhere is as safe as the site's own.
 */
export function flatpakRedirects(branches: FlatpakBranches): string[] {
  const lines = new Map<string, string>();
  for (const release of CHANNELS.flatMap((channel) => branches[channel] ?? [])) {
    for (const name of release.assets) {
      const checksum = LARGE_OBJECT.exec(name)?.[1];
      if (checksum !== undefined) {
        const object = `/flatpak/objects/${checksum.slice(0, 2)}/${checksum.slice(2)}.filez`;
        lines.set(object, `${object} ${RELEASE_DOWNLOADS}/${release.tag}/${name} 302`);
      }
    }
  }
  return [...lines.values()];
}

/**
 * The `.flatpakrepo` file that adds the remote. The deploy appends the
 * repository key as `GPGKey`, which Flatpak then requires on every commit
 * and on the summary.
 */
export function flatpakRepoFile(): string {
  return [
    '[Flatpak Repo]',
    'Title=YapYap',
    `Url=${FLATPAK_URL}`,
    'Homepage=https://yapyap.guita.org/',
    'Comment=YapYap, a desktop client for WhatsApp Web',
    'DefaultBranch=stable',
    '',
  ].join('\n');
}

/**
 * The `.flatpakref` file that installs YapYap from `channel`'s branch in one
 * step, adding the remote, and Flathub for the runtime, if they are missing.
 * The deploy appends `GPGKey`, as for the `.flatpakrepo` file.
 */
export function flatpakRefFile(channel: Channel): string {
  return [
    '[Flatpak Ref]',
    'Name=org.guita.YapYap',
    `Branch=${channel}`,
    'Title=YapYap',
    `Url=${FLATPAK_URL}`,
    'SuggestRemoteName=yapyap',
    `RuntimeRepo=${FLATHUB}`,
    'IsRuntime=false',
    'Homepage=https://yapyap.guita.org/',
    '',
  ].join('\n');
}
