import { ArrowUpRight, Github } from 'lucide-react';
import { Reveal } from './Projects';

interface CiEvidenceProps {
  t: (key: string) => string;
  lang: string;
}

const workflows = [
  {
    name: 'Portfolio',
    repo: 'blvxx/portfolio',
    purpose: {
      ru: 'Проверка TypeScript, ESLint, контраста WCAG AA, production build и структуры опубликованных страниц.',
      en: 'TypeScript, ESLint, WCAG AA contrast, production build and published-page structure checks.',
    },
    latest: {
      title: { ru: 'Quality checks · passed', en: 'Quality checks · passed' },
      note: { ru: '24.12.2026 · main 4033f6e', en: '24 Dec 2026 · main 4033f6e' },
      href: 'https://github.com/blvxx/portfolio/actions/runs/51570212570',
    },
  },
  {
    name: 'Fluxus Lima',
    repo: 'blvxx/Fluxus-Lima-Excel.CSV',
    purpose: {
      ru: 'Python matrix, сборка пакета, Windows sales demo и Chromium browser workflows.',
      en: 'Python matrix, package build, Windows sales demo and Chromium browser workflows.',
    },
    latest: {
      title: { ru: 'CI matrix + Windows demo · passed', en: 'CI matrix + Windows demo · passed' },
      note: { ru: '22.12.2026 · main b05481b', en: '22 Dec 2026 · main b05481b' },
      href: 'https://github.com/blvxx/Fluxus-Lima-Excel.CSV/actions/runs/51087078176',
    },
  },
  {
    name: 'QA Engineering Labs',
    repo: 'blvxx/qa-engineering-labs',
    purpose: {
      ru: 'На текущем main прошла проверка inventory integrity; FinTech API, Compose smoke и UI E2E показаны отдельным workflow.',
      en: 'Inventory integrity passed on current main; FinTech API, Compose smoke and UI E2E are shown as a separate workflow.',
    },
    latest: {
      title: { ru: 'Inventory integrity · passed', en: 'Inventory integrity · passed' },
      note: { ru: '22.12.2026 · current main a20ce4e', en: '22 Dec 2026 · current main a20ce4e' },
      href: 'https://github.com/blvxx/qa-engineering-labs/actions/runs/51086983490',
    },
  },
  {
    name: 'HookStorm',
    repo: 'blvxx/HookStorm',
    purpose: {
      ru: 'Main CI: 792 passed / 44 skipped; отдельный Chromium UI workflow: 9 passed.',
      en: 'Main CI: 792 passed / 44 skipped; separate Chromium UI workflow: 9 passed.',
    },
    latest: {
      title: { ru: 'Main CI · passed', en: 'Main CI · passed' },
      note: { ru: '22.12.2026 · current main b9d6e7a', en: '22 Dec 2026 · current main b9d6e7a' },
      href: 'https://github.com/blvxx/HookStorm/actions/runs/51123932382',
    },
  },
  {
    name: 'RXB — разбор удержаний',
    repo: 'blvxx/RXB',
    purpose: {
      ru: 'Python 3.11 и 3.12 quality matrix: по 79 успешных тестов в каждом запуске.',
      en: 'Python 3.11 and 3.12 quality matrix: 79 passing tests in each run.',
    },
    latest: {
      title: { ru: 'Python quality matrix · passed', en: 'Python quality matrix · passed' },
      note: { ru: '21.12.2026 · main 0779d65 · 1 warning per job', en: '21 Dec 2026 · main 0779d65 · 1 warning per job' },
      href: 'https://github.com/blvxx/RXB/actions/runs/50864426140',
    },
  },
];

export default function CiEvidence({ t, lang }: CiEvidenceProps) {
  const language = lang === 'ru' ? 'ru' : 'en';
  const latestLabel = language === 'ru' ? 'Последний проверенный запуск' : 'Latest verified run';
  const passedLabel = language === 'ru' ? 'PASSED' : 'PASSED';

  return (
    <section id="ci-evidence" className="section-line bg-paper-alt dark:bg-night-soft">
      <div className="wrap py-20 lg:py-28">
        <Reveal>
          <p className="kicker">{t('ci.kicker')}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tightest sm:text-5xl">{t('ci.title')}</h2>
          <p className="mt-4 max-w-2xl text-[var(--fg-soft)]">{t('ci.subtitle')}</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {workflows.map((workflow) => (
            <Reveal key={workflow.repo}>
              <article className="card flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-strong)]">GitHub Actions</p>
                    <h3 className="mt-2 font-display text-xl font-bold">{workflow.name}</h3>
                  </div>
                  <Github className="h-5 w-5 shrink-0 text-[var(--fg-mute)]" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-soft)]">{workflow.purpose[language]}</p>

                <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--fg-mute)]">{latestLabel}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--fg-soft)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#78A83B]" aria-hidden="true" />
                      {passedLabel}
                    </span>
                  </div>
                  <a
                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-strong)] hover:underline"
                    href={workflow.latest.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {workflow.latest.title[language]} <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <p className="mt-1 font-mono text-[11px] text-[var(--fg-mute)]">{workflow.latest.note[language]}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-strong)] hover:underline" href={`https://github.com/${workflow.repo}/actions`} target="_blank" rel="noopener noreferrer">
                    {t('ci.openRuns')} <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a className="inline-flex items-center gap-2 text-sm font-medium text-[var(--fg-soft)] hover:underline" href={`https://github.com/${workflow.repo}`} target="_blank" rel="noopener noreferrer">
                    {t('ci.repository')}
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-xs text-[var(--fg-mute)]">{t('ci.disclaimer')}</p>
      </div>
    </section>
  );
}
