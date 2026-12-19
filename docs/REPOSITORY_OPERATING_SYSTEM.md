# Repository Operating System

**Owner:** blvxx  
**Scope:** the 12 public repositories listed in docs/project-registry.json. Private repositories are out of scope.

This document is the persistent operating manual for maintaining the public GitHub portfolio. It defines what should happen when a repository changes, what must be verified before a claim is published, and which work should be automated.

## 1. Sources of truth

| Information | Canonical location |
|---|---|
| Project purpose, maturity, known boundaries and next work | docs/project-registry.json |
| Current implementation and setup instructions | The repository's own source tree and README |
| Project-specific defects and architecture findings | Repository docs/PROJECT_AUDIT.md |
| Ordered implementation tasks | Repository docs/DEVELOPMENT_PLAN.md |
| Portfolio-wide cross-repository priorities | docs/REMEDIATION_BACKLOG.md |
| Live public repository, branch, CI and PR state | Latest Public repository health workflow report |
| User-facing summary and project evidence | portfolio pages and case studies |

Do not copy changing facts into multiple documents without naming the owning source. A README may summarize a feature, but its source implementation and CI evidence remain the authority.

## 2. Project lifecycle vocabulary

Use one of these states consistently:

- **prototype:** a proof of concept; architecture or behavior may change substantially.
- **demo:** a reproducible example, generally using synthetic or public sample data.
- **local_mvp:** a locally runnable workflow with meaningful end-to-end behavior, but without a hosted production service.
- **alpha:** an installable or runnable product whose usability, compatibility or release gates remain open.
- **beta:** feature scope is stable and real-user validation is underway; critical release gates are defined.
- **published:** a public portfolio/site or released package with a verifiable published artifact.
- **maintenance:** no active feature expansion; security, compatibility and defect work remain.
- **archived:** explicitly retired and no longer represented as active work.

A green CI run does not change maturity. A prototype becomes an MVP only after its intended workflow, data boundaries, recovery behavior and acceptance checks are reproducible.

## 3. Definition of done for any material change

Before calling a change complete:

1. State the problem, affected repository, acceptance criteria and out-of-scope behavior.
2. Read the repository AGENTS.md, README, PROJECT_AUDIT.md, DEVELOPMENT_PLAN.md and owning workflow.
3. Implement the smallest safe change. Preserve source-specific semantics and existing public interfaces unless a deliberate migration is documented.
4. Add deterministic tests for success, invalid input, boundary conditions and failure/recovery behavior.
5. Run the exact relevant local or GitHub Actions checks. Record the tested commit SHA and workflow URL.
6. Update the owning README, audit and plan when scope, behavior, commands, limitations or evidence have changed.
7. Update the central registry only when the project description, maturity, known limitations, reviewed SHA or next actions have materially changed.
8. Verify the default branch and published artifact after delivery. Do not equate an accepted commit with a successful deployment.

For documentation-only changes, run the repository's documentation/link validator where available. For code changes, do not rely on a README badge or an old successful workflow.

## 4. CI and evidence policy

Every project should distinguish the following evidence:

- **Deterministic tests:** reproducible checks that do not depend on external accounts or network data.
- **Integration tests:** local containers, databases, filesystem or service boundaries.
- **Live checks:** external APIs, test accounts or provider services; opt-in unless stable credentials and safety constraints are documented.
- **Browser/device checks:** automated browser coverage is not physical-device or screen-reader acceptance.
- **Packaging/release checks:** wheel, desktop bundle, installer, signatures, checksums and installation behavior are separate acceptance gates.
- **Manual acceptance:** a dated record with environment, steps, result and known limitations.

The repository health workflow reports the latest relevant push, schedule and manual run per workflow for the exact current default-branch SHA. It deliberately does not claim that one successful workflow proves every component was tested. Multi-project repositories must maintain a separate verification record for each child application or lab.

Never hard-code a test count when the workflow report can generate it. If a number is copied into README, the same change must update the owning evidence index and public portfolio summary, or the summary must be generated from a canonical data file.

## 5. PR and branch housekeeping

- Review stale PRs after 14 days without updates. Determine whether each is still valid, superseded, dependent on another branch or safe to close.
- Never merge a stacked PR before checking its base branch and dependency order.
- Compare duplicate PRs with current main before disposition. A branch that repeats an already merged change should be closed with a short explanation, not merged again.
- Do not close PRs, delete branches or merge code automatically based only on age.
- Keep small, low-risk documentation maintenance direct to main where project conventions allow. For invasive refactors, security-sensitive changes, migrations or releases, use a focused branch and a reproducible review.
- Main branch protection is currently not enabled across the public portfolio. Treat enabling required checks and preventing accidental force-push as a later explicit account-wide hardening task; this operating system does not change repository permissions.

## 6. Public-facing accuracy and privacy

- Clearly label synthetic data, prototypes, design-only material, alpha features and manual-only evidence.
- Never invent clients, user adoption, revenue, savings, service-level objectives, production deployments or performance scores.
- Keep secrets, tokens, real seller identifiers, customer records, raw private payloads and private repository names out of commits, README files, screenshots and reports.
- The public health report stores repository names, branch SHAs, workflow summaries, issue/PR summaries and aggregate findings only.
- Private repositories are excluded from the registry, repository discovery, detailed API calls and workflow artifacts.
- The health audit is read-only. It cannot change code, merge/close PRs, delete branches, alter permissions or publish releases.

## 7. Recurring maintenance cadence

### Every week — automated
- Discover the owner's public repositories and compare them with the registry.
- Resolve each repository's current default branch and SHA.
- Check latest relevant CI runs on that exact SHA.
- Count open PRs/issues and list PRs stale for 14 days.
- Flag missing descriptions, topics or declared licenses.
- Compare the current SHA with the last human-reviewed SHA.
- Publish a Markdown job summary and downloadable JSON report.

### Every month — human review
- Review warnings, stale PRs and missing metadata.
- Confirm each project's maturity and its next action.
- Reconcile README metrics and cross-project links with source CI.
- Review release artifacts, supported environments and dependency changes.
- Refresh last_reviewed_at and last_reviewed_sha only after a focused review.

### Before a release
- Run the full deterministic and integration suite.
- Verify install, upgrade, backup/restore and rollback paths as applicable.
- Inspect dependency/licensing notices and release contents.
- Generate checksums and confirm artifact provenance.
- Update CHANGELOG, version, README installation steps and known limitations.
- Keep unsigned, unnotarized or manually tested artifacts labelled accurately.

## 8. Automation safety levels

| Level | Examples | Default behavior |
|---|---|---|
| A — read-only | Health checks, CI lookup, stale PR detection, inventory validation | Run on schedule |
| B — suggested | Remediation backlog, metadata recommendations, duplicate PR candidates | Report; human decides |
| C — guarded write | Labels, issue creation, README metric updates, branch cleanup | Require explicit request and deduplication |
| D — high impact | Merge, delete branch/repository, change permissions, deploy release, access secrets | Never automate without explicit scoped approval |

The current automation is Level A. It must not quietly evolve into Level C or D.

## 9. Where to resume

Start with docs/REMEDIATION_BACKLOG.md. The highest priority is keeping the portfolio evidence trustworthy, then reducing open-PR debt, then completing product-specific release and data-integrity gates. Do not start new projects while a P0/P1 item remains open unless a new business need explicitly changes priorities.
