# First-run Actions for application-support-labs

Six verification targets in the public project registry still have no recorded Actions run. The previously missing Support Data Analytics run now has a successful historical run; it is stale rather than never-run and is intentionally excluded from this first-run dispatcher. Inspection on 22 December 2026 confirmed that all six first-run workflow files exist, are active, and declare `workflow_dispatch`. The registry's Support Data Analytics path was corrected to the actual `support-operations-analytics.yml` file.

These are isolated child-project checks using fixtures, local logs or a temporary PostgreSQL service. The first run is intentionally manual so the owner can inspect the targets before spending hosted-runner minutes.

## Preview

From a clone of `blvxx/portfolio` on Windows PowerShell, with GitHub CLI installed and authenticated:

```powershell
py scripts/dispatch_never_run_workflows.py
```

The script performs read-only preflight against the exact allowlisted public workflow targets. It checks repository visibility, default branch, workflow path, active state and presence of `workflow_dispatch`.

## Start the first runs

After reviewing the seven targets in the preview:

```powershell
py scripts/dispatch_never_run_workflows.py --dispatch
```

The script submits dispatch events one by one to `main` and stops on the first failure. It does not merge code, modify repository settings, access private repositories or change workflow files. A successful dispatch only means GitHub accepted the event; verify each run and its artifacts in Actions before marking the evidence current.

## Target list

| Repository | Workflow | Purpose |
|---|---|---|
| `blvxx/application-support-labs` | `application-support-l2-lab.yml` | L2 log triage and unit/smoke tests |
| `blvxx/application-support-labs` | `help-desk-operations-lab.yml` | Windows PowerShell diagnostics checks |
| `blvxx/application-support-labs` | `incident-lab.yml` | Focused analyzer smoke and pattern tests |
| `blvxx/application-support-labs` | `incident-ops.yml` | Python 3.11/3.12 incident test matrix and report generation |
| `blvxx/application-support-labs` | `production-incident-simulator.yml` | Simulator tests and incident report smoke |
| `blvxx/application-support-labs` | `support-engineering-lab.yml` | Support log-triage tests and sample analysis |

`incident-lab.yml` and `incident-ops.yml` both watch the `incident-lab/` folder, but serve different evidence roles. Keep both until an intentional CI redesign preserves both the focused analyzer smoke and the broader Python matrix/CLI checks.
