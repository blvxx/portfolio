import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { Reveal } from "@/components/site/Motion";

const SKILLS = [
  ["Backend & integrations", "Python, FastAPI, REST, HTTP, OpenAPI, webhooks, aiogram, PostgreSQL, Redis"],
  ["Quality engineering", "pytest, Playwright, API/contract/integration/regression testing, test design, CI quality gates"],
  ["Data engineering", "SQL, ETL, pandas, DuckDB, data validation, reconciliation, forecasting, analytical marts"],
  ["Support & operations", "Linux, Windows, PowerShell, systemd, Nginx, DNS, TLS, log analysis, incident response, RCA"],
  ["Reliability", "Idempotency, retries, fault injection, observability, runbooks, reproducible environments"],
];
const PRINCIPLES = [
  ["Доказательства вместо обещаний", "В центре — проекты, которые можно открыть, запустить и проверить по исходникам и тестам."],
  ["Явные границы", "Учебные лаборатории, симуляции и синтетические данные обозначены в каждом репозитории."],
  ["Никаких приписок", "Прототипы не выдаются за коммерческие внедрения; live-интеграции заявляются только после подключения и проверки."],
];

export default function About() {
  return (
    <div data-testid="about-page">
      <PageHeader testid="about-header" eyebrow="Обо мне" lines={["Артём Калинин,", "blvxx."]}
        lead="Python-разработчик: Backend & API, QA Automation и application support. Веду независимую инженерную лабораторию — инструменты надёжности интеграций, backend-системы, автоматизацию QA, ETL и support engineering."
        image="/img/hero_workspace.webp" alt="Иллюстрация: рабочий стол разработчика у окна с видом на вечерний город" />
      <section className="container-x mt-20 grid gap-6 md:grid-cols-3">
        {PRINCIPLES.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.07} className="rounded-[1.75rem] glass p-7" data-testid={`about-principle-${i}`}>
            <span className="font-mono text-sm text-primary">0{i + 1}</span>
            <h2 className="mt-3 font-display text-xl font-bold">{t}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
          </Reveal>
        ))}
      </section>
      <section className="container-x mt-24">
        <p className="eyebrow">Компетенции</p>
        <div className="mt-8 border-t border-border">
          {SKILLS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.04} className="grid gap-2 border-b border-border py-6 md:grid-cols-12" data-testid={`about-skill-${i}`}>
              <h3 className="font-display text-lg font-semibold md:col-span-4">{t}</h3>
              <p className="text-muted-foreground md:col-span-8">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
