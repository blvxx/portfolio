import { Check, X, FileDown } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactForm } from "@/components/site/ContactForm";
import { Reveal } from "@/components/site/Motion";
import { LINKS } from "@/data/site";

const FACTS = [
  { v: "€99", l: "фиксированная цена пилота" },
  { v: "≤ 3", l: "рабочих дня после согласования объёма, доступа и тестовых данных" },
  { v: "1", l: "критический платёжный / API-поток между двумя системами" },
  { v: "30 мин", l: "удалённая встреча по результатам" },
];
const STEPS = [
  ["Согласование", "Поток, системы и ожидаемые статусы."],
  ["Подготовка", "Документация и тестовые данные."],
  ["Проверки", "Ручные и автоматизированные проверки API и webhook."],
  ["Отчёт", "Находки, доказательства и рекомендации."],
];
const IN = ["Бизнес-поток и статусы между двумя системами", "Функционал API и webhook в согласованном потоке", "Письменный отчёт: проверки, доказательства, находки, рекомендации", "Одна встреча по результатам до 30 минут"];
const OUT = ["Доступ к production и тесты на боевых данных", "Работы за пределами согласованного потока", "Гарантии качества всей системы по итогам одного пилота"];

export default function IntegrationQA() {
  return (
    <div data-testid="integration-qa-page">
      <PageHeader testid="integration-qa-header" eyebrow="Fintech Support & QA · пилот" lines={["Проверка одного", "критического потока", "перед релизом."]}
        lead="Независимая проверка платёжного или API-потока перед релизом или сдачей проекта заказчику. Только в разрешённых sandbox/staging средах."
        image="/img/proj_hookstorm.webp" alt="Иллюстрация: webhook-конверты в лиловом грозовом небе" />
      <section className="container-x mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4" data-testid="pilot-facts">
        {FACTS.map((f, i) => (
          <Reveal key={f.l} delay={i * 0.06} className="rounded-[1.5rem] glass p-6">
            <div className="font-display text-3xl font-bold text-primary sm:text-4xl">{f.v}</div>
            <p className="mt-2 text-sm text-muted-foreground">{f.l}</p>
          </Reveal>
        ))}
      </section>
      <section className="container-x mt-24">
        <p className="eyebrow">Процесс</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.07}>
              <li className="h-full rounded-[1.5rem] border border-border bg-card/70 p-6" data-testid={`pilot-step-${i}`}>
                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="container-x mt-20 grid gap-6 lg:grid-cols-2">
        <Reveal className="rounded-[1.75rem] border border-border bg-card/70 p-8" data-testid="pilot-included">
          <h2 className="font-display text-2xl font-bold">Что входит</h2>
          <ul className="mt-6 grid gap-3">{IN.map((t) => <li key={t} className="flex gap-3 text-sm"><Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />{t}</li>)}</ul>
        </Reveal>
        <Reveal delay={0.08} className="rounded-[1.75rem] border border-border bg-secondary/60 p-8" data-testid="pilot-excluded">
          <h2 className="font-display text-2xl font-bold">Что не входит</h2>
          <ul className="mt-6 grid gap-3">{OUT.map((t) => <li key={t} className="flex gap-3 text-sm"><X className="h-4 w-4 shrink-0 text-destructive" />{t}</li>)}</ul>
        </Reveal>
      </section>
      <section className="container-x mt-10">
        <Reveal className="rounded-[1.75rem] glass p-8 text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Откуда опыт. </span>
          Подход отработан в FinTech QA Platform (сверка webhook и provider→ledger CSV, 39 pytest + 2 UI E2E) и HookStorm. Обе демонстрации — на синтетических данных и не являются доказательством реальной интеграции с клиентом или платёжным провайдером.
          <a href={LINKS.checklist} target="_blank" rel="noreferrer" className="mt-4 flex w-fit items-center gap-2 font-medium text-primary link-u" data-testid="pilot-checklist-link"><FileDown className="h-4 w-4" /> Бесплатный чек-лист релизной проверки платёжной интеграции</a>
        </Reveal>
      </section>
      <section className="container-x mt-24 grid gap-10 lg:grid-cols-12" id="request">
        <div className="lg:col-span-5">
          <p className="eyebrow">Заявка</p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">Опишите поток</h2>
          <p className="mt-4 text-muted-foreground">Какие две системы, какой поток и есть ли sandbox/staging. Ответ — на email или в Telegram.</p>
        </div>
        <div className="rounded-[2rem] border border-border bg-card/80 p-6 sm:p-10 lg:col-span-7"><ContactForm defaultService="integration_qa_pilot" /></div>
      </section>
    </div>
  );
}
