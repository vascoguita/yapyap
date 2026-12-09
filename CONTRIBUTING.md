# Contributing to YapYap

Thanks for helping make YapYap better. This guide covers how to set up your
environment, how changes flow into `master`, and the rules every change follows.
By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ground rules

1. **Priorities.** When requirements conflict, the order is: security, then
   correctness, then user privacy, then tests and coverage, then
   performance, then code style. Record any conflict in
   [ADR 0008](docs/adr/0008-requirement-conflicts.md).
2. **Never automate a real WhatsApp account.** Tests use the local fake
   WhatsApp page in `apps/desktop/test/fake-whatsapp/`.
3. **Privacy.** No telemetry. Never log, persist or put in fixtures any
   message content, phone numbers, names or secrets.
4. **Clean room.** Implement features from their description. Never copy code
   from other projects whose licenses are incompatible with MIT.
5. **Comments explain why, never what.** Good reasons for a comment are
   non-obvious constraints, WhatsApp quirks, security reasoning, and
   workarounds (with a link to the YapYap issue). No commented-out code, and no
   TODOs: open an issue instead.
6. **Tests.** 100% line and branch coverage. Coverage-ignore directives are
   forbidden.
7. **Dependencies.** Keep them minimal and justify each new one in the PR
   description or an ADR.

## Development setup

You need Node.js 26 LTS and pnpm (version pinned in `package.json`, enable it
with `corepack enable`). On Linux, run E2E tests as

```sh
dbus-run-session --config-file=apps/desktop/e2e/session-bus.conf -- xvfb-run -a pnpm test:e2e
```

`xvfb-run` keeps their windows off your desktop, and a private session bus
keeps their tray icons and notifications off it too. That bus starts no
services, as CI has none, so tests never reach your keyring or your
desktop's portals.

```sh
pnpm install            # install (frozen lockfile in CI)
pnpm dev                # run the desktop app with hot reload
pnpm lint               # ESLint + Prettier check + knip
pnpm typecheck          # tsc across the workspace
pnpm test               # unit + integration tests
pnpm test:coverage      # tests with the 100% coverage gate
pnpm test:e2e           # Playwright E2E (on Linux, wrap it as described above)
pnpm test:mutation      # Stryker mutation testing
pnpm build              # build every package
pnpm package            # build installers for the current OS
```

YapYap's own windows (Settings and the others) load their pages over `app://`
from `apps/desktop/out/renderer`, as in a packaged build, never from the Vite
dev server. `pnpm dev` rebuilds that folder before the app starts and whenever
the renderer changes; close and reopen a window to see your edit.

`CLAUDE.md` has the full command list and an architecture map.

## Workflow

