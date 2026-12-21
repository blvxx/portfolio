# blvxx — Independent Engineering

**Build · Investigate · Test · Automate**

Инженерная лаборатория Артёма Калинина: инструменты надёжности интеграций, backend-системы, автоматизация QA, ETL, аналитика данных и support engineering. В центре — проекты, которые можно открыть, запустить, проверить по исходникам и тестам.

**[Открыть инженерную лабораторию](https://blvxx.github.io/portfolio/)** · **[Payment Integration Assurance pilot](https://blvxx.github.io/portfolio/integration-qa.html)** · **[Payment Integration Assurance — русский](https://blvxx.github.io/portfolio/integration-qa-ru.html)** · **[Now / Текущая работа](https://blvxx.github.io/portfolio/now.html)** · **[Engineering Journal](https://blvxx.github.io/portfolio/journal.html)** · **[Engineering Case Studies](https://blvxx.github.io/portfolio/case-studies.html)** · **[Engineering System Map](https://blvxx.github.io/portfolio/engineering-map.html)** · [GitHub profile](https://github.com/blvxx) · [Public project registry](docs/project-registry.json) · [Registry check workflow](https://github.com/blvxx/portfolio/actions/workflows/project-registry.yml)

<!-- PROFILE_CARD_START -->
<!-- Approved original 400x400 visual card. Add at assets/profile-card.webp without cropping or resizing. -->
<!-- PROFILE_CARD_END -->

## Сильнейшие проекты

Сначала — наиболее глубокие и проверяемые реализации. Концепты, локальные прототипы и проекты на синтетических данных явно отделены от опубликованных продуктов и live-систем.

| # | Проект | Инженерная ценность и доказательства |
|---|---|---|
| **01** | [HookStorm](https://github.com/blvxx/HookStorm) · [Case study](https://blvxx.github.io/portfolio/case-studies.html#hookstorm) | Flagship Python CLI для проверки webhook reliability: retries, duplicates, ordering, signatures, fault injection, ambiguous acknowledgements, read-only business-state verification, HTML/JSON/JUnit, SQLite history, pytest plugin, GitHub Actions и MCP. В main — 0.1.0a5; последний опубликованный GitHub alpha — [v0.1.0a4](https://github.com/blvxx/HookStorm/releases/tag/v0.1.0a4). PyPI-публикация пока не включена. |
| **02** | [SmartStock ERP Analytics](https://github.com/blvxx/SmartStock-ERP-Analytics) · [Case study](https://blvxx.github.io/portfolio/case-studies.html#smartstock) | End-to-end ERP analytics: синтетические 1C-style CSV exports, Python ETL, data-quality gates, SHA-256 source archive, replay detection, checkpoints, SQLite/PostgreSQL, SQL marts, ABC/XYZ, procurement planning, rolling forecast backtesting и Streamlit. |
| **03** | [QA Engineering Labs](https://github.com/blvxx/qa-engineering-labs) · [Case study](https://blvxx.github.io/portfolio/case-studies.html#qa) | Набор исполняемых QA-кейсов: Python API Automation (40 детерминированных + 27 opt-in live-проверок), Booking API (31 тест), Checkout Regression (24 Playwright-сценария), FinTech Payment/Ledger integration sandbox и DWH Data Quality с PostgreSQL/Airflow. |
| **04** | [Python Backend Projects](https://github.com/blvxx/python-backend-projects) · [Case study](https://blvxx.github.io/portfolio/case-studies.html#backend) | Telegram Business Assistant с PostgreSQL/Redis, идемпотентностью, transactional outbox и worker; AI Support Triage с проверкой источников и human approval; SME AI Business Assistant с deterministic FastAPI prototype и tenant-scoped synthetic data. Shared Telegram profile проверен в CI, но не развёрнут на публичном хосте. |
| **05** | [Fluxus Lima](https://github.com/blvxx/Fluxus-Lima-Excel.CSV) | Local-first продукт для контроля качества Excel/CSV-каталогов: аудит SKU/баркодов/цен/остатков, сравнение выгрузок, preflight XLSX-шаблонов Wildberries/Ozon, TOML-правила, локальный web UI и preview-first корректировки. Alpha; не подключается к кабинетам продавцов. |
| **06** | [WB Operations Intelligence](https://github.com/blvxx/WB-Operations-Intelligence) · [Case study](https://blvxx.github.io/portfolio/case-studies.html#wbops) | Local-first MVP: нормализованный CSV import, строгая data validation, SQLite, KPI, stock-cover signals, ledger reconciliation, Streamlit/FastAPI и read-only WB API exports. Raw API staging ограничен по объёму, очищает payload от секретов, дедуплицирует по стабильной идентичности страницы (source/request/items), хранит UTC provenance; сверка разделяет status и reconciliation_passed. CI: [182 pytest-теста в каждом job Python 3.11/3.12 + 6 Windows backup-тестов](https://github.com/blvxx/WB-Operations-Intelligence/actions/runs/50516560267). Нормализация в канонические таблицы и расписание WB sync ещё не реализованы. |
| **07** | [Application Support Labs](https://github.com/blvxx/application-support-labs) · [Case study](https://blvxx.github.io/portfolio/case-studies.html#support) | Runnable L2 support labs: JSONL log triage, correlation IDs, p95/HTTP 5xx, PostgreSQL read-only diagnostics, RCA, Linux/Windows troubleshooting, runbooks, Help Desk и incident simulations. |
| **08** | [E2E Automation](https://github.com/blvxx/E2E-Automation) | Playwright UI regression: 20 Todo-сценариев × 3 браузера (60 успешных запусков), Workboard SPA: 21 Vitest test и 10 сценариев × 3 браузера (30 успешных запусков), npm lockfiles, XSS-as-text, keyboard focus/accessibility и HTTP regression. |
| **09** | [Data Analytics & Dashboards](https://github.com/blvxx/Data-Analytics-Projects-Dashboards) | Пять аналитических кейсов на открытых и синтетических данных: Marketing, E-commerce, CIS Macro, Customer Retention и Subscription Revenue. Python, SQL, pandas, DuckDB, PostgreSQL, Plotly; [35 pytest tests в текущем CI](https://github.com/blvxx/Data-Analytics-Projects-Dashboards/actions/runs/50516437586), ежемесячный source refresh, явный allowlist агрегатных публичных отчётов, SQL/Python reconciliation и `data-refresh.json` со временем сборки, Git SHA и перечнем источников. |

## Инженерные компетенции

- **Backend & integrations:** Python, FastAPI, REST, HTTP, OpenAPI, webhooks, aiogram, PostgreSQL, Redis.
- **Quality engineering:** pytest, Playwright, API/contract/integration/regression testing, test design, CI quality gates.
- **Data engineering:** SQL, ETL, pandas, DuckDB, data validation, reconciliation, forecasting, analytical marts.
- **Support & operations:** Linux, Windows, PowerShell, systemd, Nginx, DNS, TLS, log analysis, incident response, RCA.
- **Reliability:** idempotency, retries, fault injection, observability, runbooks, reproducible environments.

## Карта инженерной системы

- [Engineering System Map](https://blvxx.github.io/portfolio/engineering-map.html) — шесть направлений, общий инженерный цикл и ссылки на исходники, CI и ограничения.
- [Engineering Case Studies](https://blvxx.github.io/portfolio/case-studies.html) — разборы HookStorm, SmartStock, WB Operations, QA Engineering, Application Support L2 и Python Backend Systems.
- [Engineering Journal](https://blvxx.github.io/portfolio/journal.html) — изменения и подтверждённые результаты.
- [Now](https://blvxx.github.io/portfolio/now.html) — текущий фокус и следующие шаги.

## Архитектурные схемы

- [HookStorm — webhook test lifecycle](https://github.com/blvxx/HookStorm/blob/main/docs/webhook-test-lifecycle.svg)
- [SmartStock — analytics pipeline](https://github.com/blvxx/SmartStock-ERP-Analytics/blob/main/docs/analytics-pipeline.svg)
- [WB Operations — data pipeline](https://github.com/blvxx/WB-Operations-Intelligence/blob/main/docs/operations-pipeline.svg)
- [QA — quality gates](https://github.com/blvxx/qa-engineering-labs/blob/main/docs/qa-quality-gates.svg)
- [Application Support — incident investigation](https://github.com/blvxx/application-support-labs/blob/main/docs/incident-investigation-flow.svg)

## Другие направления

[Web Development & SMM Services](https://blvxx.github.io/Web-Development-Services/) — отдельная клиентская витрина сайтов, редизайна, доработок и digital-услуг; не смешивается с инженерной лабораторией.

## Структура репозитория

- index.html — главная страница Independent Engineering.
- now.html — текущая работа, подтверждённый прогресс и следующие шаги.
- journal.html — журнал изменений со ссылками на commits и CI.
- case-studies.html — подробные инженерные разборы.
- engineering-map.html — карта направлений и исходников.
- integration-qa.html — английская клиентская страница услуги blvxx Payment Integration Assurance с фиксированным пилотным объёмом и ограничениями.
- integration-qa-ru.html — русскоязычная версия страницы для клиентов СНГ.
- payment-integration-checklist.html / payment-integration-checklist-ru.html — бесплатный печатный чек-лист релизной проверки платёжной интеграции.
- docs/SALES_LAUNCH_CHECKLIST.md и docs/SALES_READINESS_AUDIT_2026-12-21.md — текущая проверка готовности к первому коммерческому пилоту.
- [Security & Data Handling (EN)](security-data-handling.html) / [Безопасность и обработка данных (RU)](security-data-handling-ru.html) — публичные границы данных, доступа, передачи и удаления.
- [Client Data Handling Runbook](docs/CLIENT_DATA_HANDLING_RUNBOOK.md) и [Security Readiness Checklist EN](docs/SECURITY_READINESS_CHECKLIST.md) · [Чек-лист безопасности RU](docs/SECURITY_READINESS_CHECKLIST_RU.md) — обязательные проверки до приёма клиентских данных.
- docs/CROSS_BORDER_SALES_CHECKLIST.md — проверка договора, налогов, банковского маршрута и санкционных ограничений для трансграничной сделки.
- docs/CLIENT_REPORT_TEMPLATE.md / docs/CLIENT_REPORT_TEMPLATE_RU.md и docs/PILOT_EXECUTION_RUNBOOK.md — шаблоны отчёта на EN/RU и регламент выполнения.
- docs/SALES_KIT.md, docs/CLIENT_INTAKE.md / docs/CLIENT_INTAKE_RU.md, docs/PILOT_SOW_TEMPLATE.md / docs/PILOT_SOW_TEMPLATE_RU.md, docs/CLIENT_REPORT_TEMPLATE.md / docs/CLIENT_REPORT_TEMPLATE_RU.md — комплект материалов для первого пилота на EN/RU.
- [Дорожная карта Fintech QA](docs/FINTECH_QA_PRODUCT_ROADMAP_RU.md) — стратегия, этапы, критерии готовности, конкурентный обзор и коммерческая валидация.
- docs/PRODUCT_POSITIONING.md и docs/GO_TO_MARKET_30_DAYS.md — позиционирование, лестница продукта и план проверки спроса.
- docs/CIS_PROSPECTS.md и docs/cis-prospect-pipeline.csv — реестр и рабочая воронка потенциальных партнёров вне РФ.
- docs/OUTREACH_PLAYBOOK.md — permission-based outreach и шаблон сообщения после согласия.
- github-profile-readme.md — синхронизируемый исходник профильного README.
- docs/ — roadmap, визуальная система и инструкции публикации.

## Инженерный процесс

- [Engineering Board](docs/GITHUB_PROJECT_BOARD.md) — общая доска задач для публичных репозиториев и её безопасная настройка.
- [Операционная модель репозиториев](docs/REPOSITORY_OPERATING_SYSTEM.md) — правила работы, CI/evidence и Definition of Done.
- [План устранения проблем](docs/REMEDIATION_BACKLOG.md) — приоритеты P0–P3 для всех публичных репозиториев.
- [Каталог автоматизации](docs/AUTOMATION_CATALOG.md) — действующие и следующие уровни автоматизации.
- [Реестр публичных проектов](docs/project-registry.json) — зрелость, ограничения, последние ревизии и следующие действия.
- [Автоматический health audit](https://github.com/blvxx/portfolio/actions/workflows/project-registry.yml) — проверка публичных репозиториев, exact-SHA CI, устаревших PR и GitHub metadata.

Health audit запускается каждые шесть часов и вручную. Он только читает GitHub и сохраняет Markdown summary и JSON-отчёт; PR, ветки, разрешения и код не изменяет.

## Управление репозиториями и автоматизация

- [Операционная модель репозиториев](docs/REPOSITORY_OPERATING_SYSTEM.md) — правила работы, CI/evidence и Definition of Done.
- [План устранения проблем](docs/REMEDIATION_BACKLOG.md) — приоритеты P0–P3 для всех публичных репозиториев.
- [Каталог автоматизации](docs/AUTOMATION_CATALOG.md) — действующие и следующие уровни автоматизации.
- [Реестр публичных проектов](docs/project-registry.json) — зрелость, ограничения, последние ревизии и следующие действия.
- [Автоматический health audit](https://github.com/blvxx/portfolio/actions/workflows/project-registry.yml) — проверка публичных репозиториев, exact-SHA CI, устаревших PR и GitHub metadata.

Health audit запускается каждые шесть часов и вручную. Он только читает GitHub и сохраняет Markdown summary и JSON-отчёт; PR, ветки, разрешения и код не изменяет.

## Проверка портфолио

Для локальной проверки обязательных разделов, уникальности ID, внутренних якорей и alt-текста:

```bash
python scripts/validate_portfolio.py
```

GitHub Actions запускает валидатор при изменениях главной страницы, самого валидатора или workflow. Проверка не заменяет ручной просмотр адаптивности и внешних ссылок.

## Прозрачность

Учебные лаборатории, симуляции и synthetic datasets обозначены в канонических репозиториях. Успешные тесты доказывают только поведение в соответствующих тестовых окружениях. Проектные прототипы не выдаются за коммерческие внедрения; live-интеграции с 1С, Wildberries, банками и внешними AI-моделями заявляются только после фактического подключения и проверки.

---

**Артём Калинин** · [GitHub](https://github.com/blvxx) · [Email](mailto:blvx8x@gmail.com) · [Telegram](https://t.me/blvlxx)
