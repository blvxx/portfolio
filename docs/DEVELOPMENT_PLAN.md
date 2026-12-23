# Engineering Portfolio — development plan

**Plan date:** 2026-12-18

## React portfolio migration — 23 December 2026

**Status:** implementation prepared on `feat/portfolio-react-redesign`; not merged or published.

- [x] Add React + TypeScript + Vite shell while keeping the static GitHub Pages output.
- [x] Add Hero with the approved drift-car visual, project cards, case studies, Engineering Map, CI Evidence, services, About and Contact sections.
- [x] Preserve legacy HTML pages, styles, assets, docs, robots and sitemap through a post-build copy step.
- [x] Add Node quality checks and a GitHub Pages deployment workflow.
- [x] Adapt the page validator to check the React shell and source components while retaining validation of legacy pages.
- [ ] Review the integrated Preview on desktop and mobile.
- [ ] Verify all legacy URLs and internal anchors after the production build.
- [ ] Switch Pages source from branch root to GitHub Actions only after the integration PR is accepted.
- [ ] Run full portfolio validation and deploy smoke against the exact merge commit.

The live site remains on the existing deployment until all review and acceptance steps pass.



## P0 — trust and content freshness

- [ ] Complete a full review of every flagship repository, including open PRs and release state; record the exact revision checked.
- [x] Make implemented, in-progress, planned, alpha and design-only states explicit in the portfolio language.
- [x] Refresh the E2E metrics in the portfolio overview, project map and GitHub profile source: 20 Todo scenarios, 21 Workboard Vitest tests and 10 Workboard browser scenarios.
- [x] Synchronize the profile README source with the public GitHub profile README.
- [x] Refresh stale CI evidence links where a current successful run was verified; use workflow-history links when an exact current-main run is unavailable.
- [x] Extend the portfolio validator to validate the 12-entry public project registry and add unit tests for exact-SHA CI checking. Full post-merge workflow result is tracked separately.

## P1 — content maintainability

- [x] Define `docs/project-registry.json` as the compact metadata source for all 12 public repositories: category, maturity, purpose, limitations, current main SHA, open PR/issues and verification evidence.
- [ ] Generate or validate repeated project summaries across the landing page, case studies, Now, engineering map and profile README; the registry is currently a canonical audit source, not yet a full HTML content generator.
- [ ] Add a “last verified” field to evidence-heavy case studies.
- [x] Keep project-specific technical detail in source READMEs and use the portfolio for concise summaries.

## P2 — site quality

- [x] Keep automated checks for required HTML pages, duplicate/missing anchors, local navigation, local images, title/description/viewport metadata, SVG accessibility structure and sitemap coverage.
- [x] Add a scheduled read-only check for public repository visibility, default-branch SHA and workflow evidence on the exact current SHA. Release verification remains a separate manual gate.
- [ ] Add repeatable accessibility checks for landmarks, headings, keyboard focus, contrast and image alternatives.
- [ ] Run Lighthouse manually or in CI and publish scores only with date/device/environment and raw reports.
- [ ] Check mobile layout at narrow, medium and desktop widths using browser evidence and at least one real device.

## P3 — publishing workflow

- [ ] Add a preview/review checklist before GitHub Pages publication.
- [x] Keep sitemap and robots consistent with the currently published routes.
- [ ] Add lightweight visual regression only for stable layout components.

**Audit status (18 December 2026):** The public profile was reviewed across 12 repositories; private repositories were excluded. The initial snapshot records main SHAs and verification boundaries. The live checker is scheduled every six hours and can also be started manually; it reports stale source revisions and exact-SHA CI status without mutating repositories.

**Definition of done:** every material claim has verifiable evidence, all navigation works, and the published site reflects actual repository state without implying unverified deployment, client or performance results.


## Repository governance foundation — 19 December 2026

