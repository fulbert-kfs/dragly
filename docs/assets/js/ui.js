/* Shared behaviour for the documentation and the interactive demo. */

export const byId = (id) => document.getElementById(id);
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const THEME_KEY = 'dragly-docs-theme';
const THEME_COLORS = { light: '#f5f5f7', dark: '#000000' };
const THEME_LABELS = { toLight: 'Passer au thème clair', toDark: 'Passer au thème sombre' };

export function initTheme({ getLabels } = {}) {
  const root = document.documentElement;
  const button = byId('theme-toggle');
  const meta = $('meta[name="theme-color"]');

  const labelFor = (theme) => {
    const labels = getLabels?.() ?? THEME_LABELS;
    return theme === 'dark' ? labels.toLight : labels.toDark;
  };

  const apply = (theme) => {
    root.dataset.theme = theme;
    button?.setAttribute('aria-label', labelFor(theme));
    meta?.setAttribute('content', THEME_COLORS[theme] ?? THEME_COLORS.light);
  };

  apply(root.dataset.theme || 'light');

  button?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem(THEME_KEY, next); } catch { /* noop */ }
  });

  // Called again after a language change so the label follows the page.
  return () => button?.setAttribute('aria-label', labelFor(root.dataset.theme || 'light'));
}

const NAV_LABELS = { open: 'Ouvrir le menu', close: 'Fermer le menu' };

export function initNav({ getLabels } = {}) {
  const burger = byId('nav-burger');
  const links = byId('nav-links');
  if (!burger || !links) return () => {};

  const setOpen = (open) => {
    links.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    const labels = getLabels?.() ?? NAV_LABELS;
    burger.setAttribute('aria-label', open ? labels.close : labels.open);
  };

  burger.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
  $$('a', links).forEach((link) => link.addEventListener('click', () => setOpen(false)));

  const sync = () => setOpen(links.classList.contains('is-open'));
  sync();
  return sync;
}

export function initReveal({ rootMargin = '0px 0px -8% 0px', threshold = 0.08 } = {}) {
  // Opt into the hidden-until-revealed styles only once this script runs.
  document.documentElement.classList.add('reveal-ready');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = $$('.reveal');

  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // The hero, including the live canvas, materializes on load as one piece.
  // Scrolling must not gate the canvas when it sits below the fold.
  const heroItems = items.filter((el) => el.closest('.hero'));
  const scrollItems = items.filter((el) => !el.closest('.hero'));

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heroItems.forEach((el) => el.classList.add('is-visible'));
    });
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { rootMargin, threshold });

  scrollItems.forEach((el) => io.observe(el));
}

export async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

const SHARE_LABELS = {
  share: 'Partager cette page',
  copied: 'Lien copié',
  shared: 'Lien partagé',
};

/* Share the current page through the Web Share API, or copy its canonical
   link when the browser has no native share sheet. */
export function initShare({ getLabels } = {}) {
  const button = byId('share-button');
  if (!button) return () => {};

  const status = byId('share-status');
  const labels = () => ({ ...SHARE_LABELS, ...(getLabels?.() ?? {}) });
  let timer;

  const restore = () => {
    button.classList.remove('is-copied');
    button.setAttribute('aria-label', labels().share);
    if (status) status.textContent = '';
  };

  const confirm = (message) => {
    button.classList.add('is-copied');
    button.setAttribute('aria-label', message);
    if (status) status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(restore, 1800);
  };

  const currentUrl = () =>
    document.querySelector('link[rel="canonical"]')?.href || location.href;

  button.setAttribute('aria-label', labels().share);

  button.addEventListener('click', async () => {
    const url = currentUrl();

    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        confirm(labels().shared);
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }

    if (await writeClipboard(url)) confirm(labels().copied);
  });

  // Called after a language change so the label follows the page.
  return () => {
    if (!button.classList.contains('is-copied')) {
      button.setAttribute('aria-label', labels().share);
    }
  };
}

const LANG_KEY = 'dragly-lang';
const LEGACY_LANG_KEY = 'dragly-demo-lang';

export function readLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY) ?? localStorage.getItem(LEGACY_LANG_KEY);
    if (saved === 'fr' || saved === 'en') return saved;
  } catch { /* noop */ }
  return 'fr';
}

export function writeLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* noop */ }
}
