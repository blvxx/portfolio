import { Link } from "react-router-dom";
import { Send, Github, Mail } from "lucide-react";
import { NAV_ALL, LINKS } from "@/data/site";
import { LogoMark } from "./Logo";

export const Footer = () => (
  <footer className="relative mt-24 border-t border-border" data-testid="site-footer">
    <div className="container-x grid gap-12 py-16 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3"><LogoMark className="h-11 w-11" /><span className="font-display text-3xl font-bold wordmark">blvxx</span></div>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          Артём Калинин — Python-разработчик: Backend & API, QA Automation, Application Support. Учебные лаборатории, симуляции и синтетические данные обозначены явно; успешные тесты доказывают поведение только в своих тестовых окружениях.
        </p>
      </div>
      <nav className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm lg:col-span-4" aria-label="Карта сайта">
        {NAV_ALL.map((l) => <Link key={l.id} to={l.to} className="link-u w-fit text-foreground/80 hover:text-foreground" data-testid={`footer-link-${l.id}`}>{l.label}</Link>)}
      </nav>
      <div className="flex flex-col gap-3 text-sm lg:col-span-3">
        <a href={LINKS.telegram} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary" data-testid="footer-telegram-link"><Send className="h-4 w-4" /> Telegram {LINKS.telegramHandle}</a>
        <a href={LINKS.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary" data-testid="footer-github-link"><Github className="h-4 w-4" /> github.com/blvxx</a>
        <a href={`mailto:${LINKS.email}`} className="flex items-center gap-2 hover:text-primary" data-testid="footer-email-link"><Mail className="h-4 w-4" /> {LINKS.email}</a>
      </div>
    </div>
    <div className="container-x flex flex-col justify-between gap-2 border-t border-border py-6 font-mono text-xs text-muted-foreground sm:flex-row">
      <span>© 2026 blvxx · Independent Engineering</span>
      <span>Build · Investigate · Test · Automate</span>
    </div>
  </footer>
);
