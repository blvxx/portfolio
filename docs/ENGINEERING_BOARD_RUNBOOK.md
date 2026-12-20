# Engineering Board — runbook

## Purpose

This is the operating guide for the Blvxx Engineering Board (Project #2). The board is a cross-repository view; issues and pull requests remain in their source repositories.

The local Windows runner reads only public repositories owned by `blvxx`. It does not enumerate private repositories.

## One-time setup already completed

- GitHub CLI is authenticated locally as `blvxx`.
- Windows Task Scheduler task: `Blvxx Engineering Board Sync`.
- The task runs hourly and at Windows sign-in.
- The task invokes the stable self-updating runner under `%LOCALAPPDATA%\BlvxxEngineeringBoardSync`.
- Runtime files are downloaded from the public `main` branch through the GitHub CLI Contents API and cached by release version.
- The last known-good runtime is retained if GitHub is temporarily unavailable.

Do not reinstall the task for ordinary runtime changes. The manifest and runner handle those updates.

## Normal workflow

1. Create an Issue in the repository that owns the work. Use a pull request for a code change.
2. Write a clear title that says what outcome is expected. Conventional prefixes improve classification:
   - `fix:` for defects
   - `feat:` for product features
   - `docs:` for documentation
   - `ci:` or `automation:` for automation
   - `chore:` or `refactor:` for maintenance
   - `research:` or `spike:` for discovery and experiments
   - `qa:` or `test:` for manual/acceptance testing
3. The next hourly run adds open Issues and PRs to Project #2 and fills Priority / Work item kind from source labels.
4. Review the board and manually adjust any classification that does not match the real intent. Use exactly one `priority:pX` and exactly one `type:` label.
5. Update Status and Effort points as part of normal planning. The sync does not change Status, Effort points, issue state, PR state, assignees or milestones.

## Work item kinds

| Source label | Project value | Use for |
|---|---|---|
| `type:bug` | Bug | Defects, crashes, regressions |
| `type:feature` | Feature | User-facing or developer-facing capabilities |
| `type:tech-debt` | Tech Debt | Refactoring, dependencies, packaging and maintenance |
| `type:documentation` | Documentation | Guides, README files and technical docs |
| `type:automation` | Automation | CI, scripts, scheduled tasks and workflow automation |
| `type:research` | Research | User discovery, interviews, pilot teams, experiments and provider selection |
| `type:qa` | QA | Manual acceptance, browser checks, accessibility and regression verification |

The classifier is deterministic and keyword-based, not an AI decision-maker. It uses title prefixes and strong title phrases in English and Russian. Body-only signals are weaker. If the strongest signals tie, no type label is proposed. Existing manual labels and conflicting label sets are not overwritten.

## Priority rules

| Source label | Project value | Meaning |
|---|---|---|
| `priority:p0` | P0 | Production outage, data loss, security incident or release blocker |
| `priority:p1` | P1 | Explicit urgency, high severity or blocked release |
| `priority:p2` | P2 | Normal planned work; also the safe default when urgency is not explicit |
| `priority:p3` | P3 | Optional ideas, backlog polish and non-urgent improvements |

P0/P1 are reserved for explicit impact or urgency. A bug is not automatically P1. A feature is not automatically P3. Manually assigned priority labels always win.

## Safe preview and execution

Open PowerShell as the signed-in Windows user.

Preview updates without writing labels, Project items, field options or Project values:

~~~powershell
& "$env:LOCALAPPDATA\BlvxxEngineeringBoardSync\run_project_sync.ps1" -DryRun
~~~

Run a real sync and allow the runner to fetch the latest release:

~~~powershell
& "$env:LOCALAPPDATA\BlvxxEngineeringBoardSync\run_project_sync.ps1"
~~~

The scheduled task can also be started manually:

~~~powershell
Start-ScheduledTask -TaskName 'Blvxx Engineering Board Sync'
~~~

Check task state:

~~~powershell
Get-ScheduledTask -TaskName 'Blvxx Engineering Board Sync' | Select-Object TaskName, State
~~~

## Existing Project field migration

The Work item kind field may already exist with the original five options. The new Research and QA values are added with GitHub GraphQL.

GitHub replaces the full single-select option list when this field is updated. The migration therefore:
- reads the complete existing option list;
- refuses to proceed if an established option or its ID is missing;
- sends every existing option ID back with the two new options;
- reads the result and verifies that all old IDs remain unchanged;
- does not run the mutation in DryRun mode.

The same migration is used by the board bootstrapper and the sync runner. It is idempotent after the two options exist.

## Safety boundaries

- Public repositories only; private repositories are not enumerated.
- Read every public repository's open Issues and PRs before any labels or Project field writes. If a read fails, stop without writes.
- Only add missing canonical labels. Never remove or rename labels.
- Never overwrite an existing explicit priority/type label.
- Conflicting priority or type labels are logged and skipped.
- DryRun must be read-only.
- Never close Issues/PRs, merge PRs, delete branches, alter permissions or publish releases.
- Never store GitHub tokens in the repository or task arguments.

## Logs and troubleshooting

Log file:

`%LOCALAPPDATA%\BlvxxEngineeringBoardSync\sync.log`

Release cache:

`%LOCALAPPDATA%\BlvxxEngineeringBoardSync\releases`

Useful checks:

~~~powershell
Get-ScheduledTask -TaskName 'Blvxx Engineering Board Sync' | Select-Object TaskName, State
Get-Content "$env:LOCALAPPDATA\BlvxxEngineeringBoardSync\sync.log" -Tail 80
~~~

A successful sync ends with `Sync completed successfully.` and an updater message naming the release. A DryRun ends with `Dry run finished. No labels, Project items or fields were changed.`. A log message `DRY RUN - would extend Work item kind options: Research, QA` means the board migration is previewed but not yet applied.

If GitHub CLI reports missing Projects permission, use the existing login to refresh only that scope:

~~~powershell
gh auth refresh --hostname github.com --scopes project
~~~

Do not paste tokens, credentials, private repository names or private issue contents into public Issues or chat logs.


## Russian text and Windows PowerShell 5.1

The runner temporarily switches native GitHub CLI stdout decoding to UTF-8 for each invocation when it detects Windows PowerShell 5.1. This is required for Russian issue titles and descriptions to reach the classifier correctly. The previous console encoding is restored immediately after each command. A regression test asserts UTF-8 is active during mocked native calls and checks Russian pilot wording through the classifier.