1. Pick an issue and move it to **In Progress** on the
   [project board](https://github.com/users/vascoguita/projects/5).
2. Create a branch `type/short-description` (for example
   `feat/tray-unread-count`).
3. Make small, focused commits. Each one builds and passes tests on its own.
4. Commits follow [Conventional Commits](https://www.conventionalcommits.org/)
   and **must be signed**.
5. Open a PR that links the issue (`Closes #N`) and includes test evidence.
   Add a short note as `docs/progress/notes/<issue>.md`, named by the issue
   it closes and citing it first, as in "Topic (#123): ...", and update
   `CLAUDE.md` if your change affects it.
6. Rebase onto `master` and push with `--force-with-lease` only when the
   PR conflicts: branches need not be up to date (ADR 0007).
7. Merge with a merge commit (`gh pr merge --merge --delete-branch`). Squash
   and rebase merges are disabled so that branch commits keep their
   signatures.

See [ADR 0007](docs/adr/0007-git-and-merge-strategy.md) for the reasoning.

### Pull requests from forks

GitHub gives pull requests from forks no secrets, so SonarQube Cloud cannot
analyze them and their `SonarQube Cloud` check fails. Once the changes have
been read and are safe to run with the repository's secrets, the maintainer
pushes the branch to this repository and opens a pull request from it, which
keeps the contributor's signed commits:

```sh
gh pr checkout <number>
git push origin HEAD:<type>/<short-description>
gh pr create --head <type>/<short-description> --fill   # then add "Closes #<number>"
```

The fork's pull request is closed in favor of the new one.

UI text lives in `apps/desktop/src/shared/messages/locales/en.json`. After
changing it, run `node scripts/src/bin/i18n-types.ts`. Translations follow
[docs/translations.md](docs/translations.md).

### Website screenshots

Every picture, the main window's included, comes from `pnpm screenshots`
(see the commands in CLAUDE.md), on a showcase page with invented people
and a stand-in for Claude. Look at each picture before committing it, and
never commit a screenshot of anyone's real chats.

The README's animation comes from the same run
(`e2e/screenshots/readme-animation.spec.ts`), which writes
`apps/desktop/test-results/readme/yapyap-ai-assistant.webp`. It is not kept
in git: attach it to a pull request comment or description on GitHub, and
point the README at the `github.com/user-attachments/...` link GitHub gives
it. GitHub serves an attachment only once saved content on the site links
to it, so put it in the pull request's description too.

### Visual baselines

`apps/desktop/e2e/theme.spec.ts` compares the app chrome against screenshots
kept per OS under `apps/desktop/e2e/__screenshots__/<platform>/`. Fonts and
native controls differ between operating systems and machines, so baselines
come from CI, never from a local run:

1. Push the change. The E2E job fails on each OS where a baseline is missing
   or no longer matches.
2. Download that job's `playwright-report-<os>` artifact and copy each
   `*-actual.png` from `test-results/` to the matching baseline path, without
   the `-actual` suffix.
3. Look at every new image before committing it.

## Repository settings

These settings are applied through the GitHub API and must stay in place.

- **Merging:** merge commits only (squash and rebase disabled), auto-merge
  allowed, head branches deleted after merge.
- **Security:** secret scanning with push protection, Dependabot alerts and
  security updates, private vulnerability reporting. Discussions are enabled.
- **Pages:** the source is GitHub Actions, not a branch.
- **Actions:** the default workflow token is read-only, and workflows may
  open pull requests (release-please needs this). Each workflow requests
  only the permissions it needs.
- **Rulesets:** stored as JSON in [`.github/rulesets/`](.github/rulesets/).
  - `master`: pull request required, merge commits only, required status
    checks (`CI result` for the CI workflow, plus CodeQL, dependency review,
    audit, PR title, docs build and `SonarCloud Code Analysis`), signed
    commits, no force push, no deletion, conversation resolution required.
    Branches need not be up to date (ADR 0007).
  - `release tags`: `v*` tags cannot be deleted, moved or updated.

  After changing a ruleset file (for example when a check of a workflow
  other than CI is added or renamed), apply it:

  ```sh
  id=$(gh api repos/vascoguita/yapyap/rulesets --jq '.[] | select(.name=="master") | .id')
  gh api -X PUT "repos/vascoguita/yapyap/rulesets/$id" --input .github/rulesets/master.json
  ```

### OpenSSF Scorecard checks below 10

Scorecard (`scorecard.yml`) rates the repository weekly. These checks stay
below 10 on purpose or for now (#404):

- **Code-Review:** YapYap has one maintainer, so pull requests are not
  approved by a second person. Every change still goes through a pull
  request with the required checks. A required approving review would
  block all merging until there is a second maintainer.
- **Branch-Protection:** the `master` ruleset requires a pull request,
  signed commits and the required checks, and forbids force pushes and
  deletion. It does not require approvals, dismiss stale reviews or code
  owner review, for the reason above, and branches need not be up to date
  (ADR 0007).
- **Signed-Releases:** releases attach their Sigstore bundle and in-toto
  provenance since v0.1.2-beta.3. The score rises as older releases leave
  the last five Scorecard looks at.
- **Packaging:** Scorecard looks for a workflow that publishes to a package
  registry. YapYap publishes installers on GitHub Releases and its own
  package repositories, which it does not detect.
- **Maintained:** the repository is younger than 90 days.

## Secrets and maintainer-only steps

The pipelines skip steps whose secrets are missing, and print a notice in the
job summary instead of failing.

Every secret but `SONAR_TOKEN` is a secret of a GitHub environment that
deploys only from `master`, so only code that reached `master` through a
pull request can read it, and only in the jobs that name the environment.
A branch pushed to this repository cannot, even one that changes a
workflow. Store each with `gh secret set <NAME> --env <environment> --repo vascoguita/yapyap`:

| Environment  | Secrets                                                                                                 | Jobs                                                    |
| ------------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `signing`    | `CSC_LINK`, `CSC_KEY_PASSWORD`, `APPLE_*`, `WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD`, `UPDATE_SIGNING_KEY` | Packaging and publishing, only for releases and betas   |
| `packages`   | `PACKAGES_SIGNING_KEY`, `CLOUDFLARE_API_TOKEN`, `AUR_SSH_KEY`                                           | Deploying the package repositories, publishing to AUR   |
| `automation` | `AUTOMATION_APP_PRIVATE_KEY`                                                                            | release-please, Renovate, proposing the casks and Scoop |
| `winget`     | `WINGET_TOKEN`                                                                                          | Proposing to winget                                     |

`SONAR_TOKEN` stays a repository secret, as every pull request's analysis
needs it. Pull requests package without the `signing` environment, so they
stay unsigned. The beta and release runs call the Package, Package
repositories and Distribute workflows with `secrets: inherit`: a called
workflow sees no secret its caller does not pass, even one of its own
environment.

| Secret / variable                                                            | Used for                                                                                                                                                                                           | Missing →                                                                                                                  |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `AUTOMATION_APP_CLIENT_ID` (variable), `AUTOMATION_APP_PRIVATE_KEY` (secret) | The YapYap automation GitHub App. The release, Distribute and Renovate workflows mint an hour-long token from it, so their PRs trigger the required checks (see [Automation app](#automation-app)) | Release PRs are opened with the workflow token, and the maintainer re-runs their checks by hand; Renovate proposes nothing |
| `CSC_LINK`, `CSC_KEY_PASSWORD`                                               | macOS signing: the Developer ID Application certificate and its key, as a base64 `.p12`, and the `.p12` password                                                                                   | Unsigned DMG, no macOS self-update                                                                                         |
| `APPLE_API_KEY`, `APPLE_API_KEY_ID`, `APPLE_API_ISSUER`                      | macOS notarization with an App Store Connect team API key (the `.p8` file's text, its key ID and the issuer ID); preferred over the Apple ID secrets (#400)                                        | The Apple ID secrets are used, if set                                                                                      |
| `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`, `APPLE_TEAM_ID`                   | macOS notarization with an Apple ID, when no API key is set                                                                                                                                        | Not notarized: Gatekeeper warns on first launch                                                                            |
| `WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD`                                       | Windows Authenticode signing                                                                                                                                                                       | Unsigned installers (SmartScreen warning)                                                                                  |
| `UPDATE_SIGNING_KEY` (secret)                                                | Signing each release's `SHA256SUMS` for self-updates (see [Update signing key](#update-signing-key))                                                                                               | The release fails: self-updating builds would refuse it                                                                    |
| `AUR_SSH_KEY`                                                                | Publishing `yapyap-bin` to the AUR                                                                                                                                                                 | PKGBUILD attached to the release only                                                                                      |
| `PACKAGES_SIGNING_KEY` (secret)                                              | Signing the apt and dnf repositories at `packages.guita.org` (see [Package repository key](#package-repository-key))                                                                               | The repositories are not deployed                                                                                          |
| `CLOUDFLARE_API_TOKEN` (secret), `CLOUDFLARE_ACCOUNT_ID` (variable)          | Deploying `packages.guita.org` to the `yapyap-packages` Cloudflare Pages project (a token with Pages Write only)                                                                                   | The repositories are not deployed                                                                                          |
| `SONAR_TOKEN`                                                                | SonarQube Cloud analysis (a project analysis token for `vascoguita_yapyap`, also stored as a Dependabot secret)                                                                                    | The SonarQube Cloud job fails, and no pull request can merge without its check                                             |
| `WINGET_TOKEN` (`winget` environment secret)                                 | Opening pull requests for `YapYap.YapYap` and `YapYap.YapYap.Beta` in `microsoft/winget-pkgs`, from a fork owned by the token's account                                                            | The winget manifests are generated but not proposed                                                                        |

Issues that need one of these are labelled `needs-maintainer`.

### Automation app

Pull requests opened with the workflow token never trigger workflows, so
release-please and Renovate use a GitHub App instead. Its tokens expire
after an hour, are limited to this repository, and its commits are signed
by GitHub. To set it up:

1. Create a private GitHub App owned by the maintainer, with webhooks off and
   these repository permissions: Contents, Pull requests, Issues, Workflows
   and Commit statuses (read and write), and Checks and Dependabot alerts
   (read). Nothing else. Renovate needs Workflows to update action pins, the
   statuses and checks to follow its own PRs (ADR 0020), and the alerts to
   raise security updates. The Distribute workflow uses Contents and Pull
   requests to propose the Homebrew casks and the Scoop manifests.
2. Install it on `vascoguita/yapyap`, `vascoguita/homebrew-yapyap` and
   `vascoguita/scoop-yapyap` only.
3. Generate a private key, store it, and delete the downloaded file:
   `gh secret set AUTOMATION_APP_PRIVATE_KEY --env automation --repo vascoguita/yapyap < key.pem`
4. Store the app's Client ID:
   `gh variable set AUTOMATION_APP_CLIENT_ID --repo vascoguita/yapyap --body <client id>`

To rotate the key, generate a new one, store it, then delete the old one in
the app's settings.

### Update signing key

Self-updating builds install a download only when an Ed25519 signature of
the release's `SHA256SUMS` covers it (#822, ADR 0003). Only the maintainer
holds the private key; create it on your own computer, never in CI:

```sh
openssl genpkey -algorithm ed25519 -out update-signing.pem
gh secret set UPDATE_SIGNING_KEY --env signing --repo vascoguita/yapyap < update-signing.pem
openssl pkey -in update-signing.pem -pubout
```

Put the public key it prints into `UPDATE_PUBLIC_KEYS` in
`apps/desktop/src/main/updates/signed-sums.ts`, and keep `update-signing.pem`
offline. Rotating the key takes two releases, so every installed build
can follow: first add the new public key beside the old one and release,
still signed with the old key; then set the new secret, remove the old
public key and release again.

### Package repository key

The apt and dnf repositories (#344) are signed with an OpenPGP key that only
the maintainer holds. Create it on your own computer, never in CI:

```sh
export GNUPGHOME=$(mktemp -d)
gpg --batch --passphrase '' --quick-gen-key 'YapYap packages <packages@guita.org>' ed25519 sign 5y
gpg --armor --export-secret-keys | gh secret set PACKAGES_SIGNING_KEY --env packages --repo vascoguita/yapyap
gpg --fingerprint
rm -rf "$GNUPGHOME"
```

The current key, created on 2026-10-25 and expiring on 2031-10-24, has the
fingerprint `789C C8E9 F293 6C76 5224 918B 6773 94EA 2E01 721E`; the
install guide publishes it, so update both when the key changes.

Keep an offline backup before removing `GNUPGHOME` if you want to be able
to extend the key's expiry; otherwise rotate it by repeating these steps
before it expires. Users import the new public key from
`https://packages.guita.org/yapyap.gpg` (apt) or accept it in dnf. The
Cloudflare token for `CLOUDFLARE_API_TOKEN` is an account API token with the
**Pages Write** permission on the account that holds `guita.org`, and
nothing else.

### Package managers

After every release and beta, the **Distribute** workflow
(`.github/workflows/distribute.yml`) writes the Homebrew casks, the Scoop
manifests and the winget manifests from the release's `SHA256SUMS` (#345,
#346), checks the winget and Scoop ones against their schemas, and
publishes them. A release updates both the release and the beta packages;
a beta updates only the beta ones.

1. **Homebrew.** The tap [`vascoguita/homebrew-yapyap`](https://github.com/vascoguita/homebrew-yapyap)
   holds the casks and runs its own checks: `brew style`, `brew audit
--strict`, and an install of each cask on macOS that verifies the
   download, the signature and Apple's notarization. Its `master` takes
   changes only through pull requests, so the automation App, installed on
   the tap, opens one with the new casks, committed through GitHub's API so
   they are signed, and lets it merge once the tap's checks pass. A cask
   changes in `scripts/src/release/homebrew.ts`, never in the tap.
2. **Scoop.** The bucket [`vascoguita/scoop-yapyap`](https://github.com/vascoguita/scoop-yapyap)
   holds the manifests and runs its own checks: Scoop's bucket tests, from
   a pinned Scoop release, and an install of each manifest on x64 and arm64
   Windows that verifies each download. Like the tap, its `master` takes
   changes only through pull requests, which the automation App opens and
   lets merge once the checks pass. A manifest changes in
   `scripts/src/release/scoop.ts`, never in the bucket.
3. **winget.** Create a classic token with only the `public_repo` scope
   (Komac cannot open winget-pkgs pull requests with a fine-grained token)
   and store it as `WINGET_TOKEN` in the `winget` environment, which
   deploys only from `master`:
   `gh secret set WINGET_TOKEN --env winget --repo vascoguita/yapyap`.
   A classic token can write to every public repository its account can,
   so create it on a dedicated account that has no access to YapYap's
   repositories. The workflow uses
   [Komac](https://github.com/russellbanks/Komac), which opens one pull
   request per package from the token's account's fork of
   `microsoft/winget-pkgs`. Komac does not create the fork: fork it once
   under that account (`gh repo fork microsoft/winget-pkgs --clone=false`); winget's moderators review the
   first one of each package. Before Komac runs, the job checks that the
   token works and has `public_repo` alone, and prints its account and
   expiry date.

To publish a release again, for example one that came out before a package
manager was set up, run the Distribute workflow by hand from `master`:
`gh workflow run distribute.yml --ref master -f tag=v0.1.0-beta.1`.

CI checks the casks with `brew style` and `brew audit` in Homebrew's Linux
container, so no macOS runner is needed, and the other manifests against the
winget 1.28.0 and Scoop schemas in `packaging/manifest-schemas/`
(`bash packaging/distribution/test.sh`). `winget validate` itself needs
Windows, so it runs only in winget's own pipeline, on the pull request.

## Reporting bugs and security issues

Use the issue forms for bugs and features. Report vulnerabilities privately as
described in [SECURITY.md](SECURITY.md).

## Releases

Every stable release follows a beta (ADR 0003, #184). The release PR's
`Beta gate` check fails until a `vX.Y.Z-beta.N` pre-release of the same
version has been published. How long a beta stays out before the release is
the maintainer's call.

To cut a beta, run the **Beta release** workflow with the coming stable
version, from the Actions tab or with
`gh workflow run beta.yml --repo vascoguita/yapyap -f version=X.Y.Z`. It
numbers the next `vX.Y.Z-beta.N`, creates the GitHub pre-release from the
current `master`, and packages, smoke-tests and publishes it exactly like a
stable release (`publish.yml` is shared), except that betas skip the AUR.

[release-please](https://github.com/googleapis/release-please) keeps a release
PR open on `master` and updates it from Conventional Commits. Merging that PR
tags `vX.Y.Z`, updates `CHANGELOG.md` and creates the GitHub Release, which
starts the release build. Never tag by hand.

Release notes are generated from commit subjects, and only `feat`, `fix`,
`perf` and `revert` commits appear in them. Each change appears once: the
release workflow merges the entry release-please writes for a commit with
the one for its pull request's merge commit (#358). A fix for a publicly known
vulnerability uses the `security` scope and names its advisory in the
subject, for example
`fix(security): validate imported settings before parsing (GHSA-xxxx-xxxx-xxxx)`,
so the release notes list the CVE or GHSA ID of every vulnerability the
release fixes. If the advisory becomes public only after the release, add
its ID to that release's entry in `CHANGELOG.md` and to the GitHub Release
notes.

The release build (`.github/workflows/release.yml`) reuses the same packaging
(`package.yml`) and smoke tests (`smoke.yml`) as pull requests:

1. Every package format is built for every architecture, with the release
   stamped into the AppStream metainfo. Builds are signed and notarized only
   with the secrets that exist; missing ones produce a notice and unsigned
   builds.
2. Every package is installed and launched against the fake WhatsApp page.
3. The installers, the Flatpak bundles, the auto-update metadata
   (`latest*.yml` and `.blockmap` files), a CycloneDX SBOM and `SHA256SUMS`
   are attached to the release, with signed build provenance attestations.
4. A PKGBUILD and `.SRCINFO` for `yapyap-bin` are generated from the
   release's Debian packages, attached to the release, and pushed to the AUR
   when `AUR_SSH_KEY` exists. Pull requests build and install the same
   PKGBUILD in an Arch Linux container.
5. The Homebrew casks, the Scoop manifests and the winget manifests are
   generated from the release's `SHA256SUMS` and published where their
   tokens exist (see [Package managers](#package-managers)). Betas do the
   same for the beta packages.

The release page exists for about 40 minutes before its assets arrive, so the
updater must treat a release without update metadata as "no update yet".

The first release is v0.1.0 (`initial-version`). The release PR stays open
until the milestone that ships it is complete. Before 1.0, `feat` commits
bump the patch version. To ship a milestone release such as v0.2.0, add a
commit whose body has a `Release-As: 0.2.0` footer.
