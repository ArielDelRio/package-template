# First release

CI publishes every release after the first. These steps happen once per package. They follow what worked for `@arieldrio/auth`.

## 1. npm account

- The package scope must match your npm user or an npm organization you own. `npm whoami` shows the user; a scope that matches neither cannot be published to.
- Turn on two-factor authentication: npmjs.com → Account → Two-Factor Authentication. npm restricts publishing without it.
- Generate and save the recovery codes. Until they exist, npm refuses package settings changes and sends you back to the 2FA page.

## 2. GitHub repo

- Settings → Actions → General → "Allow GitHub Actions to create and approve pull requests". The release workflow needs it to open the "Version Packages" PR. Repos created from a template do not inherit this setting.

  ```sh
  gh api -X PUT repos/<owner>/<repo>/actions/permissions/workflow \
    -f default_workflow_permissions=read -F can_approve_pull_request_reviews=true
  ```

- Settings → Advanced Security → turn on Dependabot alerts and Dependabot security updates. `.github/dependabot.yml` is copied from the template, but these settings are not.

  ```sh
  gh api -X PUT repos/<owner>/<repo>/vulnerability-alerts
  gh api -X PUT repos/<owner>/<repo>/automated-security-fixes
  ```

- Keep the repo public if you want npm provenance: npm does not generate it for packages published from private repos.

## 3. Publish the first version by hand

Trusted publishing is set on the package's settings page on npmjs.com, which exists only after a first publish.

1. Remove `"private": true` from the package's `package.json`. Changesets never publishes a private package.
2. Add a changeset for the first version (`pnpm changeset`, minor for `0.1.0`), merge it, and let CI open the "Version Packages" PR.
3. Check out that PR's branch, then `pnpm install && pnpm check`.
4. From the package folder, in your own terminal (2FA needs it): `npm publish --access public`.
5. Merge the "Version Packages" PR. The release workflow sees the version is already published and does nothing.

## 4. Trusted publisher

1. npmjs.com → the package → Settings → Trusted Publisher → GitHub Actions.
2. Organization or user, repository, workflow filename `release.yml`, no environment.
3. Check **Allow npm publish**. Without it only `npm stage publish` is allowed, and the workflow's direct publish fails.
4. Set up the connection. It stays "Pending validation" until CI publishes once, and expires after 2 days.
5. Under Publishing access, choose "Require two-factor authentication and disallow bypass 2fa tokens" and save. The trusted publisher keeps working.

The CLI does the same: `npx npm@latest trust github <package> --repo <owner>/<repo> --file release.yml --allow-publish`.

## 5. Validate it with a patch

Merge a real patch with a changeset (a missing `LICENSE`, a docs fix), then merge its "Version Packages" PR. CI publishes the patch. `npm view <package> _npmUser` should show `GitHub Actions` with a `trustedPublisher` id.

## Pitfalls already hit

- The npm registry caches a 404 for a package name looked up before it existed. Right after the first publish, `npm view` can fail for minutes while the tarball URL already answers 200.
- Changesets 3 formats the changelog with the detected formatter; with Biome, which excludes Markdown, the version step fails. `.changeset/config.json` sets `"format": false`.
- tsdown names a CLI after the package (`@scope/auth` becomes `auth`) and writes `./dist/...`, which npm rewrites on publish. Set `bin` by hand; see `tsdown.config.ts`.
