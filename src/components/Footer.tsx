export default function Footer({ t }: { t: (key: string) => string }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--line)]">
      <div className="wrap flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <span className="font-display text-lg font-bold tracking-tightest">blvxx</span>
        <p className="font-mono text-xs text-[var(--fg-mute)]">
          © {year} blvxx · {t('footer.rights')}
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-4" aria-label="Footer navigation">
          <a href="journal.html" className="font-mono text-xs text-[var(--fg-mute)] hover:text-brand-600">{t('nav.journal')}</a>
          <a href="now.html" className="font-mono text-xs text-[var(--fg-mute)] hover:text-brand-600">{t('footer.now')}</a>
          <a
            href="https://github.com/blvxx/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--fg-mute)] transition-colors hover:text-brand-600"
          >
            github.com/blvxx/portfolio
          </a>
        </nav>
      </div>
    </footer>
  );
}
