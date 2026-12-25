# AGENTS.md

A repo for one reusable npm package, built from `ArielDelRio/package-template`. The package lives in `packages/example` until it is renamed (see `README.md`).

## Language

Write repository documentation, code comments, commit messages, and PR titles and descriptions in English.

## Packages standard

Before changing the package, its dependencies, its exports or how it is built and released, read [docs/standards/packages.md](docs/standards/packages.md). It is versioned and consumed by other projects: flag breaking changes to its exports, and add a changeset (`pnpm changeset`) to every PR that affects consumers.

## Verification

pnpm workspaces (version pinned in `packageManager`, run through Corepack), Node `>=22.18`. Run from the repo root:

- `pnpm lint`: Biome (`pnpm exec biome check --write .` applies safe fixes).
- `pnpm typecheck`: `tsc --noEmit` in every workspace.
- `pnpm test`: Vitest in every workspace.
- `pnpm build`: tsdown, with publint and attw failing the build on errors.
- `pnpm test:example`: packs the package, installs the tarball in `examples/node`, runs its typecheck and tests.
- `pnpm check`: all of the above; run it before calling a change done.