- [x] Move the public repository registry to schema v2 with last-reviewed SHA, maturity, limitations, automation profile and actionable next tasks.
- [x] Add one operating manual for Definition of Done, CI evidence, project lifecycle, PR hygiene, privacy and release gates.
- [x] Add a P0–P3 remediation backlog covering every public repository.
- [x] Add an automation catalogue that separates active checks from proposals.
- [x] Expand the read-only health checker to inspect public inventory, current default branch SHA, exact-SHA workflow state, stale PRs/issues, metadata and branch protection.
- [x] Ensure anonymous public-only discovery happens before detailed repository inspection; if discovery is unavailable, skip detail checks rather than risk inspecting private repositories.
- [x] Add automated tests for exact-SHA workflow selection, stale PR detection, inventory drift, private-repository exclusion and API outage behavior.
- [x] Add a six-hour schedule and manual dispatch with downloadable JSON report and Markdown summary.
- [x] Update portfolio README project counts and remove a link to a private repository from the public site.
- [x] Run the post-merge public health audit and inspect all findings on 20 December 2026; the report contained 0 errors, 14 warnings and 26 informational findings. Remaining metadata and exact-SHA child-check gaps are recorded in the public repository audit.
- [ ] Add generated per-child CI/test evidence for QA Engineering Labs, Application Support Labs and Python Backend Projects.
- [ ] Generate repeated project summaries in landing page, case studies, project map and profile README from the canonical registry.
- [ ] Decide whether to enable branch protection and required status checks on public repositories; this is deliberately not changed automatically.

**Resume rule:** begin at the latest Public repository health workflow report, then work P0 before P1 in docs/REMEDIATION_BACKLOG.md. After each material fix, update the owning repository audit/plan and its next_actions entry in docs/project-registry.json. Do not mark a task complete based only on a successful documentation commit.


## Developer tooling separation — 19 December 2026

- [x] Вынести генератор проектов, шесть шаблонов и AI-инструкции из публичного портфолио в отдельный закрытый toolkit.
- [x] Вынести reusable GitHub Actions в отдельную закрытую библиотеку workflow.
- [x] Оставить CI публичных starter templates автономным, чтобы публичные проекты не зависели от доступа к закрытым reusable workflows.
- [x] Сохранить публичный portfolio как dashboard, реестр, read-only health audit и точку навигации.
- [x] Сделать bootstrapper Engineering Board повторно запускаемым, с чтением только публичного inventory, проверкой полей и без работы с приватными репозиториями.
- [x] Добавить Windows CI-проверку PowerShell-синтаксиса и mock-тесты создания/повторного запуска доски без реальных API-вызовов.
- [x] Создать Engineering Board #2 через GitHub CLI, связать 12 публичных репозиториев и проверить четыре пользовательских поля.
- [x] Подготовить бесплатный локальный синхронизатор открытых issues/PR со строгим публичным discovery, дедупликацией, dry-run, журналом и Windows CI tests.
- [x] Добавить единые метки `priority:p0`–`priority:p3` во все публичные репозитории при первом write-enabled sync и синхронизировать их с полем Priority доски без эвристической классификации.
- [x] Добавить защиту от нескольких конфликтующих priority-меток и локальное состояние для подавления повторных записей.
- [x] Добавить явные `type:bug`, `type:feature`, `type:tech-debt`, `type:documentation`, `type:automation`, `type:research` и `type:qa` метки и синхронизацию с полем Work item kind.
- [x] Добавить детерминированную классификацию новых открытых задач по сильным англо- и русскоязычным сигналам заголовка/описания; при неоднозначности не назначать тип.
- [x] Добавить безопасную миграцию Project Single Select: новые варианты Research/QA добавляются с сохранением ID старых вариантов, а DryRun остаётся без записей.
- [x] Установить ежечасную задачу Windows у владельца и проверить первый реальный sync: 12 публичных репозиториев, 11 элементов уже связаны, 48 priority labels созданы, задача Task Scheduler зарегистрирована. На GitHub Free не настраивать Auto-add для всех репозиториев, так как встроенный лимит — один репозиторий.
- [x] Добавить manifest-based self-updater: задача Windows вызывает стабильный runner, который ежечасно обновляет набор скриптов с публичного main, проверяет версию/целостность набора и использует last-known-good cache при сетевом сбое.
- [x] Добавить ручную команду RUN-PROJECT-SYNC.cmd для обновления и запуска без повторного ZIP.
- [x] Добавить отдельный Engineering Board runbook с командами, правилами разметки, диагностикой и границами безопасности.
- [x] Проверить первый рабочий sync 20 декабря: все 12 публичных репозиториев просканированы, 11 открытых задач уже связаны с доской, для Fluxus-Lima-Excel.CSV#2 добавлены `type:research` и `Work item kind=Research`; конфликтов нет, метка дополнительно подтверждена read-back через GitHub.
- [x] Перевести установленную локальную задачу на стабильный run_project_sync.ps1; фактический запуск 20 декабря подтвердил загрузку актуального релиза через self-updater.
- [x] Добавить агрегированный CI failure reporter: раз в 6 часов проверяет exact-main SHA всех публичных репозиториев и создаёт/обновляет одну issue только в portfolio; PR/stale failures игнорируются, автозакрытия нет.
- [ ] Подключать общие workflow к существующим проектам по одному, после сравнения матриц ОС, сервисов, deployment и artifact requirements.
- [ ] Закрепить release-critical workflow по проверенному commit SHA или контролируемому release tag после первого rollout.

