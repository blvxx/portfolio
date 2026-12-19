# Blvxx Engineering Board

The board is designed as one cross-repository task view, not a second source of truth. Issues remain in their owning repositories; the Project tracks status and prioritization.

## Bootstrap

On Windows with GitHub CLI installed and authenticated as blvxx:

    gh auth status
    gh auth refresh -s project
    .\scripts\create_engineering_board.ps1

The script creates or reuses the Blvxx Engineering Board project, adds Priority, Project, Type and Estimate fields, and links every currently public repository discovered for owner blvxx. It filters private repositories out before linking.

The first run requires the GitHub CLI project scope. The script does not read or change private repository contents, settings, permissions or secrets.

## Field model

| Field | Type | Values / use |
|---|---|---|
| Status | Built-in project status | Todo, In Progress, Done |
| Priority | Single select | P0, P1, P2, P3 |
| Project | Text | Owning repository or product area |
| Type | Single select | Feature, Bug, Tech Debt, Documentation, Automation |
| Estimate | Number | Relative effort, in points |

## Useful views

- Board: Todo → In Progress → Done.
- P0 / P1: work that blocks reliability, releases or project creation.
- By project: one product at a time.
- Automation: workflow, tooling and generator work.

## Auto-add new work

After bootstrap, open the Project Automations settings and add repository issue rules for linked repositories. Keep status updates and auto-archive as the initial automatic behaviors. Do not automatically close issues, merge PRs or change repository code.

## Operating cadence

- Capture actionable work as an issue in its owning repository.
- Set Priority, Type and Estimate when adding it to the board.
- Review P0/P1 weekly and update the next action in the portfolio registry after completing a material fix.
- Archive completed board items only after the owning issue is closed and evidence is recorded.
