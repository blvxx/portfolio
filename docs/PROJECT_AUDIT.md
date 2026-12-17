# Engineering Portfolio — project audit

**Audit date:** 2026-12-17

## Current shape

A multi-page static engineering portfolio with a main landing page, case studies, project map, Now page, journal, GitHub profile README source and supporting service/engineering pages.

## Strengths

- Clear flagship project ordering and direct links to source repositories.
- Case studies connect architecture, evidence and known limitations.
- Portfolio language explicitly separates synthetic demos, concepts and actual deployments.
- Site exposes current work and a project map rather than relying only on a long README.
- Static hosting keeps the delivery model simple.

## Gaps and risks

1. **Status drift:** project descriptions can become stale when source branches, PRs or release states change.
2. **Duplicated content:** the same stack, test counts and feature claims appear in the main page, case studies, Now page and GitHub profile source.
3. **Evidence links:** deep links to CI runs and source lines may expire or point to old commits.
4. **Release validation:** content and link checks need to run before Pages publication; accessibility/performance measurements must not be invented.
5. **Search/SEO maintenance:** title, description, canonical URL, sitemap and internal anchors need consistent updates when pages move.

## Priority

Establish a single source-of-truth project metadata file or disciplined manual update checklist, then automate link/anchor validation and publish only verified claims.
