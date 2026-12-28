# Packages

## Scope and authority

Apply this standard when creating, changing, building, releasing or publishing a reusable package. It defines how packages are built, checked, versioned and distributed so any of them can be consumed by any app the same way. How code inside a package is designed belongs to [Software design philosophy](software-design-philosophy.md).

## Toolchain

| Responsibility | Tool |
| --- | --- |
| Language | TypeScript, ESM |
| Build | [tsdown](https://tsdown.dev), with its minor version pinned (it is still 0.x) |
| Tests | Vitest |
| Lint and format | [Biome](https://biomejs.dev) with the `ultracite` presets |
| Package checks | [publint](https://publint.dev) and [Are the Types Wrong](https://github.com/arethetypeswrong/arethetypeswrong.github.io) (`attw --pack`) |
| Versions and changelog | [Changesets](https://changesets.dev) |
| Package manager and workspaces | [pnpm](https://pnpm.io), pinned in `packageManager` and run through Corepack |
| CI and publishing | GitHub Actions |

Every tool is a `devDependency`; consuming apps never run them, and they can install the package with any package manager. A repo adds Nx, Turborepo or another task runner only when `pnpm -r` scripts can no longer express its build.

## Commands

Every package exposes the same scripts, so any repo is operated the same way:

| Command | Does |
| --- | --- |
| `pnpm dev` | Rebuilds on change. |
| `pnpm build` | Builds `dist/` with tsdown. |
| `pnpm typecheck` | `tsc --noEmit`. |
| `pnpm test` | Runs the Vitest suite. |
| `pnpm check` | Everything CI runs: lint, typecheck, tests, build (with publint and attw) and `test:example`. |
| `pnpm pack` | Run from the package folder: produces the tarball consumers will receive. |
| `pnpm test:example` | Installs that tarball in the consumer under `examples/` and runs its tests. |
| `pnpm changeset` | Declares what changed and how the version must move. |

## Rules

- **Explicit exports.** `package.json` lists every public entry under `exports`, `types` first and `default` last; anything not exported is private. Set `"type": "module"`.
- **ESM by default.** Ship CommonJS only when a named consumer needs it.
- **Frameworks are peers.** React, Better Auth and any library the consumer also imports or configures go in `peerDependencies` with a tested range, so the consumer controls the version and receives its security advisories. `dependencies` hold what is private to the package, including a wrapped library the consumer never imports or configures.
- **Consumers import only the package.** When a package wraps a library (an SDK, Better Auth), apps import only the package's entries, never the wrapped library, whether it is a peer they install or a dependency of the package. The package re-exports, type-only where it can, what apps need from it. The consumer under `examples/` bans that library with Biome's `noRestrictedImports`, so it fails lint if it imports it:

  ```jsonc
  // biome.jsonc, under "overrides"
  {
    "includes": ["examples/**"],
    "linter": { "rules": { "style": { "noRestrictedImports": { "level": "error", "options": {
      "patterns": [{ "group": ["@modelcontextprotocol/*"], "message": "Import from the package instead." }]
    } } } } }
  }
  ```

- **Agnostic core, adapters in subpaths.** The main entry depends on no web framework and no database; it uses web standards (`Request`, `Response`). Integrations with a specific framework go in their own subpath export (for example `./hono`) with that framework as an optional peer. An adapter library the consumer never imports or configures (a request converter, not the framework itself) is a dependency, like any wrapped library. A package never creates or owns a database: it declares the schema it needs and the consumer migrates.
- **Test what ships.** CI installs the `pnpm pack` tarball into a consumer under `examples/`, which is its own pnpm workspace without a lockfile so it resolves like a fresh install, and runs that consumer's tests. Passing tests on the source alone is not enough.
- **Document the interface.** Follow [Documentation](documentation.md): a README with install, quickstart, the interface and update; a reference entry for every export and command; `docs/` shipped in the tarball.
- **Earn every export.** Code enters a package when at least two apps use it. Until then it lives in the app.

## Releases

1. Each change that affects consumers adds a changeset (`pnpm changeset`) in its PR.
2. On `main`, `changesets/action` keeps a "Version packages" PR open with the version bumps and changelog.
3. Merging that PR publishes. Nothing publishes from an ordinary commit.

SemVer applies to the `exports` surface: removing or changing an export is a major; widening a peer range is a minor; narrowing it is a major.

The package repo itself runs Dependabot (`.github/dependabot.yml`): weekly grouped PRs with a 7-day cooldown, validated by CI, plus Dependabot security alerts and security updates turned on in the repo settings.

Consumers pin a version range and update through Renovate or Dependabot PRs. Patch releases of our packages are auto-merged when the consumer's CI passes, so security fixes spread without manual work.

## Distribution

Publish to public npm under the `@arieldrio` scope by default: no tokens in consumer builds, and update bots work without configuration. A package holds no secrets or business logic, so being public costs nothing.

A package that must stay private publishes to GitHub Packages instead. Then every consumer needs a committed `.npmrc` scope line, read access granted under the package's *Manage Actions access*, `NODE_AUTH_TOKEN` in CI, and the registry credentials passed to Docker builds as a BuildKit secret, never as `ARG` or `ENV`.

## Verification

- `pnpm check` passes and CI runs it on every PR.
- `publint` and `attw --pack` report no errors.
- The packed tarball installs in `examples/` and that consumer's tests pass.
- Every framework the consumer also imports or configures is a peer, not a dependency.
- The consumer under `examples/` imports nothing from the libraries the package wraps, and Biome's `noRestrictedImports` there enforces it.
- A PR that changes the `exports` surface includes a changeset with the right bump.
- The docs pass the verification of [Documentation](documentation.md).

## Adoption in this repo

This template implements the standard. `pnpm check` runs lint, typecheck, tests, the build (with publint and attw) and `test:example`, which installs the packed tarball in `examples/node`. `.github/workflows/ci.yml` runs it on every PR and push to `main`; `.github/workflows/release.yml` keeps a "Version Packages" PR open while changesets are pending and publishes with npm trusted publishing when it merges. The sample package wraps no library, so `biome.jsonc` has no restricted imports for `examples/` yet; a package that wraps one adds it. The first release needs manual steps: see [first-release.md](../first-release.md).
