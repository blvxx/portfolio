import { useEffect, useState } from 'react';
import { Moon, Sun, Languages } from 'lucide-react';
import type { Lang } from '../i18n';

interface HeaderProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

function ThemeToggle({ lang }: { lang: Lang }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('blvxx-theme', dark ? 'dark' : 'light');
    } catch {
      // The selected theme remains active for this page view when storage is unavailable.
    }
  }, [dark]);

  const label = dark
    ? lang === 'ru' ? 'Включить светлую тему' : 'Switch to light theme'
    : lang === 'ru' ? 'Включить тёмную тему' : 'Switch to dark theme';

  return (
    <button
      onClick={() => setDark((value) => !value)}
      aria-label={label}
      title={label}
      className="theme-toggle"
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
    onScroll();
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
    <header className={'site-header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="wrap flex items-center justify-between gap-4 py-3.5">
        <a href="./" className="brand-lockup text-[var(--fg)]" aria-label="blvxx home">
          <span className="brand-mark" aria-hidden="true">BX</span>
          <span>
            <span className="brand-name">blvxx</span>
            <span className="brand-caption">Performance Lab</span>
          </span>
        </a>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Main navigation">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')}
            className="min-h-11 flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--fg-soft)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            aria-label={lang === 'ru' ? 'Switch language to English' : 'Переключить язык на русский'}
          >
            <Languages className="h-3.5 w-3.5" />
            {lang === 'ru' ? 'EN' : 'RU'}
          </button>
          <ThemeToggle lang={lang} />
          <button
            onClick={() => setOpen((value) => !value)}
            aria-label={lang === 'ru' ? (open ? 'Закрыть меню' : 'Открыть меню') : (open ? 'Close menu' : 'Open menu')}
            aria-expanded={open}
            className="theme-toggle xl:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-xl xl:hidden" aria-label="Mobile navigation">
          <div className="wrap flex flex-col py-3">
            {links.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--line)]/70 py-3 text-sm font-semibold text-[var(--fg-soft)] last:border-0"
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
