# gh-actions-lock

## Help

```sh
Lock and verify GitHub Actions dependencies to protect your workflows from supply chain attacks.

Actions are resolved by mutable tags and branches at runtime. This extension pins every direct and transitive
dependency to an immutable commit SHA in a per-repo lockfile at .github/workflows/actions.lock, so changes are visible
in pull request diffs and tampered or hijacked actions are caught before they run.

Scans all workflows under .github/workflows/ by default and fixes what it can — pinning every resolvable action and
updating the lockfile. Pass --no-fix for a read-only check that writes nothing.

HOST AND AUTHENTICATION

Supported targets are github.com and GitHub Enterprise Cloud with data residency (*.ghe.com).
GitHub Enterprise Server (GHES) is not supported.

In a tenant repository checkout, authenticate with gh auth login --hostname TENANT.ghe.com, then run gh actions-lock.

Host selection: --hostname, then GH_HOST, then the current repository (GH_REPO or a remote on a host known to gh),
then github.com. For github.com and *.ghe.com, GH_TOKEN takes precedence over GITHUB_TOKEN and stored per-host
credentials. --hostname selects the host; it does not override token variables.

On *.ghe.com, actions from public github.com repositories are read with GH_ACTIONS_LOCK_GITHUB_COM_TOKEN, else the
login from gh auth login --hostname github.com, else anonymously (60 requests/hour per IP).
GH_TOKEN and GITHUB_TOKEN are never sent to github.com.

If an unintended token override causes authentication to fail, check stored tenant credentials without exposing tokens:
  env -u GH_TOKEN -u GITHUB_TOKEN gh auth status --hostname TENANT.ghe.com

For setup and troubleshooting:
  https://github.com/github/gh-actions-lock#github-enterprise-cloud-with-data-residency

REF NARROWING

When a new workflow is first pinned and uses a partial version ref like actions/checkout@v4, the lockfile narrows it to
the highest matching full semver tag (e.g. v4.2.1). Full semver tags are effectively immutable —
unlike major/minor splats, they almost never move once published, so the pinned SHA stays valid
longer between lockfile refreshes.

Only freshly pinned refs are narrowed — already-locked deps are not touched. Only refs that parse as semantic
versions (v4, v3.2) are candidates; branch names (main, canary) and non-version tags are never narrowed because the
latest semver release in a repo may have nothing to do with the ref the workflow intended.
Pass --no-narrow to disable this behavior entirely.

--json selects the output format only (independent of --no-fix); structured results go to stdout and progress to stderr:

  gh actions-lock --no-fix --json 2>/dev/null | jq .valid

ENVIRONMENT

GH_ACTIONS_LOCK_REPO_ROOT names the repository root instead of searching parent directories for .git.
Set it when relocking a partial checkout without .git. $/ actions resolve against it, and the directory must
exist and contain the workflows.

GH_ACTIONS_LOCK_GITHUB_COM_TOKEN is a github.com token for reading public github.com actions on *.ghe.com,
for CI where there is no gh login. A GHE.com job's GITHUB_TOKEN is issued by the tenant and doesn't work on github.com.
Use a fine-grained token with no permissions.
It is never sent to the tenant, or used when github.com is the selected host.

RUN LOGS

Every run except --verify-local saves its full --json output, plus the repository and whether the run
succeeded (with its error, if any), to <user cache dir>/gh-actions-lock/logs/
(on macOS, ~/Library/Caches/gh-actions-lock/logs). Failed runs print the path.
Logs are kept for 14 days, up to 50. Attach the log to bug reports.

Usage:
  actions-lock [<workflow-path>...] [flags]

Examples:
# Verify all workflows and fix what's fixable
$ gh actions-lock

# Verify a specific workflow
$ gh actions-lock .github/workflows/ci.yml

# Read-only check for CI integration (writes nothing, exits 1 if invalid)
$ gh actions-lock --no-fix --json=valid,findings

# All fields as JSON
$ gh actions-lock --json


Flags:
      --accept-moved                               Re-resolve deps flagged as ref-moved or unreachable-pin to
                                                    their current live SHA
  -A, --allow-all-runners                          Deprecated no-op: runner restrictions have been removed
      --allow-runners strings                      Deprecated no-op: runner restrictions have been removed
      --fail-on-warning                            With --verify, --verify-local or --no-fix,
                                                    exit 1 when any warning is reported
  -h, --help                                       help for actions-lock
      --hostname string                            GitHub hostname to query
                                                    (defaults to GH_HOST, current repo host, or github.com)
      --ignore-local-actions ./…                 Warn instead of failing when a local ./… action uses remote actions
                                                    the lockfile can't cover
      --json fields[="valid,findings,workflows"]   Output JSON with the specified fields
                                                    (valid,findings,workflows,dependencies,pins)
      --migrate-local-actions uses: ./…          Rewrite same-repo uses: ./… actions in workflows to the
                                                    inherently-pinned `uses: $/…` form
      --no-fix                                     Read-only: report findings without modifying workflows or the lockfile
      --no-interactive                             Run without interactive prompts
      --no-narrow                                  Keep mutable version refs (e.g. v4) instead of narrowing to full
                                                    semver (e.g. v4.2.1). Only refs that parse as semantic versions are
                                                    narrowed (v4, v4.2); branch names like 'main' or non-version tags
                                                    are never narrowed because a full semver tag is far more likely to
                                                    resolve to exactly one commit for its entire lifetime.
      --no-onboard                                 Refuse to onboard new workflows or actions;
                                                    only re-pin already-tracked entries
      --profile dir                                Enable profiling: write trace, CPU profile, and HTTP log to dir
      --relock                                     Re-resolve every ref and advance moved ones (e.g. main, v4) to their
                                                    current upstream SHA; leaves unreachable pins as errors
      --verify                                     Frozen check: run the same checks as the default without writing;
                                                    fails if the lockfile is incomplete or the runner would reject a pin
      --verify-local                  Offline lockfile coverage check: verify every action ref has a lockfile entry.
                                      No network calls, no authentication, no file writes — ideal for pre-commit hooks.
                                      It does not check that the entries are trustworthy; use --verify in CI for that.
  -v, --version                                    version for actions-lock
```
