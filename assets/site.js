(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  const themeButtons = [...document.querySelectorAll('[data-theme-toggle]')];
  const themeKey = 'blvxx-portfolio-theme';
  const getPreferredTheme = () => {
    try {
      const saved = window.localStorage.getItem(themeKey);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {
      // Storage can be unavailable in hardened browser contexts.
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  const setTheme = (theme, persist = false) => {
    root.dataset.theme = theme;
    themeButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.setAttribute('aria-label', theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
      button.setAttribute('title', theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему');
    });
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#111827' : '#F7F8FC');
    if (persist) {
      try { window.localStorage.setItem(themeKey, theme); } catch (_) { /* no-op */ }
    }
  };
  setTheme(getPreferredTheme());
  themeButtons.forEach((button) => button.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  }));
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = menuButton ? document.getElementById(menuButton.getAttribute('aria-controls')) : null;
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }
  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
  const motionTargets = document.querySelectorAll('main .case, main .panel, main .entry, main .group, main .stat, main .step, main .support-item, main .card, main .feature, main .cta');
  motionTargets.forEach((item, index) => {
    if (!item.classList.contains('reveal')) item.classList.add('reveal');
    item.style.setProperty('--reveal-delay', String((index % 4) * 55) + 'ms');
  });
  const revealItems = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();