**Resume rule:** доска уже запущена и синхронизируется. Продолжать с последнего отчёта Public repository health и актуального состояния Engineering Board; затем улучшать CI каждого публичного проекта отдельно, не заменяя project-specific конфигурации массово.


## Public software repository governance baseline — 19 December 2026

- [x] Confirm all 12 public repositories retain a project-specific AGENTS.md; private repositories were excluded from discovery and edits.
- [x] Fill missing contributor guidance, security policy, Copilot instructions, PR templates and issue forms across public software repositories.
- [x] Tailor guidance for each domain: frontend/E2E, backend/AI, support diagnostics, QA, analytics, ERP/ETL, marketplace staging and webhook reliability.
- [x] Preserve lean profile-repository governance without adding software-project templates to the profile README repository.
- [x] Confirm relevant push-triggered CI remains green for documentation-only governance changes where workflows run.
- [x] Create and validate Engineering Board #2 and link all 12 public repositories. Native GitHub Auto-add is intentionally not used: the GitHub Free limit is one repository, while the hourly public-only sync covers all 12.
- [x] Review all 12 public repositories' current main SHA and child-workflow evidence on 20 December 2026; current-main root workflows pass, while stale child targets and their source/workflow diffs are recorded in the public repository audit.

**Resume rule:** continue from the latest public repository health report. Do not treat documentation-only CI success as proof that child application suites were retested; use each project's own workflow on its current main SHA.


## blvxx Payment Integration Assurance paid-pilot validation — 21 December 2026

- [x] Package the FinTech QA lab as a separate public service page: https://blvxx.github.io/portfolio/integration-qa.html.
- [x] Define a €99 introductory pilot: one authorised sandbox integration, one critical flow, up to 8 scenarios, a written evidence-backed report and 30-minute handover; state target turnaround and exclusions.
- [x] Add an executable synthetic webhook replay → 503/retry → ledger mismatch scenario with JSON/Markdown report generation.
- [x] Verify current FinTech code on main SHA `8673bec684444a67840a37d5f046b1b64029c84f`: run [50749916775](https://github.com/blvxx/qa-engineering-labs/actions/runs/50749916775) passed 23 API tests, 2 UI E2E tests and all three CI jobs; report artifact was uploaded.
- [x] Record documentation-only follow-up on QA main SHA `9b6a149082103b5bb70ae959128bfa3e7496f16c`; QA inventory integrity run [50750664871](https://github.com/blvxx/qa-engineering-labs/actions/runs/50750664871) passed.
- [ ] Contact 15–20 qualified integration agencies and SaaS products with individually tailored offers; do not send mass generic mail.
- [ ] Convert at least one interested lead into a paid pilot, execute only in a client-authorised sandbox and capture the outcome.
- [ ] Obtain written client permission before publishing any anonymised findings or testimonials.

**Status:** service materials and CI evidence are ready; actual buyer demand and payment are unvalidated. Keep the synthetic example clearly separate from client results.


## Fintech QA product roadmap — 21 December 2026

- [x] Create a dedicated product roadmap covering positioning, ICP, competitor benchmark, trust/security gates, delivery method, report format, technical milestones, commercial validation and maturity gates.
- [ ] Execute the roadmap in priority order; do not treat planned features, provider support or commercial outcomes as implemented.
- [ ] Revisit demand, delivery economics and competitor positioning using actual discovery conversations and paid-pilot evidence.

The detailed source of truth is [docs/FINTECH_QA_PRODUCT_ROADMAP_RU.md](FINTECH_QA_PRODUCT_ROADMAP_RU.md). The roadmap complements this portfolio-wide engineering plan; the general remediation backlog remains separate.


## Retire the old standalone portfolio pages — 23 December 2026

- [x] Make React + Vite the only published homepage.
- [x] Move the former project case-study content into the React Case Studies section.
- [x] Replace old page links in project cards and client-service navigation with React homepage anchors.
- [x] Stop copying retired Now, Journal, old Case Studies, Engineering Map, CI Status and legacy website-development pages into `dist/`.
- [x] Remove the retired standalone portfolio HTML files from the repository.
- [x] Keep the current Integration QA, payment checklist and security/data-handling pages as supporting service resources.
- [x] Update sitemap, validator, CI output guards and README to describe the actual published routes.
- [ ] Review the final site on desktop and a real mobile device.
