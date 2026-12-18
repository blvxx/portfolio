<div align="center">

<img src="./assets/ae86-violet-night.webp" width="100%" alt="Cinematic white Japanese 1980s hatchback beneath a violet moon and cherry blossoms, reflected on a wet mountain road">

</div>

**Backend · QA · Data Engineering · Reliability**

Разрабатываю инженерные инструменты и воспроизводимые системы: проверяю надёжность API и webhook-интеграций, строю ETL и аналитические контуры, автоматизирую тестирование и расследование инцидентов.

<p align="center">
  <a href="https://blvxx.github.io/portfolio/"><strong>Инженерное портфолио</strong></a>
  ·
  <a href="https://blvxx.github.io/portfolio/case-studies.html"><strong>Технические разборы</strong></a>
  ·
  <a href="https://blvxx.github.io/portfolio/engineering-map.html"><strong>Карта проектов</strong></a>
  ·
  <a href="https://github.com/blvxx?tab=repositories"><strong>Все репозитории</strong></a>
</p>

<!-- PROFILE_CARD_START -->
<!-- Approved original 400x400 visual card. Add at assets/profile-card.webp without cropping or resizing. -->
<!-- PROFILE_CARD_END -->

<p align="center">
  <img src="./assets/tech-stack.svg" width="100%" alt="Python, FastAPI, SQL, PostgreSQL, pytest, Playwright, Docker and GitHub Actions">
</p>

## Избранные проекты

| Приоритет | Проект | Что можно проверить |
|---|---|---|
| **01 · Flagship** | [HookStorm](https://github.com/blvxx/HookStorm) | Python CLI для тестирования webhook receiver: retries, дубликаты, порядок событий, подписи, потеря подтверждения, проверка бизнес-состояния, HTML/JSON/JUnit, SQLite history, pytest plugin, GitHub Actions и MCP. Исходная версия в main — 0.1.0a5; последняя опубликованная GitHub alpha — [v0.1.0a4](https://github.com/blvxx/HookStorm/releases/tag/v0.1.0a4). |
| **02 · Data Engineering** | [SmartStock ERP Analytics](https://github.com/blvxx/SmartStock-ERP-Analytics) | Полный демонстрационный pipeline в стиле 1С: CSV → Python ETL → контроль качества → SQLite/PostgreSQL → SQL-витрины → Streamlit. Архив исходников с SHA-256, replay detection, checkpoints, ABC/XYZ, закупки и forecasting с rolling backtesting. |
| **03 · Quality Engineering** | [QA Engineering Labs](https://github.com/blvxx/qa-engineering-labs) | Набор исполняемых QA-проектов: 62 API automation теста, 31 Booking API тест, 24 Playwright checkout-сценария, FinTech Payment/Ledger sandbox и PostgreSQL/Airflow DWH data-quality pipeline. |
| **04 · Backend Systems** | [Python Backend Projects](https://github.com/blvxx/python-backend-projects) | Telegram Business Assistant с PostgreSQL, Redis, идемпотентной обработкой и transactional outbox; AI Support Triage с retrieval, проверкой evidence и human review; детерминированный FastAPI-прототип AI Business Assistant. |
| **05 · Marketplace Operations** | [WB Operations Intelligence](https://github.com/blvxx/WB-Operations-Intelligence) | Локальный MVP: CSV ingestion, SQLite, Streamlit/FastAPI, сверка складских движений и read-only WB API. Raw API pages сохраняются в SQLite staging с SHA-256 deduplication и provenance; нормализация в канонические таблицы и scheduled sync — следующий этап. |
| **06 · E-commerce Data Quality** | [Fluxus Lima](https://github.com/blvxx/Fluxus-Lima-Excel.CSV) | Локальный CLI и web UI для аудита CSV/XLSX-каталогов, сравнения выгрузок, проверки шаблонов Wildberries/Ozon, пользовательских правил, безопасного preview-first исправления и отчётов. Alpha; без подключения к кабинетам продавцов. |
| **07 · Support Engineering** | [Application Support Labs](https://github.com/blvxx/application-support-labs) | L2 incident investigation, JSONL log triage, request-ID correlation, p95/5xx metrics, read-only SQL, Linux/Windows runbooks, Help Desk и синтетические incident simulations. |
| **08 · Browser Automation** | [E2E Automation](https://github.com/blvxx/E2E-Automation) | Playwright regression: 20 Todo-сценариев × 3 браузера (60 browser executions) и Workboard: 21 Vitest domain tests + 10 Playwright-сценариев × 3 браузера (30 browser executions), TypeScript checks, accessibility и HTTP-security regressions. |
| **09 · Analytics** | [Data Analytics & Dashboards](https://github.com/blvxx/Data-Analytics-Projects-Dashboards) | Пять кейсов на UCI/World Bank и синтетических данных; Python, SQL, pandas, DuckDB, PostgreSQL, интерактивные dashboards, scheduled refresh и freshness manifest. Последний полный Docker pipeline: 17.12.2026. |

## Инженерные направления

| Направление | Практический инструментарий |
|---|---|
| Backend & integrations | Python, FastAPI, HTTP/REST, webhooks, OpenAPI, aiogram, Redis, PostgreSQL |
| Quality engineering | pytest, Playwright, API/contract/integration/regression testing, test design, CI |
| Data engineering & analytics | SQL, pandas, DuckDB, ETL, data quality, reconciliation, forecasting |
| Support & operations | Linux, Windows, PowerShell, systemd, logs, request tracing, RCA, runbooks |
| Delivery & reliability | Docker Compose, GitHub Actions, idempotency, retries, observability, reports |

## Архитектура и технические разборы

- [HookStorm — webhook test lifecycle](https://github.com/blvxx/HookStorm/blob/main/docs/webhook-test-lifecycle.svg)
- [SmartStock — analytics pipeline](https://github.com/blvxx/SmartStock-ERP-Analytics/blob/main/docs/analytics-pipeline.svg)
- [QA — quality gates](https://github.com/blvxx/qa-engineering-labs/blob/main/docs/qa-quality-gates.svg)
- [Application Support — incident investigation](https://github.com/blvxx/application-support-labs/blob/main/docs/incident-investigation-flow.svg)
- [Engineering Case Studies](https://blvxx.github.io/portfolio/case-studies.html) — архитектура, решения, доказательства и ограничения шести инженерных направлений.

## Другие проекты

- [Input Assistant](https://github.com/blvxx/Input-Assistant) — userscript для последовательного ввода текста с поддержкой составных emoji, maxlength и Chromium regression tests.
- [Web Development & SMM Services](https://blvxx.github.io/Web-Development-Services/) — отдельная клиентская витрина сайтов и digital-услуг.

## Принципы и прозрачность

- В первую очередь показываю исходный код, тесты, инструкции и воспроизводимые сценарии.
- Синтетические данные и учебные стенды явно обозначаются и не выдаются за коммерческие внедрения.
- Статусы CI и релизов не смешиваются: версия в исходниках не считается опубликованным релизом.
- Проекты Wildberries, 1С и AI не представляются как live-интеграции без подключённого аккаунта и подтверждённого запуска.
- Ограничения, допущения и неподтверждённые проверки описываются рядом с результатами.

## Связь

[Email](mailto:blvx8x@gmail.com) · [Telegram](https://t.me/blvlxx) · [GitHub](https://github.com/blvxx)
