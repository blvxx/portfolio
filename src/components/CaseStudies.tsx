import { ArrowUpRight, Github, Play, ShieldCheck, AlertTriangle } from 'lucide-react';
import { Reveal } from './Projects';
import { portfolioImages } from '../assets/portfolio-images';

type Language = 'ru' | 'en';
type Localized = Record<Language, string>;

interface Proof {
  status: 'success' | 'warning' | 'info';
  title: Localized;
  note: Localized;
  href: string;
}

interface CaseStudy {
  id: string;
  number: string;
  name: string;
  category: string;
  status: Localized;
  summary: Localized;
  challenge: Localized;
  solution: Localized;
  architecture: Localized[];
  outputs: Localized[];
  boundaries: Localized[];
  stack: string[];
  repo: string;
  demo?: string;
  evidence: Proof[];
  illustration: string;
  cover?: { src: string; alt: Localized };
  featured?: boolean;
  screenshots?: { src: string; alt: Localized; caption: Localized }[];
}

const caseStudies: CaseStudy[] = [
  {
    id: 'fluxus',
    number: '01',
    name: 'Fluxus Lima',
    category: 'DATA QUALITY / LOCAL DESKTOP',
    status: { ru: 'Alpha · локальный инструмент', en: 'Alpha · local-first tool' },
    summary: {
      ru: 'Проверка качества товарных каталогов до импорта: от CSV/XLSX-аудита до сравнения версий и предварительной проверки структуры шаблона.',
      en: 'Product-catalog quality checks before import: from CSV/XLSX audits to snapshot comparison and marketplace-template preflight.',
    },
    challenge: {
      ru: 'Ошибки в SKU, штрихкодах, ценах, остатках и структуре листов часто обнаруживаются слишком поздно — после передачи данных в рабочую систему.',
      en: 'SKU, barcode, price, stock and worksheet-structure problems are often discovered too late, after data has reached an operational system.',
    },
    solution: {
      ru: 'Локальный Python-инструмент с едиными правилами валидации, сравнением снимков и режимом предпросмотра исправлений. Исправленная версия сохраняется отдельно; исходник не перезаписывается.',
      en: 'A local Python tool with shared validation rules, snapshot comparison and preview-first corrections. Corrected output is saved separately; the source is never overwritten.',
    },
    architecture: [
      { ru: 'CSV / XLSX', en: 'CSV / XLSX' },
      { ru: 'Парсер и нормализация заголовков', en: 'Parser and header mapping' },
      { ru: 'TOML-правила и проверки', en: 'TOML rules and validation' },
      { ru: 'Аудит / сравнение / preflight', en: 'Audit / compare / preflight' },
      { ru: 'HTML / JSON / Markdown отчёт', en: 'HTML / JSON / Markdown report' },
    ],
    outputs: [
      { ru: 'Четыре воспроизводимых demo-сценария: аудит, сравнение, совпадающий и намеренно сломанный XLSX-шаблон.', en: 'Four repeatable demo scenarios: audit, comparison, matching XLSX template and intentionally mismatched template.' },
      { ru: 'Локальный web UI и CLI; отчёты не копируют значения товарных ячеек в обычный режим.', en: 'Local web UI and CLI; ordinary reports do not copy product-cell values.' },
      { ru: 'Предпросмотр точечных исправлений с повторным аудитом отдельного результата.', en: 'Preview exact corrections and re-audit the separate output.' },
    ],
    boundaries: [
      { ru: 'Нет подключения к кабинетам продавцов и автоматической загрузки товаров.', en: 'No seller-account connection or automatic product upload.' },
      { ru: 'Preflight проверяет структуру переданного шаблона, но не является официальным валидатором Wildberries/Ozon.', en: 'Preflight checks the supplied template structure; it is not an official Wildberries/Ozon validator.' },
      { ru: 'Нативные desktop-сборки unsigned; чистая установка и доставка обновлений ещё требуют acceptance.', en: 'Native desktop bundles are unsigned; clean-machine install and update delivery still need acceptance.' },
    ],
    stack: ['Python', 'CSV / XLSX', 'Local UI', 'TOML', 'pytest'],
    repo: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV',
    demo: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV/blob/main/docs/DEMO_WALKTHROUGH_RU.md',
    evidence: [
      {
        status: 'success',
        title: { ru: 'CI matrix + Windows demo · passed', en: 'CI matrix + Windows demo · passed' },
        note: { ru: '22.12.2026 · main b05481b · Python 3.11–3.14', en: '22 Dec 2026 · main b05481b · Python 3.11–3.14' },
        href: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/51087078176',
      },
      {
        status: 'success',
        title: { ru: 'Chromium Browser E2E · passed', en: 'Chromium Browser E2E · passed' },
        note: { ru: '22.12.2026 · тот же main SHA b05481b', en: '22 Dec 2026 · same main SHA b05481b' },
        href: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/51087078117',
      },
    ],
    illustration: '/portfolio/assets/project-fluxus.svg',
    cover: {
      src: portfolioImages.caseStudies.fluxus,
      alt: { ru: 'Обложка кейса Fluxus Lima: качество товарного каталога.', en: 'Fluxus Lima case cover: product catalog quality.' },
    },
    screenshots: [
      {
        src: portfolioImages.caseStudyEvidence.fluxusPlaywrightReport,
        alt: { ru: 'Настоящий HTML-отчёт Playwright по интерфейсу Fluxus Lima: восемь успешных браузерных тестов.', en: 'Actual Fluxus Lima Playwright HTML report showing eight passing browser tests.' },
        caption: { ru: 'Browser E2E · 8 passed · 0 failed · main b05481b', en: 'Browser E2E · 8 passed · 0 failed · main b05481b' },
      },
    ],
    featured: true,
  },
  {
    id: 'hookstorm',
    number: '02',
    name: 'HookStorm',
    category: 'WEBHOOK RELIABILITY / FAULT INJECTION',
    status: { ru: 'Alpha · source 0.1.0a5', en: 'Alpha · source 0.1.0a5' },
    summary: {
      ru: 'CLI и локальная браузерная консоль для проверки webhook-получателей в контролируемых условиях отказа.',
      en: 'A CLI and local browser console for testing webhook receivers under controlled failure conditions.',
    },
    challenge: {
      ru: 'Happy-path тест не показывает, что произойдёт при повторной доставке, потере подтверждения, дубликате или нарушении порядка событий.',
      en: 'A happy-path test does not show what happens after a retry, lost acknowledgement, duplicate delivery or out-of-order event.',
    },
    solution: {
      ru: 'Сценарии YAML исполняются через безопасный runner: явная проверка target, подписи, retries, fault injection, assertions и локальная история.',
      en: 'YAML scenarios run through a safety-aware runner: explicit target checks, signatures, retries, fault injection, assertions and local history.',
    },
    architecture: [
      { ru: 'YAML-сценарий', en: 'YAML scenario' },
      { ru: 'Schema + safety gate', en: 'Schema + safety gate' },
      { ru: 'Runner: send / retry / fault', en: 'Runner: send / retry / fault' },
      { ru: 'Assertions + state probe', en: 'Assertions + state probe' },
      { ru: 'HTML / JSON / JUnit + SQLite', en: 'HTML / JSON / JUnit + SQLite' },
    ],
    outputs: [
      { ru: 'Self-contained HTML waterfall, JSON и JUnit XML; поиск, фильтры и просмотр попыток.', en: 'Self-contained HTML waterfall, JSON and JUnit XML with search, filters and attempt inspection.' },
      { ru: 'Локальный demo показывает commit-then-drop: получатель видит две доставки, но применяет бизнес-эффект один раз.', en: 'The local demo shows commit-then-drop: the receiver sees two deliveries but applies the business effect once.' },
      { ru: 'Локальная история и сравнение baseline для pass rate, покрытия и latency.', en: 'Local history and baseline comparison for pass rate, coverage and latency.' },
    ],
    boundaries: [
      { ru: 'Это тестовый инструмент, не webhook relay, очередь или production delivery service.', en: 'This is a test tool, not a webhook relay, queue or production delivery service.' },
      { ru: 'Loopback — режим по умолчанию; удалённые цели требуют явного opt-in.', en: 'Loopback is the default; remote targets require explicit opt-in.' },
      { ru: 'PyPI не включён; опубликованный GitHub pre-release отстаёт от source версии. Публичного SaaS и desktop release нет.', en: 'PyPI is not enabled; the published GitHub pre-release trails the source version. No hosted SaaS or public desktop release.' },
    ],
    stack: ['Python CLI', 'YAML', 'HTTPX', 'SQLite', 'JUnit / HTML'],
    repo: 'https://github.com/blvxx/HookStorm',
    demo: 'https://github.com/blvxx/HookStorm/blob/main/docs/demo-walkthrough.md',
    evidence: [
      {
        status: 'success',
        title: { ru: 'Main CI · 792 passed / 44 skipped', en: 'Main CI · 792 passed / 44 skipped' },
        note: { ru: '22.12.2026 · текущий main b9d6e7a', en: '22 Dec 2026 · current main b9d6e7a' },
        href: 'https://github.com/blvxx/HookStorm/actions/runs/51123932382',
      },
      {
        status: 'success',
        title: { ru: 'Browser UI · 9 passed', en: 'Browser UI · 9 passed' },
        note: { ru: '22.12.2026 · тот же main SHA b9d6e7a', en: '22 Dec 2026 · same main SHA b9d6e7a' },
        href: 'https://github.com/blvxx/HookStorm/actions/runs/51123932307',
      },
    ],
    illustration: '/portfolio/assets/project-hookstorm.svg',
    cover: {
      src: portfolioImages.caseStudies.hookstorm,
      alt: { ru: 'Обложка кейса HookStorm: надёжность webhook-интеграций.', en: 'HookStorm case cover: webhook integration reliability.' },
    },
    screenshots: [
      {
        src: portfolioImages.caseStudyEvidence.hookstormReport,
        alt: { ru: 'HTML-отчёт, созданный настоящей CLI-командой HookStorm demo на временном loopback-получателе.', en: 'HTML report generated by the actual HookStorm demo CLI against a temporary loopback receiver.' },
        caption: { ru: 'CLI demo · 2/2 deliveries · 4 attempts · только 127.0.0.1', en: 'CLI demo · 2/2 deliveries · 4 attempts · loopback only' },
      },
    ],
    featured: true,
  },
  {
    id: 'rxb',
    number: '03',
    name: 'RXB — разбор удержаний',
    category: 'FINANCIAL REPORT REVIEW / WB',
    status: { ru: 'Прототип · 0.1.0', en: 'Prototype · 0.1.0' },
    summary: {
      ru: 'Локальный прототип для разбора финансовых отчётов Wildberries: находит строки-кандидаты для ручной проверки и объясняет сработавшие правила.',
      en: 'A local prototype for reviewing Wildberries financial reports: it flags rows for manual review and explains which rules matched.',
    },
    challenge: {
      ru: 'В большом отчёте трудно вручную заметить неполный пакет детализации, повторные идентификаторы и подозрительные удержания — особенно без сверки контрольных сумм.',
      en: 'In large reports, incomplete detail packages, repeated identifiers and questionable deductions are difficult to spot without reconciliation checks.',
    },
    solution: {
      ru: 'FastAPI принимает файл локально, parser отделён от analyzer, а каждое срабатывание привязано к правилу и исходной строке. Отдельный WB-экспортёр получает страницы API по запросу оператора.',
      en: 'FastAPI receives the file locally; parsing is separated from analysis, and each finding is tied to a rule and source row. A separate WB exporter fetches API pages only when the operator requests it.',
    },
    architecture: [
      { ru: 'CSV / XLSX / WB JSON bundle', en: 'CSV / XLSX / WB JSON bundle' },
      { ru: 'FastAPI upload + size guard', en: 'FastAPI upload + size guard' },
      { ru: 'Parser → normalized rows', en: 'Parser → normalized rows' },
      { ru: 'Rule-based analyzer', en: 'Rule-based analyzer' },
      { ru: 'Причины + XLSX review report', en: 'Explainable findings + XLSX review report' },
    ],
    outputs: [
      { ru: 'Проверка полноты WB-пакета, покрытия дат, пар reportId/rrdId и контрольных сумм.', en: 'Checks WB package completeness, date coverage, reportId/rrdId pairs and reconciliation totals.' },
      { ru: 'XLSX с итогами и строками для ручной проверки; A4 landscape через печать браузера.', en: 'XLSX summary and review rows; A4 landscape output through browser print.' },
      { ru: 'Локальная диагностика без вывода сумм, токенов, дат и идентификаторов операций.', en: 'Local diagnostics without exposing amounts, tokens, dates or transaction identifiers.' },
      { ru: 'Показанный экран — стартовая форма загрузки; это не результат обработки реального отчёта продавца.', en: 'The shown screen is the initial upload form, not a result from processing a real seller report.' },
    ],
    boundaries: [
      { ru: 'Отмеченная сумма не означает доказанную ошибку, долг площадки или гарантированный возврат.', en: 'A flagged amount is not a proven error, marketplace debt or guaranteed refund.' },
      { ru: 'Демо синтетическое; реальные обезличенные выгрузки продавцов ещё не проверены.', en: 'The demo is synthetic; real anonymised seller exports have not yet been validated.' },
      { ru: 'Поддерживается WB-ориентированный поток; Ozon-адаптер не реализован. Претензии автоматически не отправляются.', en: 'The current workflow is Wildberries-focused; an Ozon adapter is not implemented. Claims are never sent automatically.' },
    ],
    stack: ['Python', 'FastAPI', 'CSV / XLSX / JSON', 'pytest'],
    repo: 'https://github.com/blvxx/RXB',
    demo: 'https://github.com/blvxx/RXB#readme',
    evidence: [
      {
        status: 'success',
        title: { ru: 'Python 3.11 + 3.12 · 79 passed each', en: 'Python 3.11 + 3.12 · 79 passed each' },
        note: { ru: '21.12.2026 · main 0779d65 · по 1 warning на job', en: '21 Dec 2026 · main 0779d65 · 1 warning per job' },
        href: 'https://github.com/blvxx/RXB/actions/runs/50864426140',
      },
    ],
    illustration: '/portfolio/assets/project-analytics.svg',
    cover: {
      src: portfolioImages.caseStudies.rxb,
      alt: { ru: 'Обложка прототипа RXB: анализ финансовых отчётов.', en: 'RXB prototype cover: financial report review.' },
    },
    screenshots: [
      {
        src: portfolioImages.caseStudyEvidence.rxbUploadUi,
        alt: { ru: 'Стартовый интерфейс RXB с локальной загрузкой CSV, XLSX или JSON WB API; файл ещё не выбран.', en: 'RXB initial local upload UI for CSV, XLSX or WB API JSON; no file has been selected.' },
        caption: { ru: 'Local upload UI · стартовый экран · без данных продавца', en: 'Local upload UI · initial state · no seller data' },
      },
    ],
    featured: true,
  },
  {
    id: 'qa',
    number: '04',
    name: 'QA Engineering Labs',
    category: 'INTEGRATION QA / TEST AUTOMATION',
    status: { ru: 'Набор исполняемых QA-лабораторий', en: 'Runnable QA lab suite' },
    summary: {
      ru: 'Отдельные стенды для API, contract testing, checkout, FinTech-интеграций и DWH — с собственными средами, сценариями и workflow.',
      en: 'Independent labs for APIs, contract testing, checkout, FinTech integrations and DWH, each with its own environment, scenarios and workflow.',
    },
    challenge: {
      ru: 'Реальные интеграционные сбои часто находятся на стыках: статусы, повторы, идемпотентность, суммы и согласованность между сервисами.',
      en: 'Integration defects often live at boundaries: statuses, retries, idempotency, amounts and consistency between services.',
    },
    solution: {
      ru: 'Изолированные тестовые проекты проверяют разные уровни — API-контракт, UI journey, provider-to-ledger reconciliation и качество данных. Общая inventory-проверка контролирует структуру, но не подменяет запуск каждой лаборатории.',
      en: 'Isolated test projects cover different layers: API contracts, UI journeys, provider-to-ledger reconciliation and data quality. The inventory check validates structure; it does not replace each lab run.',
    },
    architecture: [
      { ru: 'Требование + риск', en: 'Requirement + risk' },
      { ru: 'API / UI / DB test fixture', en: 'API / UI / DB test fixture' },
      { ru: 'pytest / Playwright / SQL', en: 'pytest / Playwright / SQL' },
      { ru: 'Assertions + reconciliation', en: 'Assertions + reconciliation' },
      { ru: 'JUnit / traces / reports', en: 'JUnit / traces / reports' },
    ],
    outputs: [
      { ru: 'FinTech demo: 65 pytest passed (1 warning) + 2 UI E2E passed; payment-to-ledger Compose smoke тоже прошёл.', en: 'FinTech demo: 65 pytest passed (1 warning) + 2 UI E2E passed; payment-to-ledger Compose smoke also passed.' },
      { ru: 'Другие отдельные примеры: API Automation 40 deterministic tests, Booking 31, Checkout 24 Playwright, DWH 14 + 1 PostgreSQL integration.', en: 'Other separate examples: API Automation 40 deterministic tests, Booking 31, Checkout 24 Playwright, DWH 14 + 1 PostgreSQL integration.' },
      { ru: 'Реальный скриншот FinTech UI опубликован отдельно; Allure/JUnit результаты доступны в артефактах CI.', en: 'A real FinTech UI screenshot is shown separately; Allure/JUnit results remain available in CI artifacts.' },
    ],
    boundaries: [
      { ru: 'Указанные числа относятся к разным независимым лабораториям, а не к одному общему запуску.', en: 'The listed counts belong to separate labs, not one combined run.' },
      { ru: 'FinTech-сценарии используют синтетические данные и не подключены к реальному PSP или ledger клиента.', en: 'FinTech scenarios use synthetic data and do not connect to a real PSP or client ledger.' },
      { ru: 'Платный пилот, клиентский production и физическая матрица устройств не заявляются.', en: 'No paid pilot, client production deployment or physical-device matrix is claimed.' },
    ],
    stack: ['pytest', 'Playwright', 'PostgreSQL', 'Docker Compose', 'GitHub Actions'],
    repo: 'https://github.com/blvxx/qa-engineering-labs',
    demo: 'https://github.com/blvxx/qa-engineering-labs/tree/main/fintech-qa-platform',
    evidence: [
      {
        status: 'success',
        title: { ru: 'FinTech QA · 65 pytest + 2 UI E2E', en: 'FinTech QA · 65 pytest + 2 UI E2E' },
        note: { ru: '21.12.2026 · 1 pytest warning · commit 345e1a9', en: '21 Dec 2026 · 1 pytest warning · commit 345e1a9' },
        href: 'https://github.com/blvxx/qa-engineering-labs/actions/runs/50808052575',
      },
      {
        status: 'success',
        title: { ru: 'Inventory integrity · passed on main', en: 'Inventory integrity · passed on main' },
        note: { ru: '22.12.2026 · текущий main a20ce4e · структура и пути', en: '22 Dec 2026 · current main a20ce4e · structure and paths' },
        href: 'https://github.com/blvxx/qa-engineering-labs/actions/runs/51086983490',
      },
    ],
    illustration: '/portfolio/assets/project-incident.svg',
    cover: {
      src: portfolioImages.caseStudies.qa,
      alt: { ru: 'Обложка кейса QA Engineering Labs: API, E2E и интеграционные проверки.', en: 'QA Engineering Labs case cover: API, E2E and integration testing.' },
    },
    screenshots: [
      {
        src: portfolioImages.caseStudyEvidence.qaPaymentUi,
        alt: { ru: 'Настоящий экран FinTech QA demo с формой создания платежа и проверкой баланса; интерфейс помечен как синтетическая демо-среда.', en: 'Actual FinTech QA demo screen with payment creation and balance check; the interface is labelled as a synthetic demo environment.' },
        caption: { ru: 'FinTech demo · synthetic payment UI · без реального PSP', en: 'FinTech demo · synthetic payment UI · no real PSP' },
      },
    ],
    featured: true,
  },
  {
    id: 'wbops',
    number: '05',
    name: 'WB Operations Intelligence',
    category: 'MARKETPLACE OPERATIONS / DATA QA',
    status: { ru: 'Local-first MVP', en: 'Local-first MVP' },
    summary: {
      ru: 'Локальная аналитика Wildberries: импорт данных, сигналы по остаткам, ledger reconciliation и read-only API.',
      en: 'Local-first Wildberries operations analytics: data import, stock signals, ledger reconciliation and a read-only API.',
    },
    challenge: {
      ru: 'Разрозненные отчёты и сырые API-страницы нельзя безопасно смешивать: staged pages ещё не являются нормализованными бизнес-фактами.',
      en: 'Scattered reports and raw API pages cannot be safely mixed: staged pages are not yet normalized business facts.',
    },
    solution: {
      ru: 'Валидация набора данных до транзакционной загрузки в SQLite; raw staging хранится отдельно от канонических таблиц, UI и API остаются read-only.',
      en: 'Validate the dataset before transactional SQLite loading; raw staging stays separate from canonical tables, while UI and API remain read-only.',
    },
    architecture: [
      { ru: 'CSV bundle / WB raw page', en: 'CSV bundle / WB raw page' },
      { ru: 'Validation boundary', en: 'Validation boundary' },
      { ru: 'Transactional SQLite load', en: 'Transactional SQLite load' },
      { ru: 'KPI + stock / movement checks', en: 'KPI + stock / movement checks' },
      { ru: 'Read-only API + Streamlit', en: 'Read-only API + Streamlit' },
    ],
    outputs: [
      { ru: 'Проверка схемы, дат и ссылок SKU; атомарная замена набора данных.', en: 'Schema, date and SKU-reference validation; atomic dataset replacement.' },
      { ru: 'Сверка движений требует полного ledger; продажи сами по себе не подменяют движение остатков.', en: 'Movement reconciliation requires a complete ledger; sales alone do not substitute for stock movements.' },
      { ru: 'Read-only provider client для ограниченных WB API fetch; raw pages сохраняются в staging.', en: 'A read-only provider client for bounded WB API fetches; raw pages are retained in staging.' },
    ],
    boundaries: [
      { ru: 'Каноническая нормализация всех raw API страниц, плановая синхронизация и pagination orchestration не завершены.', en: 'Canonical mapping of all raw API pages, scheduled sync and pagination orchestration are not complete.' },
      { ru: 'Выручка пока не учитывает комиссии, логистику, хранение, штрафы и корректировки выплат.', en: 'Revenue does not yet include fees, logistics, storage, penalties or payout adjustments.' },
      { ru: 'SQLite рассчитан на локальный single-user MVP, не на hosted multi-user service.', en: 'SQLite targets a local single-user MVP, not a hosted multi-user service.' },
    ],
    stack: ['Python', 'SQLite', 'Streamlit', 'FastAPI'],
    repo: 'https://github.com/blvxx/WB-Operations-Intelligence',
    demo: 'https://github.com/blvxx/WB-Operations-Intelligence/blob/main/docs/DEMO.md',
    evidence: [
      {
        status: 'success',
        title: { ru: 'CI · passed', en: 'CI · passed' },
        note: { ru: '20.12.2026 · revision dc2d43d', en: '20 Dec 2026 · revision dc2d43d' },
        href: 'https://github.com/blvxx/WB-Operations-Intelligence/actions/runs/50629917199',
      },
    ],
    illustration: '/portfolio/assets/project-wbops.svg',
  },
  {
    id: 'smartstock',
    number: '06',
    name: 'SmartStock ERP Analytics',
    category: 'ERP / ETL / INVENTORY ANALYTICS',
    status: { ru: 'Синтетическое демо', en: 'Synthetic-data demo' },
    summary: {
      ru: 'ETL-конвейер для ERP-выгрузок: контроль качества, архив исходников, аудит партий, витрины запасов и прогнозирование.',
      en: 'An ERP-export ETL pipeline covering data quality, source archive, batch audit, inventory marts and forecasting.',
    },
    challenge: {
      ru: 'Повторные поставки файлов, ошибки ссылок и сбои на поздних этапах ETL способны нарушить целостность аналитики.',
      en: 'Repeated file deliveries, broken references and late-stage ETL failures can compromise analytical integrity.',
    },
    solution: {
      ru: 'Контракт источника, стабильные ключи, upsert в транзакции, неизменяемый архив batch-файлов и воспроизводимый replay.',
      en: 'A source contract, stable keys, transactional upserts, immutable batch-file archive and reproducible replay.',
    },
    architecture: [
      { ru: 'CSV / synthetic 1C-style export', en: 'CSV / synthetic 1C-style export' },
      { ru: 'Schema + reference checks', en: 'Schema + reference checks' },
      { ru: 'Source batch + immutable archive', en: 'Source batch + immutable archive' },
      { ru: 'Transactional ETL + audit', en: 'Transactional ETL + audit' },
      { ru: 'SQLite / PostgreSQL marts', en: 'SQLite / PostgreSQL marts' },
    ],
    outputs: [
      { ru: 'ABC/XYZ, replenishment, forecasts и сверка загруженных сущностей.', en: 'ABC/XYZ, replenishment, forecasts and loaded-entity reconciliation.' },
      { ru: 'Backup/restore tooling для SQLite и PostgreSQL с проверками целостности.', en: 'Backup/restore tooling for SQLite and PostgreSQL with integrity checks.' },
      { ru: 'GitHub Actions Python CI прошёл на revision 350963a.', en: 'GitHub Actions Python CI passed on revision 350963a.' },
    ],
    boundaries: [
      { ru: 'Нет live-адаптера к конкретной конфигурации 1С; BSL-файлы — шаблоны адаптации.', en: 'No live adapter to a named 1C configuration; BSL files are adaptation templates.' },
      { ru: 'Данные синтетические; прогноз — демонстрация метода, не проверенный бизнес-результат.', en: 'Data is synthetic; forecasting demonstrates a method, not a validated business outcome.' },
      { ru: 'Checkpoint semantics позволяют безопасный replay, но не exactly-once delivery.', en: 'Checkpoint semantics support safe replay, not exactly-once delivery.' },
    ],
    stack: ['Python', 'pandas', 'SQLAlchemy', 'Alembic', 'SQLite / PostgreSQL', 'Streamlit'],
    repo: 'https://github.com/blvxx/SmartStock-ERP-Analytics',
    demo: 'https://github.com/blvxx/SmartStock-ERP-Analytics/tree/main/docs',
    evidence: [
      {
        status: 'success',
        title: { ru: 'Python CI · passed', en: 'Python CI · passed' },
        note: { ru: '22.12.2026 · revision 350963a', en: '22 Dec 2026 · revision 350963a' },
        href: 'https://github.com/blvxx/SmartStock-ERP-Analytics/actions/runs/51087089248',
      },
    ],
    illustration: '/portfolio/assets/project-smartstock.svg',
  },
  {
    id: 'backend',
    number: '07',
    name: 'Python Backend Projects',
    category: 'BACKEND / ASYNC WORKFLOWS',
    status: { ru: 'Несколько прототипов', en: 'Multiple prototypes' },
    summary: {
      ru: 'Коллекция Telegram Business Assistant, AI Support Triage и детерминированного SME Assistant.',
      en: 'A collection of Telegram Business Assistant, AI Support Triage and a deterministic SME Assistant.',
    },
    challenge: {
      ru: 'Фоновые уведомления и бизнес-процессы требуют идемпотентности, надёжной доставки и восстановления после сбоев.',
      en: 'Background notifications and business workflows need idempotency, reliable delivery and recovery after failures.',
    },
    solution: {
      ru: 'Отдельные backend-прототипы используют PostgreSQL/Redis, transactional outbox, worker и проверяемые границы AI-триажа.',
      en: 'Separate backend prototypes use PostgreSQL/Redis, transactional outbox, workers and explicit AI-triage boundaries.',
    },
    architecture: [
      { ru: 'API / Telegram update', en: 'API / Telegram update' },
      { ru: 'Validation + idempotency key', en: 'Validation + idempotency key' },
      { ru: 'PostgreSQL transaction + outbox', en: 'PostgreSQL transaction + outbox' },
      { ru: 'Redis / worker', en: 'Redis / worker' },
      { ru: 'Delivery + audit trail', en: 'Delivery + audit trail' },
    ],
    outputs: [
      { ru: 'Telegram Business Assistant CI прошёл 22.12.2026; есть отдельные workflow для модулей.', en: 'Telegram Business Assistant CI passed on 22 Dec 2026; modules have separate workflows.' },
      { ru: 'AI Support Triage требует source checks и human approval; live model quality не измерялась.', en: 'AI Support Triage requires source checks and human approval; live model quality has not been measured.' },
    ],
    boundaries: [
      { ru: 'Нет публично размещённого Telegram-сервиса.', en: 'No publicly hosted Telegram service.' },
      { ru: 'Accuracy, latency и стоимость живой модели не оценивались.', en: 'Live model accuracy, latency and cost have not been evaluated.' },
      { ru: 'SME Assistant — детерминированный FastAPI-прототип, а не hosted AI service.', en: 'SME Assistant is a deterministic FastAPI prototype, not a hosted AI service.' },
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    repo: 'https://github.com/blvxx/python-backend-projects',
    demo: 'https://github.com/blvxx/python-backend-projects#readme',
    evidence: [
      {
        status: 'success',
        title: { ru: 'Telegram Assistant · passed', en: 'Telegram Assistant · passed' },
        note: { ru: '22.12.2026 · revision 4601415', en: '22 Dec 2026 · revision 4601415' },
        href: 'https://github.com/blvxx/python-backend-projects/actions/runs/51087836101',
      },
      {
        status: 'success',
        title: { ru: 'Root verification · passed', en: 'Root verification · passed' },
        note: { ru: '22.12.2026 · revision 4601415', en: '22 Dec 2026 · revision 4601415' },
        href: 'https://github.com/blvxx/python-backend-projects/actions/runs/51087836062',
      },
    ],
    illustration: '/portfolio/assets/project-backend.svg',
  },
  {
    id: 'support',
    number: '08',
    name: 'Application Support Labs',
    category: 'APPLICATION SUPPORT / L2',
    status: { ru: 'Исполняемые учебные лаборатории', en: 'Runnable training labs' },
    summary: {
      ru: 'Практикумы L2-диагностики: корреляция логов, API-метрики, SQL-проверки, RCA и runbooks для Linux/Windows.',
      en: 'L2 diagnostics labs covering log correlation, API metrics, SQL checks, RCA and Linux/Windows runbooks.',
    },
    challenge: {
      ru: 'Для расследования инцидента нужны последовательные диагностические шаги и воспроизводимые доказательства, а не набор случайных команд.',
      en: 'Incident investigation needs repeatable diagnostic steps and evidence, not a random collection of commands.',
    },
    solution: {
      ru: 'Синтетические сценарии связывают симптомы, telemetry, read-only диагностику и документированное решение.',
      en: 'Synthetic scenarios connect symptoms, telemetry, read-only diagnostics and documented resolution.',
    },
    architecture: [
      { ru: 'Симптом / alert', en: 'Symptom / alert' },
      { ru: 'Logs + correlation ID', en: 'Logs + correlation ID' },
      { ru: 'API metrics / SQL read-only', en: 'API metrics / read-only SQL' },
      { ru: 'RCA + runbook', en: 'RCA + runbook' },
    ],
    outputs: [
      { ru: 'JSONL log triage, p95, HTTP 5xx и диагностика PostgreSQL.', en: 'JSONL log triage, p95, HTTP 5xx and PostgreSQL diagnostics.' },
      { ru: 'Inventory integrity workflow прошёл 22.12.2026.', en: 'Inventory-integrity workflow passed on 22 Dec 2026.' },
    ],
    boundaries: [
      { ru: 'Сценарии используют синтетические данные и не являются доказательством эксплуатации в production.', en: 'Scenarios use synthetic data and are not evidence of production operations.' },
      { ru: 'Inventory CI подтверждает структуру лабораторий, а не исполнение каждого runbook.', en: 'Inventory CI validates lab structure, not the execution of every runbook.' },
    ],
    stack: ['Linux', 'PowerShell', 'SQL', 'systemd', 'journalctl'],
    repo: 'https://github.com/blvxx/application-support-labs',
    demo: 'https://github.com/blvxx/application-support-labs#readme',
    evidence: [
      {
        status: 'success',
        title: { ru: 'Lab inventory · passed', en: 'Lab inventory · passed' },
        note: { ru: '22.12.2026 · revision 75463d9', en: '22 Dec 2026 · revision 75463d9' },
        href: 'https://github.com/blvxx/application-support-labs/actions/runs/51087796753',
      },
    ],
    illustration: '/portfolio/assets/project-support.svg',
  },
];

const labels = {
  ru: {
    intro: 'ТЕХНИЧЕСКИЕ РАЗБОРЫ',
    challenge: 'Задача',
    solution: 'Решение',
    architecture: 'Поток данных / архитектура',
    outputs: 'Что реализовано',
    boundaries: 'Границы и текущие ограничения',
    proof: 'Проверяемые доказательства',
    stack: 'Технологии',
    supporting: 'Дополнительные инженерные кейсы',
    supportingLead: 'Проекты и лаборатории, которые дополняют основную линейку.',
    source: 'Исходный код',
    demo: 'Демо / walkthrough',
    all: 'Все проекты',
    screenshots: 'Интерфейсы и отчёты тестов',
    featured: 'Флагманский кейс',
  },
  en: {
    intro: 'ENGINEERING CASE STUDIES',
    challenge: 'Challenge',
    solution: 'Solution',
    architecture: 'Data flow / architecture',
    outputs: 'What is implemented',
    boundaries: 'Boundaries and current limitations',
    proof: 'Verifiable evidence',
    stack: 'Technology',
    supporting: 'Additional engineering cases',
    supportingLead: 'Projects and labs that complement the core portfolio.',
    source: 'Source code',
    demo: 'Demo / walkthrough',
    all: 'All projects',
    screenshots: 'Interfaces & test reports',
    featured: 'Featured case',
  },
};

function ArchitectureFlow({ steps, language }: { steps: Localized[]; language: Language }) {
  return (
    <ol className="case-flow">
      {steps.map((step, index) => (
        <li key={step[language]} className="case-flow-step">
          <span className="case-flow-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="case-flow-label">{step[language]}</span>
        </li>
      ))}
    </ol>
  );
}

function CaseCard({ item, language, isFeatured }: { item: CaseStudy; language: Language; isFeatured: boolean }) {
  const copy = labels[language];
  const header = (
    <div className={'case-study-header' + (item.cover ? ' case-study-cover-header' : '')}>
      <div className="case-study-title-group">
        <span className="case-study-number">{item.number}</span>
        <div>
          <p className="case-study-category">{item.category}</p>
          <h3 className="case-study-title">{item.name}</h3>
          <span className="case-study-status">{item.status[language]}</span>
        </div>
      </div>
      <img className="case-study-illustration" src={item.illustration} alt="" loading="lazy" decoding="async" />
    </div>
  );

  return (
    <article id={item.id} className={'case-study-card card' + (isFeatured ? ' case-study-featured' : ' case-study-supporting')}>
      {item.cover ? (
        <div className="case-study-cover">
          <img className="case-study-cover-image" src={item.cover.src} alt={item.cover.alt[language]} loading="lazy" decoding="async" />
          <div className="case-study-cover-shade" aria-hidden="true" />
          {header}
        </div>
      ) : header}

      <p className="case-study-summary">{item.summary[language]}</p>

      <div className="case-study-columns">
        <section className="case-study-panel">
          <p className="case-study-label">{copy.challenge}</p>
          <p>{item.challenge[language]}</p>
        </section>
        <section className="case-study-panel">
          <p className="case-study-label">{copy.solution}</p>
          <p>{item.solution[language]}</p>
        </section>
      </div>

      <section className="case-study-architecture">
        <div className="case-study-section-head">
          <p className="case-study-label">{copy.architecture}</p>
          <span className="case-study-micro">01 → {String(item.architecture.length).padStart(2, '0')}</span>
        </div>
        <ArchitectureFlow steps={item.architecture} language={language} />
      </section>

      <div className="case-study-columns case-study-bottom">
        <section>
          <p className="case-study-label">{copy.outputs}</p>
          <ul className="case-bullet-list">
            {item.outputs.map((entry) => <li key={entry[language]}>{entry[language]}</li>)}
          </ul>
        </section>
        <section>
          <p className="case-study-label">{copy.boundaries}</p>
          <ul className="case-bullet-list case-study-boundaries">
            {item.boundaries.map((entry) => <li key={entry[language]}>{entry[language]}</li>)}
          </ul>
        </section>
      </div>

      {item.screenshots && (
        <section className="case-study-screens">
          <p className="case-study-label">{copy.screenshots}</p>
          <div className="case-study-screen-grid">
            {item.screenshots.map((screen) => (
              <figure key={screen.src}>
                <a href={screen.src} target="_blank" rel="noopener noreferrer">
                  <img src={screen.src} alt={screen.alt[language]} loading="lazy" decoding="async" />
                </a>
                <figcaption>{screen.caption[language]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="case-study-footer">
        <div className="case-study-tech">
          <p className="case-study-label">{copy.stack}</p>
          <div className="case-study-tags">
            {item.stack.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        </div>
        <div className="case-study-actions">
          <a className="case-study-link case-study-link-primary" href={item.repo} target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4" /> {copy.source}
          </a>
          {item.demo && (
            <a className="case-study-link" href={item.demo} target="_blank" rel="noopener noreferrer">
              <Play className="h-4 w-4" /> {copy.demo}
            </a>
          )}
          {item.evidence.map((proof) => (
            <a key={proof.href} className={'case-proof case-proof-' + proof.status} href={proof.href} target="_blank" rel="noopener noreferrer">
              {proof.status === 'warning' ? <AlertTriangle className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
              <span>
                <strong>{proof.title[language]}</strong>
                <small>{proof.note[language]}</small>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function CaseStudies({ t, lang }: { t: (key: string) => string; lang: string }) {
  const language: Language = lang === 'en' ? 'en' : 'ru';
  const copy = labels[language];
  const featured = caseStudies.filter((item) => item.featured);
  const supporting = caseStudies.filter((item) => !item.featured);

  return (
    <section id="case-studies" className="section-line case-studies-section">
      <div className="wrap py-20 lg:py-28">
        <Reveal>
          <p className="kicker">{t('cases.kicker')}</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="case-section-eyebrow">{copy.intro}</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tightest sm:text-5xl">{t('cases.title')}</h2>
            </div>
            <a className="case-all-link" href="https://github.com/blvxx" target="_blank" rel="noopener noreferrer">
              {copy.all} <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 max-w-3xl text-[var(--fg-soft)]">{t('cases.subtitle')}</p>
        </Reveal>

        <div className="case-study-stack">
          {featured.map((item) => (
            <Reveal key={item.id}>
              <CaseCard item={item} language={language} isFeatured />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="case-supporting-heading">
            <div>
              <p className="case-section-eyebrow">05 — 08 / SUPPORTING SYSTEMS</p>
              <h3>{copy.supporting}</h3>
              <p>{copy.supportingLead}</p>
            </div>
          </div>
        </Reveal>

        <div className="case-supporting-grid">
          {supporting.map((item) => (
            <Reveal key={item.id}>
              <CaseCard item={item} language={language} isFeatured={false} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
