import { MARQUEE } from "@/data/site";

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {MARQUEE.map((w) => (
      <span key={w} className="flex items-center">
        <span className="px-6 font-display text-3xl font-semibold tracking-tight text-foreground/85 sm:text-5xl">{w}</span>
        <span className="h-2.5 w-2.5 rotate-45 rounded-[3px] bg-gradient-to-br from-violet-400 to-indigo-500" />
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section className="marquee relative overflow-hidden border-y border-border py-7" aria-label="Технологии" data-testid="editorial-marquee">
    <div className="marquee-track flex w-max">
      <Row />
      <Row hidden />
    </div>
    <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
  </section>
);
