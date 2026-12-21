import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Send } from "lucide-react";
import { LINKS } from "@/data/site";
import { MaskLines, Reveal } from "./Motion";

export const ContactBand = () => (
  <section className="container-x mt-28" data-testid="contact-band">
    <div className="relative overflow-hidden rounded-[2.25rem] bg-[#1a0f33] text-white">
      <img src="/img/hero_night.webp" alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-right opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#140a2a] via-[#140a2a]/85 to-[#140a2a]/20" />
      <div className="relative grid gap-10 p-8 sm:p-14 lg:grid-cols-12 lg:p-20">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-violet-200">Контакт</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            <MaskLines inView lines={["Есть API, интеграция", "или инцидент?"]} />
          </h2>
          <Reveal delay={0.2}><p className="mt-6 max-w-xl text-base text-violet-100/90 md:text-lg">Расскажите, что нужно проверить или построить. Быстрее всего — Telegram; для деталей есть форма.</p></Reveal>
        </div>
        <Reveal delay={0.3} className="flex flex-col justify-end gap-3 lg:col-span-4">
          <Link to="/contact" className="btn-primary" data-testid="band-contact-button">Написать blvxx <ArrowUpRight className="h-4 w-4" /></Link>
          <a href={LINKS.telegram} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/20" data-testid="band-telegram-link"><Send className="h-4 w-4" /> Telegram {LINKS.telegramHandle}</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/20" data-testid="band-github-link"><Github className="h-4 w-4" /> github.com/blvxx</a>
        </Reveal>
      </div>
    </div>
  </section>
);
