# package-template

Starting point for a reusable TypeScript package published to npm. It follows [docs/standards/packages.md](docs/standards/packages.md): ESM, tsdown, Vitest, Biome, publint and attw, Changesets, pnpm workspaces, and CI that publishes with npm trusted publishing.

## What you get

| Path | Holds |
| --- | --- |
| `packages/example` | The package: a sample `slugify()` with its test, documented for consumers in [its README](packages/example/README.md). Replace it. Its `exports` are written by hand; tsdown does not generate them. |
| `examples/node` | A consumer that installs the packed tarball, like a real app, and runs its own tests. |
| `scripts/test-example.sh` | Packs the package and runs that consumer. |
| `.changeset/` | Changesets config. Formatting is off: Biome excludes Markdown and would fail the version step. |
| `.github/workflows/ci.yml` | Runs `pnpm check` on every PR and push to `main`. |
| `.github/workflows/release.yml` | Keeps a "Version Packages" PR open; publishes to npm when it merges. |
| `.github/dependabot.yml` | Weekly grouped dependency PRs with a 7-day cooldown. |
| `AGENTS.md` | Instructions for coding agents: standards, verification commands, issue tracker. |
| `CODING_STANDARDS.md` | Index of `docs/standards/`, with when to read each standard. |
| `docs/standards/packages.md` | The rules every package follows. |
| `docs/standards/documentation.md` | How the package is documented: README as the interface, `docs/reference/` and `docs/guides/`. |
| `docs/standards/testing.md` | Which tests a change needs. |
| `docs/standards/software-design-philosophy.md` | Module and interface design. |
| `docs/testing.md` | Test setup, commands, and what local runs cannot verify. |
| `docs/agents/` | Issue tracker, triage labels and domain docs for agent skills. |
| `.agents/skills/`, `skills-lock.json` | Project-level agent skills (`ultracite`, `vitest`, `software-design-philosophy`), linked from `.claude/skills/`. |
| `docs/first-release.md` | The one-time steps before CI can publish. |

## Start a new package

```sh
gh repo create <name> --public --template ArielDelRio/package-template --clone
cd <name>
pnpm install
pnpm check
```

Then make it yours:

1. Rename `packages/example` to the package's folder, and set `PACKAGE` in `scripts/test-example.sh` to it.
2. In its `package.json`, set `name` (`@<npm-user-or-org>/<name>`), `description` and `repository` (`url` and `directory`, the new folder). The scope must be your npm user or an npm organization you own. Keep `"private": true` until the first release: it stops the release workflow from publishing the placeholder.
3. In `examples/node/package.json`, rename the `@arieldrio/example` dependency to the new name, keeping `file:./package.tgz`.
4. If the package wraps a library, whether a peer or a dependency, ban it in `examples/` in `biome.jsonc` (see "Consumers import only the package" in [docs/standards/packages.md](docs/standards/packages.md)).
5. Replace `src/`, `tests/` and `examples/node/tests/` with the real code, and the package `README.md` and `docs/` with real docs, following [docs/standards/documentation.md](docs/standards/documentation.md).
6. Set the root `package.json` `name`, and the copyright holder in both `LICENSE` files if needed.
7. Rewrite this README for the new repo: what the package is, a link to the package README, and the commands. Drop the template sections. Update the "Adoption in this repo" section of each standard in `docs/standards/`, which describe `packages/example`.
8. `pnpm check`, then follow [docs/first-release.md](docs/first-release.md).

## Commands

| Command | Does |
| --- | --- |
| `pnpm dev` | Rebuilds on change. |
| `pnpm build` | Builds `dist/` with tsdown; fails on publint or attw errors. |
| `pnpm typecheck` | `tsc --noEmit` in every workspace. |
| `pnpm test` | Vitest in every workspace. |
| `pnpm lint` | Biome. |
| `pnpm test:example` | Installs the packed tarball in `examples/node` and runs its tests. |
| `pnpm check` | All of the above, as CI runs it. |
| `pnpm changeset` | Declares what changed and how the version must move. |

## Notes

- pnpm is pinned to 11.x: Corepack cannot start pnpm 12, which is a native binary. Moving to 12 means installing pnpm outside Corepack.
- `examples/node` is its own pnpm workspace without a lockfile, so every run resolves like a fresh install and picks up the newly packed tarball.
- Biome blocks framework and `node:*` imports in `packages/*/src`, to keep the core agnostic. A Node-only package (a CLI) removes `node:*` from that rule in `biome.jsonc`.
