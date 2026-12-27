---
status: accepted
---

# Renovate for dependency updates (replacing Dependabot)

Dependabot's npm ecosystem does not refresh `aube-lock.yaml`. After migrating to aube (ADR 0001), Dependabot pull requests would leave frozen `aube ci` installs stale or failing. We follow the johnsyweb fleet pattern instead: hosted Renovate, seven-day cooling, automerge when CI is green (including majors), and lockfile regeneration without a custom GitHub App.

## Decision

1. **Mend Renovate (hosted)** owns npm, GitHub Actions, mise, and Bundler updates via [johnsyweb/renovate-config](https://github.com/johnsyweb/renovate-config), configured in `.github/renovate.json`.
2. **aube-lock workflow** on `renovate/**` regenerates `aube-lock.yaml`, runs `./script/cibuild` (unit tests, extension build, and UI tests), and publishes the `renovate-verify` Check Run on the final HEAD. Runs triggered by its lockfile commit wait for approval, so after that commit it approves them and the pull request's real `ci` check runs there. A `workflow_dispatch` run isn't linked to the pull request, so it can't satisfy the required checks. It never publishes a copy of `ci`: a copy can pass before the real build has finished.
3. **Single merge gate** — the Extension Builder's `ci` job needs every other job and runs with `always()`, so the branch ruleset requires only `ci` and `renovate-verify`, however the UI Testing matrix changes.
4. **Renovate membership and branch rulesets** are declared in [johnsyweb/github-infra](https://github.com/johnsyweb/github-infra).
5. **Atomic cutover** — `.github/dependabot.yml` is removed in the same change that adds Renovate.
6. **Cooling** — Renovate `minimumReleaseAge: 7 days`; aube `minimumReleaseAge: 10080` (minutes).
7. **Automerge** — Renovate merges every update type itself once every check and status is green, not only the required ones (no platform automerge); majors stay in separate pull requests.
8. **Commits** — Conventional Commits `chore(deps): …`.

## Considered options

**Keep Dependabot (rejected)** — it does not understand `aube-lock.yaml`.

**Self-hosted Renovate for postUpgradeTasks (rejected)** — more moving parts; hosted Renovate plus aube-lock Check Runs matches the rest of the fleet.

**Automerge minors only (rejected)** — if CI is green, deliver.

## Consequences

- This repository must be listed in github-infra's `renovate/repos.yaml` so the Mend app can access it, and in `renovate/rulesets.yaml` so automerge waits for CI.
- Issues must stay enabled for Renovate's dependency dashboard.
- Renovate is the sole updater; any open Dependabot pull requests should be closed.
