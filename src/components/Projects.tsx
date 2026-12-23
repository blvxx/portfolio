import { useEffect, useRef, useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';

interface Project {
  name: string;
  desc: Record<string, string>;
  problem: Record<string, string>;
  stack: string[];
  status: string;
  url: string;
  category: string;
}

const projects: Project[] = [
  {
    name: 'Fluxus Lima',
    category: 'data',
    desc: {
      ru: 'Проверка качества каталогов Excel/CSV: аудит SKU, баркодов, цен и остатков.',
      en: 'Excel/CSV catalog quality checks: SKU, barcode, price and stock audits.',
    },
    problem: {
      ru: 'Битые товарные данные попадают в выгрузки незамеченными и ломают продажи.',
      en: 'Broken product data slips into exports unnoticed and breaks sales.',
    },
    stack: ['Python', 'TOML Rules', 'Web UI', 'XLSX/CSV'],
    status: 'Alpha',
    url: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV',
  },
  {
    name: 'QA Engineering Labs',
    category: 'qa',
    desc: {
      ru: 'Исполняемые QA-кейсы: API-автоматизация, контрактные тесты, E2E-сценарии.',
      en: 'Executable QA cases: API automation, contract tests, E2E scenarios.',
    },
    problem: {
      ru: 'Ручные проверки не масштабируются; нужен воспроизводимый набор тестов.',
      en: 'Manual checks do not scale; a reproducible test suite is needed.',
    },
    stack: ['pytest', 'Playwright', 'PostgreSQL', 'GitHub Actions'],
    status: 'Runnable cases',
    url: 'https://github.com/blvxx/qa-engineering-labs',
  },
  {
    name: 'HookStorm',
    category: 'backend',
    desc: {
      ru: 'CLI для проверки webhook-интеграций: повторы, дубликаты, порядок, подписи.',
      en: 'CLI for webhook reliability: retries, duplicates, ordering, signatures.',
    },
    problem: {
      ru: 'Webhook-интеграции падают неочевидно; нужен инструмент fault-injection.',
      en: 'Webhook integrations fail in non-obvious ways; fault-injection tooling is needed.',
    },
    stack: ['Python CLI', 'YAML Scenarios', 'JUnit/HTML Reports', 'SQLite'],
    status: 'Public Alpha v0.1.0a4',
    url: 'https://github.com/blvxx/HookStorm',
  },
  {
    name: 'WB Operations Intelligence',
    category: 'data',
    desc: {
      ru: 'Операционная аналитика маркетплейса: KPI, сигналы остатков, сверка ledger.',
      en: 'Marketplace operations analytics: KPIs, stock-cover signals, ledger reconciliation.',
    },
    problem: {
      ru: 'Данные маркетплейса разрозненны; нужны строгая валидация и единая картина.',
      en: 'Marketplace data is scattered; strict validation and one coherent picture are needed.',
    },
    stack: ['Python', 'SQLite', 'Streamlit', 'FastAPI'],
    status: 'Local-first MVP',
    url: 'https://github.com/blvxx/WB-Operations-Intelligence',
  },
  {
    name: 'SmartStock ERP Analytics',
    category: 'data',
    desc: {
      ru: 'ETL для ERP-выгрузок, аналитические витрины, ABC/XYZ и прогноз закупок.',
      en: 'ERP data ETL, analytical marts, ABC/XYZ and procurement forecasting.',
    },
    problem: {
      ru: 'ERP-выгрузки грязные; нужны quality gates и проверяемые витрины.',
      en: 'ERP exports are messy; quality gates and verifiable marts are needed.',
    },
    stack: ['Python', 'pandas', 'SQLite/PostgreSQL', 'Streamlit'],
    status: 'Case study',
    url: 'https://github.com/blvxx/SmartStock-ERP-Analytics',
  },
  {
    name: 'Python Backend Projects',
    category: 'backend',
    desc: {
      ru: 'Telegram Business Assistant с PostgreSQL/Redis, outbox-паттерном и worker.',
      en: 'Telegram Business Assistant with PostgreSQL/Redis, outbox pattern and worker.',
    },
    problem: {
      ru: 'Нужна идемпотентность и надёжная доставка уведомлений в backend-сервисах.',
      en: 'Idempotency and reliable notification delivery are needed in backend services.',
    },
    stack: ['FastAPI', 'aiogram', 'PostgreSQL', 'Redis'],
    status: 'In development',
    url: 'https://github.com/blvxx/python-backend-projects',
  },
  {
    name: 'Application Support Labs',
    category: 'support',
    desc: {
      ru: 'L2-лаборатории: triage логов, p95, диагностика PostgreSQL, RCA и runbooks.',
      en: 'L2 labs: log triage, p95, PostgreSQL diagnostics, RCA and runbooks.',
    },
    problem: {
      ru: 'Поддержке нужны воспроизводимые сценарии расследования инцидентов.',
      en: 'Support needs reproducible incident investigation scenarios.',
    },
    stack: ['Linux', 'PowerShell', 'SQL', 'systemd/journalctl'],
    status: 'Runnable labs',
    url: 'https://github.com/blvxx/application-support-labs',
  },
];

const caseStudyLinks: Record<string, string> = {
  'Fluxus Lima': '#fluxus',
  'QA Engineering Labs': '#qa',
  HookStorm: '#hookstorm',
  'WB Operations Intelligence': 'case-studies.html#wbops',
  'SmartStock ERP Analytics': 'case-studies.html#smartstock',
  'Python Backend Projects': 'case-studies.html#backend',
  'Application Support Labs': 'case-studies.html#support',
};

const filters = [
  { id: 'all', ru: 'Все', en: 'All' },
  { id: 'backend', ru: 'Backend', en: 'Backend' },
  { id: 'qa', ru: 'QA', en: 'QA' },
  { id: 'data', ru: 'Данные', en: 'Data' },
  { id: 'support', ru: 'Поддержка', en: 'Support' },
];

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

interface ProjectsProps {
  t: (key: string) => string;
  lang: string;
}

export default function Projects({ t, lang }: ProjectsProps) {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="wrap py-20 lg:py-28">
      <Reveal>
        <p className="kicker">{t('projects.kicker')}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-3xl font-bold tracking-tightest sm:text-5xl">
            {t('projects.title')}
          </h2>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                  filter === f.id
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-[var(--line)] text-[var(--fg-soft)] hover:border-brand-400 hover:text-brand-600'
                }`}
              >
                {lang === 'ru' ? f.ru : f.en}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 max-w-2xl text-[var(--fg-soft)]">{t('projects.subtitle')}</p>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p, i) => (
          <Reveal key={p.name} className={i === 0 ? 'md:col-span-2 xl:col-span-2' : ''}>
            <article className={`card card-hover flex h-full flex-col p-6 ${i === 0 ? 'xl:p-8' : ''}`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
                  {p.stack[0]}
                </span>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-[var(--accent-soft)] dark:text-brand-200">
                  {p.status}
                </span>
              </div>

              <h3 className={`mt-4 font-display font-bold tracking-tight ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
                {p.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-soft)]">{p.desc[lang] ?? p.desc.ru}</p>

              <div className="mt-4 rounded-xl bg-paper-alt p-4 dark:bg-night">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-mute)]">
                  {t('projects.problem')}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg)]">{p.problem[lang] ?? p.problem.ru}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-[var(--line)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-soft)]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center gap-4 pt-6">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300"
                >
                  <Github className="h-4 w-4" />
                  {t('projects.code')}
                </a>
                <a
                  href={caseStudyLinks[p.name] ?? 'case-studies.html'}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--fg-soft)] hover:underline"
                >
                  {t('projects.readMore')}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export { Reveal };
