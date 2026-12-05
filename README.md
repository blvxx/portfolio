# blvxx — Independent Engineering

**Build · Investigate · Test · Automate**

Личная инженерная лаборатория Артёма Калинина. Здесь развиваются собственные инструменты, исследуются надёжность интеграций, качество программных систем, автоматизация, backend и аналитика данных. Главный принцип — превращать идеи в понятные, воспроизводимые и проверяемые решения.

**[Открыть инженерную лабораторию](https://blvxx.github.io/portfolio/)** · **[Now / Текущая работа](https://blvxx.github.io/portfolio/now.html)** · **[Engineering Journal](https://blvxx.github.io/portfolio/journal.html)** · **[Engineering Case Studies](https://blvxx.github.io/portfolio/case-studies.html)** · **[Engineering System Map](https://blvxx.github.io/portfolio/engineering-map.html)** · [GitHub profile](https://github.com/blvxx)

<!-- PROFILE_CARD_START -->
<!-- Approved original 400x400 visual card. Add at assets/profile-card.webp without cropping or resizing. -->
<!-- PROFILE_CARD_END -->

## Инженерный инструментарий

- **Support & operations:** Windows, Linux, Active Directory, PowerShell, systemd, Nginx, DNS, TLS, TCP/IP, ticket triage, escalation, RCA, runbooks.
- **API & integrations:** HTTP, REST API, Postman, OpenAPI, webhooks, request tracing.
- **QA & testing:** API, integration and regression testing, pytest, Playwright, test design, CI.
- **Python & backend:** Python, FastAPI, Bash, GitHub Actions, PostgreSQL, SQLite, Redis.
- **Data:** SQL, pandas, DuckDB, Excel, Google Sheets, validation and reconciliation.

## Проекты и исследовательские направления

| Репозиторий | Что можно проверить |
|---|---|
| [HookStorm](https://github.com/blvxx/HookStorm) | Webhook reliability testing CLI; [последний опубликованный alpha — 0.1.0a4; 0.1.0a5 подготовлен в main, публикация ещё не выполнена](https://github.com/blvxx/HookStorm/releases/tag/v0.1.0a4) |
| [python-backend-projects](https://github.com/blvxx/python-backend-projects) | FastAPI, Telegram integrations, PostgreSQL, Redis и automation |
| [qa-engineering-labs](https://github.com/blvxx/qa-engineering-labs) | API, checkout, FinTech, DWH/data-quality, test strategy и evidence |
| [E2E-Automation](https://github.com/blvxx/E2E-Automation) | Playwright, Workboard SPA, Vitest и browser regression |
| [SmartStock-ERP-Analytics](https://github.com/blvxx/SmartStock-ERP-Analytics) | 1C-inspired ETL, inventory analytics, forecasting и Streamlit |
| [Data-Analytics-Projects-Dashboards](https://github.com/blvxx/Data-Analytics-Projects-Dashboards) | Marketing, E-commerce, CIS Macro, Customer Retention и Subscription Revenue |
| [application-support-labs](https://github.com/blvxx/application-support-labs) | Help Desk casebook, Windows/Linux diagnostics, incident investigation, SQL, runbooks и log triage |
| [Fluxus-Lima-Excel.CSV](https://github.com/blvxx/Fluxus-Lima-Excel.CSV) | CSV/XLSX catalog audit, comparison и template preflight |

## Карта инженерной системы\n\n- [Engineering System Map](https://blvxx.github.io/portfolio/engineering-map.html) — общий цикл, пять направлений и индекс исходников, CI и ограничений.\n\n## Инженерные разборы

- [HookStorm — надёжность webhook-интеграций](https://blvxx.github.io/portfolio/case-studies.html#hookstorm)
- [SmartStock — воспроизводимая ERP-аналитика](https://blvxx.github.io/portfolio/case-studies.html#smartstock)
- [QA Engineering Labs — риск-ориентированное тестирование](https://blvxx.github.io/portfolio/case-studies.html#qa)
- [Application Support L2 — incident investigation](https://blvxx.github.io/portfolio/case-studies.html#support)
- [Python Backend Systems — Telegram outbox и AI triage](https://blvxx.github.io/portfolio/case-studies.html#backend)

## Архитектурные схемы

- [Application Support — incident investigation](https://github.com/blvxx/application-support-labs/blob/main/docs/incident-investigation-flow.svg)
- [QA — quality gates](https://github.com/blvxx/qa-engineering-labs/blob/main/docs/qa-quality-gates.svg)
- [SmartStock — analytics pipeline](https://github.com/blvxx/SmartStock-ERP-Analytics/blob/main/docs/analytics-pipeline.svg)
- [HookStorm — webhook test lifecycle](https://github.com/blvxx/HookStorm/blob/main/docs/webhook-test-lifecycle.svg)

## Другое направление

[Web Development & SMM Services](https://blvxx.github.io/Web-Development-Services/) — клиентская витрина сайтов, редизайна, доработок и digital-услуг. Она отделена от инженерных материалов.

## Содержимое репозитория

- `index.html` — главная страница Independent Engineering.
- `now.html` — текущий фокус, подтверждённый прогресс и следующие шаги.
- `journal.html` — хронология изменений и проверок со ссылками на коммиты и CI.
- `engineering/index.html` — совместимый старый маршрут.
- `404.html`, `robots.txt`, `sitemap.xml` — страницы и настройки сайта.
- `github-profile-readme.md` — синхронизируемый исходник профильного README.
- `docs/publish-github-profile-readme.md` — инструкция по публикации профильного README.
- `docs/README-visual-system.md` — план единой визуальной системы README и графических материалов.
- `docs/portfolio-roadmap.md` — приоритеты развития инженерной лаборатории и следующие этапы.



## Проверка портфолио

Для локальной проверки обязательных разделов, уникальности ID, внутренних якорей и наличия alt-текста у изображений:

```bash
python scripts/validate_portfolio.py
```

GitHub Actions запускает эту проверку при изменении `index.html`, валидатора или самого workflow. Проверка не подменяет ручной просмотр адаптивности и внешних ссылок.

## Прозрачность

Учебные лаборатории и симуляции обозначены в своих канонических репозиториях. Синтетические инциденты, клиенты, платежи и данные не выдаются за коммерческие внедрения или production-опыт. Результаты тестов относятся только к указанным тестовым наборам и окружениям.

---

[Портфолио](https://blvxx.github.io/portfolio/) · [GitHub profile](https://github.com/blvxx) · [Client services](https://blvxx.github.io/Web-Development-Services/)
