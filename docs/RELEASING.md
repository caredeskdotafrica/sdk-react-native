# Releasing `@caredesk/react-native`

Releases use Changesets and npm trusted publishing through GitHub Actions OIDC. Every version is published with provenance. No npm token belongs in GitHub secrets.

## Current state

- `0.0.0` was published once on 2026-12-11 to reserve the package name. It is deprecated and sits under the `bootstrap` tag. The bootstrap is done and must never be repeated.
- `latest` still points at that deprecated `0.0.0` until the first real release moves it.
- **Releases are prereleases for now.** The license is MIT (ADR-0014), so the release license gate passes. `.changeset/pre.json` puts Changesets in prerelease mode with the `alpha` tag: versions publish as `0.x.y-alpha.n` under the `alpha` dist-tag, and `latest` stays on the deprecated `0.0.0` bootstrap. Exit prerelease mode (`npx changeset pre exit`) only for the first supported release, with Stanley's approval.

## Normal flow

1. Add a Changeset (`npm run changeset`) to every pull request that changes public behavior or API.
2. Merge the pull request with a merge commit once CI passes and an independent review of its exact head approves.
3. The `Publish` workflow opens or updates a `chore: release packages` pull request from the accumulated Changesets.
4. Audit that pull request (checks below), then merge it with a merge commit.
5. The `Publish` workflow runs again on `main`, runs the license gate, builds, and publishes with `changeset publish` through OIDC.

Do not edit the version or the changelog by hand. Do not run `npm publish` or `changeset publish` locally.

## Trusted publisher setup (Stanley, once)

npm only lets a trusted publisher be added to a package that already exists, and a new trusted-publisher connection expires if no publish succeeds within 2 days. So Stanley adds it only when the first real release pull request is ready to merge.

1. On npmjs.com, open the settings of `@caredesk/react-native` and add a GitHub Actions trusted publisher:

   ```text
   Organization or user: caredeskdotafrica
   Repository:           sdk-react-native
   Workflow filename:    publish.yml
   Environment:          leave blank
   ```

   The workflow filename is `publish.yml`, not `.github/workflows/publish.yml`. Values are case-sensitive.

2. Merge the release pull request and confirm the publish succeeds.
3. In the package's publishing access settings, choose "Require two-factor authentication and disallow tokens".

## Exact-candidate checks before merging the release pull request

Record the results on the release pull request. Any new commit on the candidate needs a fresh check and a fresh review.

- The license is accepted: `package.json` says `"license": "MIT"`, `LICENSE` exists with the MIT text, and `npm run verify:package` lists `LICENSE`.
- The diff contains only the version bump, the changelog entry and the consumed Changesets.
- The version and the changelog match the Changesets.
- `npm run verify:package` at the candidate commit lists only `dist/`, `package.json`, `README.md` and `LICENSE`, with no tests, sources, configuration or credentials.
- Format check, typecheck, tests and build pass at the candidate commit.
- `package.json` `repository` points at `github.com/caredeskdotafrica/sdk-react-native`, and `publishConfig` has `access: public` and `provenance: true`.
- The pull request head is current, mergeable and green, and an independent review approved that exact head.

## After merging

- Watch the `Publish` run to the end.
- Check on npm that the version exists under the intended tag and that its provenance links to this repository, `publish.yml` and the release commit.
- If publishing fails, keep the logs, fix the cause through a normal pull request, and do not add a token or publish from a laptop.
