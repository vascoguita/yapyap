import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  flatpakBranches,
  flatpakBundles,
  flatpakPlan,
  flatpakRedirects,
  flatpakRefFile,
  flatpakRepoFile,
} from '../release/flatpak-repository.ts';
import {
  aptSource,
  CHANNELS,
  channels,
  dnfRepository,
  fromGitHub,
  pacmanSection,
  poolFiles,
  redirects,
} from '../release/repository.ts';

// Usage: package-repository.ts <site directory> < releases.json
// Plans the apt, dnf, pacman and Flatpak repositories (#344, #350, #866) from
// GitHub's list of releases: which packages each channel lists, and the files
// the site serves as they are.
const [site] = process.argv.slice(2).map(String);
const releases = fromGitHub(JSON.parse(readFileSync(0, 'utf8')));
const listed = channels(releases);
const flatpak = flatpakBranches(releases);
const plan = join(String(site), '.plan');
mkdirSync(plan, { recursive: true });
const lines = (entries: readonly string[]) => entries.map((entry) => `${entry}\n`).join('');
const files = [...poolFiles(listed), ...flatpakBundles(flatpak)];
writeFileSync(join(plan, 'files'), lines(files.map(({ tag, file }) => `${tag} ${file}`)));
writeFileSync(join(plan, 'flatpak'), lines(flatpakPlan(flatpak)));
for (const channel of CHANNELS) {
  writeFileSync(join(plan, channel), lines(listed[channel].map(({ tag }) => tag)));
  const suffix = channel === 'stable' ? '' : '-beta';
  writeFileSync(join(String(site), `yapyap${suffix}.sources`), aptSource(channel));
  writeFileSync(join(String(site), `yapyap${suffix}.repo`), dnfRepository(channel));
  writeFileSync(join(String(site), `yapyap${suffix}.pacman.conf`), pacmanSection(channel));
  if (flatpak[channel] !== undefined) {
    writeFileSync(join(String(site), `yapyap${suffix}.flatpakref`), flatpakRefFile(channel));
  }
}
if (flatpak.beta !== undefined) {
  writeFileSync(join(String(site), 'yapyap.flatpakrepo'), flatpakRepoFile());
}
writeFileSync(
  join(String(site), '_redirects'),
  redirects(listed) + lines(flatpakRedirects(flatpak)),
);
console.info(
  `Planned ${String(listed.stable.length)} stable and ${String(listed.beta.length)} beta releases, ` +
    `and Flatpak branches ${flatpakPlan(flatpak).join(', ') || 'none'}.`,
);
