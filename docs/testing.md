<!-- setup-ariel-skills v0.8.0 -->
# Testing

Run every command from the repo root.

| Command | Covers |
| --- | --- |
| `pnpm test` | Vitest in every workspace: `packages/*/tests/` against the source. |
| `pnpm typecheck` | `tsc --noEmit` in every workspace. |
| `pnpm build` | tsdown, then publint and attw (`esm-only` profile) on the package; errors fail the build. |
| `pnpm test:example` | `scripts/test-example.sh`: packs the package, installs the tarball in `examples/node` (its own workspace, no lockfile), and runs its typecheck and Vitest tests. |
| `pnpm check` | Lint and all of the above, as `.github/workflows/ci.yml` runs it. |

Vitest runs with its defaults; there is no `vitest.config.*`.

## What local runs cannot verify

- Publishing: npm trusted publishing and provenance run only in `.github/workflows/release.yml`. See [first-release.md](first-release.md).
- Install with other package managers: `examples/node` installs with pnpm only.
- Node versions: CI runs Node 24; `engines` allows `>=22.18`, which is not tested.
