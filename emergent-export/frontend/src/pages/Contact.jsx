import { Send, Github, Mail } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { MaskLines, Reveal } from "@/components/site/Motion";
import { LINKS } from "@/data/site";

const Direct = ({ href, icon: Icon, title, sub, testid }) => (
  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" data-testid={testid}
    className="group flex items-center gap-4 rounded-[1.5rem] glass p-5 transition-transform duration-300 hover:-translate-y-0.5">
    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white"><Icon className="h-5 w-5" /></span>
    <span><span className="block font-display font-semibold">{title}</span><span className="text-sm text-muted-foreground">{sub}</span></span>
  </a>
);

export default function Contact() {
  return (
    <div data-testid="contact-page" className="relative">
      <div className="absolute inset-x-0 top-0 -z-10 h-[620px] overflow-hidden">
        <img src="/img/hero_workspace.webp" alt="" aria-hidden="true" className="h-full w-full object-cover object-right opacity-60 dark:hidden" />
        <img src="/img/hero_night.webp" alt="" aria-hidden="true" className="hidden h-full w-full object-cover object-right opacity-60 dark:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/85 to-background" />
      </div>
      <section className="container-x grid gap-12 pt-32 sm:pt-40 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Контакты</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl"><MaskLines lines={["Напишите", "blvxx."]} /></h1>
          <Reveal delay={0.3}><p className="mt-6 text-base text-muted-foreground md:text-lg">Вакансия, API, интеграция или пилот Integration QA — опишите задачу. Быстрее всего ответ в Telegram.</p></Reveal>
          <Reveal delay={0.4} className="mt-8 grid gap-3">
            <Direct href={LINKS.telegram} icon={Send} title="Telegram" sub={LINKS.telegramHandle} testid="contact-direct-telegram-button" />
            <Direct href={LINKS.github} icon={Github} title="GitHub" sub="github.com/blvxx" testid="contact-direct-github-button" />
            <Direct href={`mailto:${LINKS.email}`} icon={Mail} title="Email" sub={LINKS.email} testid="contact-direct-email-button" />
          </Reveal>
        </div>
        <Reveal delay={0.2} className="lg:col-span-7">
          <div className="rounded-[2rem] border border-border bg-card/85 p-6 shadow-[0_40px_100px_-60px_rgba(76,29,149,0.6)] backdrop-blur-xl sm:p-10"><ContactForm /></div>
        </Reveal>
      </section>
    </div>
  );
}
