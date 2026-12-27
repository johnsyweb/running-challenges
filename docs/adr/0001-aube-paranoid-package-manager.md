---
status: accepted
---

# aube with paranoid mode for package management

The upstream repository had gone quiet and its pnpm workspace had fallen behind. To enrol this fork in the johnsyweb Renovate fleet, which regenerates lockfiles with aube, we replaced pnpm with aube.

## Decision

1. **aube as the sole npm package manager** — import `pnpm-lock.yaml` into `aube-lock.yaml` and retire both `pnpm-lock.yaml` and `pnpm-workspace.yaml`. Local scripts, mise tasks, the extension build script, CI, and docs move to aube in one change. Ruby/Bundler for the Jekyll website stays separate.
2. **`paranoid: true`** in `aube-workspace.yaml` — jailed builds, strict store integrity, strict dependency-build review, OSV malicious-package checks, and a seven-day minimum release age (aligned with Renovate; see ADR 0002).
3. **Explicit build review** — lifecycle scripts run only when `allowBuilds` approves them. `spawn-sync` (via `web-ext`) is denied because its postinstall only polyfills `execSync` for Node < 0.12.
4. **Release-age escape hatch** — add packages to `minimumReleaseAgeExclude` in a deliberate pull request only when an emergency security bump cannot wait.
5. **CVE audit** — `aube audit --audit-level moderate --ignore-unfixable` runs weekly via the shared aube-audit workflow, and locally via `./script/audit`.
6. **Version pinning** — `aube` in `mise.toml` matches `packageManager` in `package.json`, enforced by `packageManagerStrictVersion: true`.
7. **CI bootstrap via mise** — `jdx/mise-action` installs Node, Ruby, and aube; frozen installs use `aube ci`.

## Considered options

**Keep pnpm (rejected)** — the fleet's aube-lock workflow regenerates `aube-lock.yaml`, not `pnpm-lock.yaml`, so Renovate pull requests would leave the lockfile stale.

**aube without paranoid mode (rejected)** — faster installs but weaker protection against freshly published malicious packages and unreviewed lifecycle scripts.

## Consequences

- Contributors need [mise](https://mise.jdx.dev/) and run `aube install` or `./script/bootstrap`.
- New dependencies with lifecycle scripts need an explicit `allowBuilds` entry before CI passes.
- Emergency bumps younger than seven days need a visible `minimumReleaseAgeExclude` commit.
