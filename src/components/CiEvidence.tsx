import { ArrowUpRight, Github } from 'lucide-react';
import { Reveal } from './Projects';

interface CiEvidenceProps {
  t: (key: string) => string;
  lang: string;
}

const workflows = [
  { name: 'Portfolio', repo: 'blvxx/portfolio', purpose: { ru: 'Проверка страниц, навигации, sitemap и инженерных артефактов.', en: 'Page, navigation, sitemap and engineering-artifact validation.' } },
  { name: 'Fluxus Lima', repo: 'blvxx/Fluxus-Lima-Excel.CSV', purpose: { ru: 'Проверка Python-пакета, CLI, Windows demo и совместимости.', en: 'Python package, CLI, Windows demo and compatibility checks.' } },
  { name: 'QA Engineering Labs', repo: 'blvxx/qa-engineering-labs', purpose: { ru: 'Автоматизированные проверки API и интеграционных сценариев.', en: 'Automated API and integration-scenario checks.' } },
  { name: 'HookStorm', repo: 'blvxx/HookStorm', purpose: { ru: 'Проверки CLI, сценариев webhook и воспроизводимости.', en: 'CLI, webhook-scenario and reproducibility checks.' } },
];

export default function CiEvidence({ t, lang }: CiEvidenceProps) {
  const language = lang === 'ru' ? 'ru' : 'en';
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
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">GitHub Actions</p>
                    <h3 className="mt-2 font-display text-xl font-bold">{workflow.name}</h3>
                  </div>
                  <Github className="h-5 w-5 shrink-0 text-[var(--fg-mute)]" />
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--fg-soft)]">{workflow.purpose[language]}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300" href={`https://github.com/${workflow.repo}/actions`} target="_blank" rel="noopener noreferrer">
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
