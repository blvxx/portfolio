import { ArrowUpRight, Github } from 'lucide-react';
import { Reveal } from './Projects';

interface CaseStudiesProps {
  t: (key: string) => string;
  lang: string;
}

const cases = [
  {
    id: 'fluxus',
    number: '01',
    name: 'Fluxus Lima',
    category: 'DATA QUALITY / DESKTOP',
    summary: {
      ru: 'Локальный инструмент предварительной проверки товарных каталогов Excel и CSV перед загрузкой в рабочие системы.',
      en: 'A local-first tool for checking Excel and CSV product catalogs before they enter operational systems.',
    },
    details: {
      ru: ['Проверка SKU, штрихкодов, цен и остатков', 'Сравнение снимков каталога', 'Предпросмотр исправлений и HTML-отчёты'],
      en: ['SKU, barcode, price and stock validation', 'Catalog snapshot comparison', 'Preview-first corrections and HTML reports'],
    },
    stack: ['Python', 'CSV / XLSX', 'CLI', 'Local UI'],
    repo: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV',
    evidence: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV/tree/main/docs',
  },
  {
    id: 'qa',
    number: '02',
    name: 'QA Engineering Labs',
    category: 'INTEGRATION QA / TEST AUTOMATION',
    summary: {
      ru: 'Практическая лаборатория проверок API и интеграционных сценариев с воспроизводимыми тестовыми данными.',
      en: 'A practical lab for API and integration checks with reproducible test data and scenarios.',
    },
    details: {
      ru: ['Проверки API и webhook-сценариев', 'Сверка CSV-данных', 'Автоматизированные проверки и отчётность'],
      en: ['API and webhook scenario checks', 'CSV data reconciliation', 'Automated checks and reporting'],
    },
    stack: ['Python', 'pytest', 'Playwright', 'API'],
    repo: 'https://github.com/blvxx/qa-engineering-labs',
    evidence: 'https://github.com/blvxx/qa-engineering-labs/tree/main',
  },
  {
    id: 'hookstorm',
    number: '03',
    name: 'HookStorm',
    category: 'WEBHOOK RELIABILITY',
    summary: {
      ru: 'Инструмент для воспроизводимой проверки устойчивости webhook-интеграций к повторам, задержкам и сбоям.',
      en: 'A tool for reproducibly testing webhook integrations against retries, delays and failure conditions.',
    },
    details: {
      ru: ['Сценарии повторной доставки и дубликатов', 'Проверка порядка и подписей событий', 'Локальное выполнение и отчёты'],
      en: ['Retry and duplicate-delivery scenarios', 'Event ordering and signature checks', 'Local execution and reports'],
    },
    stack: ['Python CLI', 'YAML', 'SQLite', 'HTML Reports'],
    repo: 'https://github.com/blvxx/HookStorm',
    evidence: 'https://github.com/blvxx/HookStorm/tree/main/docs',
  },
];

export default function CaseStudies({ t, lang }: CaseStudiesProps) {
  const language = lang === 'ru' ? 'ru' : 'en';

  return (
    <section id="case-studies" className="section-line bg-paper-alt dark:bg-night-soft">
      <div className="wrap py-20 lg:py-28">
        <Reveal>
          <p className="kicker">{t('cases.kicker')}</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
            <h2 className="font-display text-3xl font-bold tracking-tightest sm:text-5xl">{t('cases.title')}</h2>
            <a className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300" href="https://github.com/blvxx" target="_blank" rel="noopener noreferrer">
              {t('cases.allProjects')} <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 max-w-2xl text-[var(--fg-soft)]">{t('cases.subtitle')}</p>
        </Reveal>

        <div className="mt-10 space-y-4">
          {cases.map((item) => (
            <Reveal key={item.id}>
              <article id={item.id} className="card grid gap-6 p-6 md:grid-cols-[100px_1fr_auto] md:items-start md:p-8">
                <div>
                  <span className="font-display text-4xl font-bold text-brand-200 dark:text-brand-800">{item.number}</span>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">{item.category}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{item.name}</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--fg-soft)]">{item.summary[language]}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {item.details[language].map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-sm text-[var(--fg)]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((technology) => (
                      <span key={technology} className="rounded-md border border-[var(--line)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-soft)]">{technology}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-row gap-3 md:flex-col">
                  <a href={item.repo} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-4 !py-2.5 text-xs">
                    <Github className="h-4 w-4" /> {t('cases.source')}
                  </a>
                  <a href={item.evidence} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-brand-600 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-brand-900/30">
                    {t('cases.details')} <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
