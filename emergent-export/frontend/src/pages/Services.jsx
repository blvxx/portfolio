import { Link } from "react-router-dom";
import { ArrowUpRight, Server, FlaskConical, LifeBuoy, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { Reveal } from "@/components/site/Motion";
import { LINKS } from "@/data/site";

const SERVICES = [
  { icon: Server, title: "Backend & API на Python", proof: "HookStorm · Python Backend Projects",
    does: ["REST API на FastAPI, интеграции и webhooks", "Идемпотентность, retries, transactional outbox", "PostgreSQL/Redis, OpenAPI, контрактные тесты"],
    limits: "Прототипы не выдаются за коммерческие внедрения; публичный деплой — только после фактической проверки." },
  { icon: FlaskConical, title: "QA Automation", proof: "Booking API · Checkout Regression · E2E Automation",
    does: ["API/контрактные/негативные тесты на pytest", "UI-регрессии на Playwright, кросс-браузерно", "CI quality gates в GitHub Actions"],
    limits: "Успешные тесты доказывают поведение только в своём тестовом окружении." },
  { icon: LifeBuoy, title: "Application Support / диагностика", proof: "L2 Lab · Linux Support Lab · Help Desk Lab",
    does: ["Триаж логов, correlation ID, p95 и 5xx", "Read-only SQL-диагностика и сверка", "RCA, runbooks и handover L1/L2"],
    limits: "Лабораторные инциденты синтетические; улучшения SLA не заявляются без операционных измерений." },
];

export default function Services() {
  return (
    <div data-testid="services-page">
      <PageHeader testid="services-header" eyebrow="Услуги" lines={["Узкий объём,", "честные границы."]}
        lead="Три направления, в каждом — проекты-доказательства. Для первого знакомства есть фиксированный пилот Integration QA."
        image="/img/proj_helpdesk.webp" alt="Иллюстрация: уютное рабочее место поддержки" />
      <section className="container-x mt-20 grid gap-6 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08} className="h-full">
            <div className="flex h-full flex-col rounded-[1.75rem] border border-border bg-card/70 p-7 sm:p-8" data-testid={`service-offering-item-${i}`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><s.icon className="h-5 w-5" /></span>
              <h2 className="mt-6 font-display text-2xl font-bold tracking-tight">{s.title}</h2>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{s.proof}</p>
              <ul className="mt-6 grid gap-2.5 text-sm">{s.does.map((d) => <li key={d} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{d}</li>)}</ul>
              <p className="mt-auto border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Граница: </span>{s.limits}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="container-x mt-10">
        <Reveal>
          <div className="grid gap-8 rounded-[2rem] bg-gradient-to-br from-violet-600 to-indigo-700 p-8 text-white sm:p-12 lg:grid-cols-12 lg:items-center" data-testid="service-integration-qa-pilot-card">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-100">Пилот · €99 · до 3 рабочих дней</p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Integration QA: один критический поток</h2>
              <p className="mt-4 max-w-2xl text-violet-50/95">Только sandbox/staging, без доступа к production. Письменный отчёт и встреча до 30 минут.</p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link to="/integration-qa" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-violet-800" data-testid="service-pilot-book-button">Условия пилота <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </Reveal>
        <p className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          Сайты и редизайн — отдельная витрина, не смешивается с инженерной лабораторией:
          <a href={LINKS.webServices} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-primary link-u" data-testid="services-web-link">Web Development Services <ExternalLink className="h-3.5 w-3.5" /></a>
        </p>
      </section>
      <ContactBand />
    </div>
  );
}
