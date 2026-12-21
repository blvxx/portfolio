import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Send, Github, ArrowUpRight } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { NAV_MAIN, NAV_MORE, NAV_ALL, LINKS } from "@/data/site";

const linkCls = ({ isActive }) =>
  `rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${isActive ? "bg-primary/10 text-primary" : "text-foreground/80 hover:text-foreground"}`;

const MoreMenu = () => (
  <DropdownMenu modal={false}>
    <DropdownMenuTrigger className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 hover:text-foreground" data-testid="nav-more-trigger">
      Ещё <ChevronDown className="h-3.5 w-3.5" />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" className="glass rounded-2xl p-1.5">
      {NAV_MORE.map((l) => (
        <DropdownMenuItem key={l.id} asChild className="rounded-xl px-3 py-2.5">
          <Link to={l.to} data-testid={`nav-link-${l.id}`}>{l.label}</Link>
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="grid h-10 w-10 place-items-center rounded-full glass lg:hidden" aria-label="Открыть меню" data-testid="nav-mobile-menu-trigger">
        <Menu className="h-4 w-4" />
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm border-l border-border bg-background/95 backdrop-blur-xl">
        <SheetTitle className="eyebrow">Навигация</SheetTitle>
        <nav className="mt-6 flex flex-col" aria-label="Мобильная навигация">
          {NAV_ALL.map((l) => (
            <NavLink key={l.id} to={l.to} end={l.to === "/"} data-testid={`mobile-nav-link-${l.id}`}
              className={({ isActive }) => `border-b border-border py-3.5 font-display text-lg ${isActive ? "text-primary" : "text-foreground"}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 flex gap-3">
          <a href={LINKS.telegram} target="_blank" rel="noreferrer" className="btn-primary flex-1" data-testid="mobile-telegram-link"><Send className="h-4 w-4" /> Telegram</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn-ghost flex-1" data-testid="mobile-github-link"><Github className="h-4 w-4" /> GitHub</a>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className={`mx-auto flex max-w-[1320px] items-center justify-between gap-3 rounded-full px-3 py-2 pl-4 transition-[background-color,box-shadow] duration-500 ${scrolled ? "glass shadow-[0_12px_40px_-20px_rgba(76,29,149,0.45)]" : "bg-transparent"}`}>
        <Logo />
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Основная навигация">
          {NAV_MAIN.map((l) => (
            <NavLink key={l.id} to={l.to} className={linkCls} data-testid={`nav-link-${l.id}`}>{l.label}</NavLink>
          ))}
          <MoreMenu />
        </nav>
        <div className="flex items-center gap-2">
          <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub blvxx" data-testid="nav-github-link" className="hidden h-10 w-10 place-items-center rounded-full glass sm:grid"><Github className="h-4 w-4" /></a>
          <ThemeToggle />
          <Link to="/contact" className="btn-primary hidden !py-2.5 sm:inline-flex" data-testid="nav-contact-cta-button">Написать <ArrowUpRight className="h-4 w-4" /></Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};
