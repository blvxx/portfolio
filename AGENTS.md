# AGENTS.md — Engineering Portfolio

## Purpose
This repository is the public engineering portfolio website and case-study index. Treat it as a static publishing surface that points to source repositories and evidence; it is not the source of truth for application code.

## First reads
Read `README.md`, `index.html`, `case-studies.html`, `engineering-map.html`, `now.html`, `journal.html`, relevant files under `docs/` and `engineering/`, plus `.github/workflows/` before editing.

## Content rules
- Link to the exact repository, branch, file, CI run or release that supports a claim.
- Distinguish implemented, in-progress, planned and design-only functionality.
- Do not invent clients, revenue, adoption, testimonials, production deployments or performance metrics.
- Keep project status synchronized with each source repository's README and current main branch.
- Treat `docs/project-registry.json` as the machine-readable snapshot of all public repositories; update it only from verified GitHub metadata.
- `scripts/check_project_registry.py` is read-only. It must compare workflow results with the exact current default-branch SHA; a green run on an older commit is not current-main evidence.
- Scheduled registry API failures or rate limits are warnings, not reasons to break the static portfolio build.
- If a source PR is open but unmerged, label it as in progress; never present it as shipped.
- Prefer one canonical case study per product and re-use links rather than copying long technical descriptions across pages.
- Preserve Russian/English language consistency and existing URL anchors used by incoming links.

## Verification
This is a static site. Use the local static server described in README or the workflow's validation script. Run the exact link/content/HTML checks in `.github/workflows/`; manually inspect navigation, mobile layout, accessibility and changed internal links in a browser.

## Change rules
- Avoid redesigning unrelated pages in a content-only update.
- Keep semantic headings, unique titles/descriptions, keyboard focus and alt text.
- Do not add remote scripts, analytics or trackers without explicit scope.
- Update sitemap/robots only when routes change.
- Never commit secrets, generated reports or private source data.
