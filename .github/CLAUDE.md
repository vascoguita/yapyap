# CI, releases and repository automation: notes for agents and contributors

These add to the repository's root `CLAUDE.md`, which applies here too.

- The CI workflow's only required check is `CI result`. A new CI job must be
  added to its `needs`, or its failures will not block merging. A job that
  only matters for code or packaging gets `needs: changes` and a condition on
  `needs.changes.outputs` (ADR 0007). Required checks of other workflows
  live in `.github/rulesets/master.json`; re-apply it after changing it (see
  CONTRIBUTING). SonarQube Cloud's own check is required too, so the
  `SonarQube Cloud` job analyzes every pull request. Forks get no secrets,
  so their analysis fails until their branch is pushed here (CONTRIBUTING,
  ADR 0010).
- CI jobs set up pnpm, Node.js and the install with the local
  `.github/actions/setup` action after checkout; bump its action pins there.
  Vitest projects and the mutation config's test files both come from
  `vitest.projects.ts`.
- electron-builder skips code signing on `pull_request` events but treats any
  defined `CSC_LINK`, even an empty string, as a certificate path elsewhere.
  Never set signing variables to `''`; export them only when the secret exists.
  PR checks cannot catch this, so watch the first `master` run after changing
  packaging.
- Package and smoke workflows take a `scope` input: `representative` runs
  the always-on jobs, `full` adds the `*-full` jobs, which share their steps
  through YAML anchors. Add a new format or architecture to the right half.
  Their `macos` input drops the macOS jobs, which pull requests do unless
  the change can affect macOS (ADR 0007). `Changes` also sizes the pull
  request's mutation run and decides whether macOS and the Renovate check
  run, all in `scripts/src/ci/changes.ts` and `ci-changes.ts`.
- The Homebrew tap and the Scoop bucket are repositories of their own,
  `vascoguita/homebrew-yapyap` and `vascoguita/scoop-yapyap`, with their own
  checks; their files come from `scripts/src/release/homebrew.ts` and
  `scoop.ts`, never from edits there. The Distribute workflow proposes them
  as pull requests through the automation App, committed through GitHub's
  API so they are signed.
- Every secret but `SONAR_TOKEN` lives in an environment that deploys only
  from `master` (`signing`, `packages`, `automation`, `winget`; see
  CONTRIBUTING). A job that reads one names its environment. A called
  workflow sees only the secrets its caller passes, environment secrets
  included, so the beta and release runs call Package, Package
  repositories and Distribute with `secrets: inherit` (#817); a call
  without it builds unsigned and skips deploys with no error. A job that
  runs on pull requests too, such as packaging, picks its environment only
  when it needs the secret.
- Renovate (ADR 0020) updates every pinned version from
  `.github/renovate.json`, on the automation App's token, here, in the
  Homebrew tap and in the Scoop bucket. A pin it cannot
  find on its own, such as the Flatpak runtime or `engines.node`, needs a
  custom manager there. Dependabot only raises security alerts and updates.
