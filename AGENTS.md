# Agent guide

Read these first:

1. `kiro-workspace/steering/caredesk-workflow.md` in the workspace root: worktrees, atomic commits, PRs, merging.
2. `specs/AGENTS.md`, then the requirements and decision records for the area you touch.

## Rules for this repo

- **This repo is public.** Never commit or write in issues, PRs, comments or docs: customer or tenant names, prices, internal plans, infrastructure details, account IDs, secrets, or email addresses (the commit trailer is the one exception). Refer to "the Caredesk specs" without linking private repositories.
- Work in a worktree, from an issue, referencing requirement IDs. Never edit the main checkout or push to `main`.
- Merge with merge commits only. Never squash or rebase.
- This package will build on `@caredesk/sdk`. Don't add it as a dependency until it has a usable release, and don't build in-app help before milestone M2.
- Releases go through Changesets and `publish.yml` only. Never add an `NPM_TOKEN`, publish from a laptop, or rename `publish.yml` (the npm trusted publisher is bound to that filename). `docs/RELEASING.md` is the procedure.
- The release license gate requires `"license": "MIT"` and the MIT `LICENSE` file. Don't weaken or remove it.
- Pin GitHub Actions to full commit SHAs with a version comment.
- The development machine has about 4 GB of RAM. Don't run installs, builds or test suites there. Push and let CI run them.
