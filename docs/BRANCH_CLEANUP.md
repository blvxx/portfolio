# HookStorm duplicate-branch cleanup

The helper removes only four branch refs confirmed to share identical tip SHAs with their keep branches during the 22 December 2026 audit.

## Preview

From the local `blvxx/portfolio` checkout in Windows PowerShell 5.1 or PowerShell 7, with GitHub CLI authenticated:

```powershell
git pull
powershell -NoProfile -File scripts/cleanup_hookstorm_duplicate_branches.ps1
```

The default is read-only. It verifies HookStorm's public visibility and `main` default branch, reads open PRs, confirms no candidate is a head/base, checks exact keep/candidate SHAs, and refuses protected or changed refs.

## Apply

After reviewing the preview:

```powershell
powershell -NoProfile -File scripts/cleanup_hookstorm_duplicate_branches.ps1 -Apply -ConfirmRepository blvxx/HookStorm
```

The script rechecks each ref immediately before deletion and verifies the candidate is absent afterward. It stops on the first failure. Already completed deletions are not rolled back; the commits remain reachable from the matching keep branches.

| Keep branch | Candidate ref |
|---|---|
| `feat/baseline-config-fingerprints` | `feat/baseline-config-fingerprints-after-pr19` |
| `feat/first-public-alpha-release` | `feat/first-public-alpha-release-after-pr20` |
| `feat/secure-remote-transport-and-response-caps` | `feat/secure-remote-transport-after-alpha` |
| `phase-3/evidence-correlation-graph-final` | `phase-3/evidence-correlation-graph-ci` |

No other branch, PR, tag, commit or repository is modified. The script uses local `gh auth login`; it does not request or print tokens.
