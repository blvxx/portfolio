import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { Reveal } from "@/components/site/Motion";
import { JOURNAL } from "@/data/site";

export default function Journal() {
  return (
    <div data-testid="journal-page">
      <PageHeader testid="journal-header" eyebrow="Engineering Journal" lines={["Изменения", "и подтверждённые результаты."]}
        lead="Короткие записи со ссылками на commits, pull requests и CI-прогоны."
        image="/img/proj_support_l2.webp" alt="Иллюстрация: ночное рабочее место с двумя мониторами" />
      <section className="container-x mt-16 max-w-[1000px]">
        <ol className="relative border-l border-border pl-6 sm:pl-10">
          {JOURNAL.map((j, i) => (
            <Reveal key={j.text} delay={Math.min(i, 4) * 0.04} y={16}>
              <li className="relative pb-10" data-testid={`journal-entry-${i}`}>
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-primary sm:-left-[47px]" />
                <p className="font-mono text-xs text-muted-foreground">{j.date} · <span className="text-primary">{j.kind}</span></p>
                <h2 className="mt-2 font-display text-xl font-semibold">{j.project}</h2>
                <p className="mt-1.5 text-muted-foreground">{j.text}</p>
                <a href={j.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary link-u">Доказательство <ArrowUpRight className="h-3.5 w-3.5" /></a>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
      <ContactBand />
    </div>
  );
}
