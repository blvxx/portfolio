import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBand } from "@/components/site/ContactBand";
import { Reveal } from "@/components/site/Motion";
import { CI_ROWS } from "@/data/site";

export default function CIEvidence() {
  return (
    <div data-testid="ci-evidence-page">
      <PageHeader testid="ci-header" eyebrow="CI Evidence" lines={["Каждая цифра —", "конкретный прогон."]}
        lead="Сводка проверок GitHub Actions по публичным репозиториям. Успешный workflow подтверждает только проверки, включённые в этот прогон."
        image="/img/proj_linux.webp" alt="Иллюстрация: домашняя серверная стойка с лиловыми огнями" />
      <section className="container-x mt-16">
        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card/70" data-testid="ci-table">
          <div className="hidden grid-cols-12 gap-4 border-b border-border px-6 py-4 font-mono text-xs uppercase tracking-wider text-muted-foreground md:grid">
            <span className="col-span-3">Проект</span><span className="col-span-6">Что проверено</span><span className="col-span-1">Зона</span><span className="col-span-2 text-right">Прогон</span>
          </div>
          {CI_ROWS.map((r, i) => (
            <Reveal key={r.project} delay={Math.min(i, 5) * 0.03} y={12}>
              <a href={r.url} target="_blank" rel="noreferrer" className="group grid gap-2 border-b border-border px-6 py-5 transition-colors last:border-0 hover:bg-primary/[0.05] md:grid-cols-12 md:items-center md:gap-4" data-testid={`ci-row-${i}`}>
                <span className="flex items-center gap-2.5 font-display font-semibold md:col-span-3"><span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />{r.project}</span>
                <span className="text-sm text-muted-foreground md:col-span-6">{r.what}</span>
                <span className="md:col-span-1"><span className="chip">{r.area}</span></span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-primary md:col-span-2 md:justify-end">{r.run} <ExternalLink className="h-3.5 w-3.5" /></span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 grid gap-4 md:grid-cols-2">
          <p className="rounded-[1.5rem] glass p-6 text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Coverage note. </span>100% у Booking API — statement coverage только модулей app.py и store.py; это не branch coverage и не покрытие требований.</p>
          <p className="rounded-[1.5rem] glass p-6 text-sm leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Health audit. </span>Реестр публичных проектов проверяется каждые шесть часов: exact-SHA CI, устаревшие PR и метаданные. Аудит только читает GitHub.</p>
        </Reveal>
      </section>
      <ContactBand />
    </div>
  );
}
