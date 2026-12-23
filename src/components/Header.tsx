import { useEffect, useState } from 'react';
import { Moon, Sun, Languages } from 'lucide-react';
import type { Lang } from '../i18n';

interface HeaderProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('blvxx-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      onClick={() => setDark((d) => !d)}
      aria-label="Toggle theme"
      className="rounded-full border border-[var(--line)] p-2.5 text-[var(--fg-soft)] transition-colors hover:text-brand-600 dark:hover:text-brand-300"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export default function Header({ lang, setLang, t }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['#projects', t('nav.projects')],
    ['#case-studies', t('nav.caseStudies')],
    ['#engineering-map', t('nav.map')],
    ['#ci-evidence', t('nav.ci')],
    ['#services', t('nav.services')],
    ['#about', t('nav.about')],
    ['#contact', t('nav.contact')],
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="wrap flex items-center justify-between py-4">
        <a href="./" className="font-display text-xl font-bold tracking-tightest text-[var(--fg)]" aria-label="blvxx home">
          blvxx
        </a>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-[var(--fg-soft)] transition-colors hover:text-brand-600 dark:hover:text-brand-300"
            >
              {label}
            </a>
          ))}
          <a href="journal.html" className="text-sm font-medium text-[var(--fg-soft)] transition-colors hover:text-brand-600 dark:hover:text-brand-300">{t('nav.journal')}</a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
            className="flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--fg-soft)] transition-colors hover:text-brand-600 dark:hover:text-brand-300"
            aria-label="Switch language"
          >
            <Languages className="h-3.5 w-3.5" />
            {lang === 'ru' ? 'EN' : 'RU'}
          </button>
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="rounded-full border border-[var(--line)] p-2.5 text-[var(--fg)] xl:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[var(--line)] bg-[var(--bg)] xl:hidden" aria-label="Mobile navigation">
          <div className="wrap flex flex-col py-3">
            {[...links, ['journal.html', t('nav.journal')]].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium text-[var(--fg-soft)]"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
