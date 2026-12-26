# AGENTS.md

A repo for one reusable npm package, built from `ArielDelRio/package-template`. The package lives in `packages/example` until it is renamed (see `README.md`).

## Packages standard

Before changing the package, its dependencies, its exports or how it is built and released, read [docs/standards/packages.md](docs/standards/packages.md). It is versioned and consumed by other projects: flag breaking changes to its exports, and add a changeset (`pnpm changeset`) to every PR that affects consumers.

<!-- setup-ariel-skills:start v0.8.0 -->
## Language

Write repository documentation, code comments, commit messages, and PR titles and descriptions in English. Preserve existing API identifiers and the intended language of user-facing content.

## Engineering standards

Before designing, implementing, refactoring, or reviewing code, consult [CODING_STANDARDS.md](CODING_STANDARDS.md) and read the standards whose applicability matches the task. Project standards take precedence over examples in third-party skills.

## Verification

Before reporting a task done, run the checks that apply to the change. pnpm runs through Corepack (version pinned in `packageManager`), Node `>=22.18`, from the repo root:

- Lint: `pnpm lint` (`pnpm exec biome check --write .` applies safe fixes)
- Type check: `pnpm typecheck`
- Unit tests: `pnpm test`
- Build, publint and attw: `pnpm build`
- Packed-tarball consumer: `pnpm test:example`
- All of the above, as CI runs it: `pnpm check`

## Testing

See [docs/testing.md](docs/testing.md) for test setup, scope, commands, and what local runs cannot verify.
<!-- setup-ariel-skills:end -->

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `ArielDelRio/package-template`, through `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage roles, each label named after its role. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the root, created when needed. See `docs/agents/domain.md`.
