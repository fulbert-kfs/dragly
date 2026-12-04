import { dragify, dropify, sortify } from '../src/index.js';
import { examples } from './demo-examples.js';

const byId = (id) => document.getElementById(id);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const i18n = {
  fr: {
    skip: 'Aller aux démos',
    nav_demos: 'Démos', nav_kanban: 'Kanban', nav_api: 'API', nav_docs: 'Docs',
    nav_docs_cta: 'Documentation',
    eyebrow: 'Démo interactive · v1.0',
    hero_title: 'Le drag and drop,<br><span class="accent-text">sans la complexité.</span>',
    hero_lead: 'Une API en une ligne pour déplacer, déposer et trier. Souris, tactile, clavier, grilles, cross-list, clone, auto-scroll et animations FLIP, sans sacrifier la simplicité.',
    cta_demo: 'Tester les démos', cta_api: 'Voir l’API',
    m1: '0 dépendance runtime', m2: '6,7 KB gzip', m3: 'TypeScript inclus', m4: 'Clavier + tactile',
    metric1v: '1 ligne', metric1l: 'pour démarrer',
    metric2v: '0 dep', metric2l: 'runtime, ESM/CJS/IIFE',
    metric3v: 'A11y', metric3l: 'clavier + aria-live',
    metric4v: 'Avancé', metric4l: 'clone, seuil, auto-init',
    demos_eyebrow: 'Playground',
    demos_title: 'Démos interactives',
    demos_desc: 'Chaque bloc montre un cas réel, avec le code HTML, CSS et JS prêt à copier.',
    card1_title: 'Déplacement libre',
    card1_desc: 'Contraint à la zone, seuil de 4 px, axe X en option.',
    free_any: 'Glisse-moi partout', free_x: 'Axe X seulement',
    card2_title: 'Dropzone avec capture',
    card2_desc: 'Accepte une classe, valide l’élément, capture au dépôt.',
    trash: 'Dépose-moi', drop_hint: 'Dépose ici', dropped: 'Déposé ✓',
    card3_title: 'Liste triable + clavier',
    card3_desc: 'Tab pour focus, Espace pour saisir, flèches pour déplacer.',
    l1: 'Concevoir l’API', l2: 'Écrire les tests', l3: 'Polir la démo', l4: 'Publier sur npm',
    card4_title: 'Grille triable FLIP',
    card4_desc: 'Les cellules se réordonnent et l’animation suit le mouvement.',
    kanban_eyebrow: 'Cross-list',
    kanban_title: 'Kanban cross-list + clone',
    kanban_desc: 'Même <code>group</code>, clone depuis la palette, auto-scroll près des bords, Escape pour annuler.',
    col_palette: 'Palette (clone)', col_todo: 'À faire', col_done: 'Terminé',
    k1: 'Idée', k2: 'Bug', k3: 'Feature', k4: 'Spécifier le README', k5: 'Ajouter les types .d.ts', k6: 'API dragify/dropify',
    api_eyebrow: 'Référence',
    api_title: 'API minimale',
    api_desc: 'Simple par défaut, options avancées seulement quand tu en as besoin.',
    th_fn: 'Fonction', th_role: 'Rôle', th_opts: 'Options clés',
    api_drag: 'Déplacer un ou plusieurs éléments',
    api_drop: 'Créer une zone de dépôt',
    api_sort: 'Trier liste/grille/kanban',
    api_auto: 'Initialiser via data attributes',
    footer: 'Dragly, MIT. Zéro dépendance. Souris, tactile, clavier.',
    recipes: 'Recettes',
    copy: 'npm i dragly', copied: 'Copié ✓',
    copy_code: 'Copier', copied_code: 'Copié ✓',
    lang_label: 'EN', lang_aria: 'Switch to English',
    nav_open: 'Ouvrir le menu', nav_close: 'Fermer le menu',
  },
  en: {
    skip: 'Skip to demos',
    nav_demos: 'Demos', nav_kanban: 'Kanban', nav_api: 'API', nav_docs: 'Docs',
    nav_docs_cta: 'Documentation',
    eyebrow: 'Interactive demo · v1.0',
    hero_title: 'Drag and drop,<br><span class="accent-text">without the complexity.</span>',
    hero_lead: 'A one-line API to move, drop, and sort. Mouse, touch, keyboard, grids, cross-list, clone, auto-scroll and FLIP animations, without sacrificing simplicity.',
    cta_demo: 'Try the demos', cta_api: 'View API',
    m1: '0 runtime deps', m2: '6.7 KB gzip', m3: 'TypeScript included', m4: 'Keyboard + touch',
    metric1v: '1 line', metric1l: 'to get started',
    metric2v: '0 deps', metric2l: 'runtime, ESM/CJS/IIFE',
    metric3v: 'A11y', metric3l: 'keyboard + aria-live',
    metric4v: 'Advanced', metric4l: 'clone, threshold, auto-init',
    demos_eyebrow: 'Playground',
    demos_title: 'Interactive demos',
    demos_desc: 'Each block shows a real use case, with HTML, CSS and JS code ready to copy.',
    card1_title: 'Free drag',
    card1_desc: 'Bounded to the area, 4 px threshold, optional X axis.',
    free_any: 'Drag me anywhere', free_x: 'X axis only',
    card2_title: 'Dropzone with capture',
    card2_desc: 'Accepts a class, validates the item, captures on drop.',
    trash: 'Drop me', drop_hint: 'Drop here', dropped: 'Dropped ✓',
    card3_title: 'Sortable list + keyboard',
    card3_desc: 'Tab to focus, Space to grab, arrows to move.',
    l1: 'Design the API', l2: 'Write tests', l3: 'Polish the demo', l4: 'Publish to npm',
    card4_title: 'Sortable FLIP grid',
    card4_desc: 'Cells reorder and the animation follows the movement.',
    kanban_eyebrow: 'Cross-list',
    kanban_title: 'Cross-list kanban + clone',
    kanban_desc: 'Same <code>group</code>, clone from the palette, auto-scroll near edges, Escape to cancel.',
    col_palette: 'Palette (clone)', col_todo: 'To do', col_done: 'Done',
    k1: 'Idea', k2: 'Bug', k3: 'Feature', k4: 'Specify the README', k5: 'Add .d.ts types', k6: 'dragify/dropify API',
    api_eyebrow: 'Reference',
    api_title: 'Minimal API',
    api_desc: 'Simple by default, advanced options only when you need them.',
    th_fn: 'Function', th_role: 'Role', th_opts: 'Key options',
    api_drag: 'Move one or more elements',
    api_drop: 'Create a drop zone',
    api_sort: 'Sort list/grid/kanban',
    api_auto: 'Initialize via data attributes',
    footer: 'Dragly, MIT. Zero dependency. Mouse, touch, keyboard.',
    recipes: 'Recipes',
    copy: 'npm i dragly', copied: 'Copied ✓',
    copy_code: 'Copy', copied_code: 'Copied ✓',
    lang_label: 'FR', lang_aria: 'Passer en français',
    nav_open: 'Open menu', nav_close: 'Close menu',
  },
};

let lang = 'fr';
const t = (key) => i18n[lang][key] ?? key;

/* ---------------------------------------------------------
   Theme: shared with the docs site so both pages stay in sync.
   --------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const btn = byId('theme-toggle');
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (theme) => {
    root.dataset.theme = theme;
    btn?.setAttribute('aria-label', theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#000000' : '#f5f5f7');
  };

  apply(root.dataset.theme || 'light');

  btn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('dragly-docs-theme', next); } catch { /* noop */ }
  });
}

/* ---------------------------------------------------------
   i18n
   --------------------------------------------------------- */
function applyI18n() {
  document.documentElement.lang = lang;

  $$('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key === 'trash' && el.dataset.dropped === 'true') {
      el.textContent = t('dropped');
      return;
    }
    el.textContent = t(key);
  });

  $$('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  const toggle = byId('lang-toggle');
  if (toggle) {
    toggle.textContent = t('lang_label');
    toggle.setAttribute('aria-label', t('lang_aria'));
  }

  const burger = byId('nav-burger');
  if (burger) {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-label', open ? t('nav_close') : t('nav_open'));
  }

  const install = byId('copy-install');
  if (install && install.dataset.copied !== 'true') {
    const label = install.querySelector('code');
    if (label) label.textContent = t('copy');
  }

  $$('[data-copy-code]').forEach((btn) => {
    if (btn.dataset.copied !== 'true') btn.textContent = t('copy_code');
  });
}

function initLang() {
  try {
    const saved = localStorage.getItem('dragly-demo-lang');
    if (saved === 'fr' || saved === 'en') lang = saved;
  } catch { /* noop */ }

  byId('lang-toggle')?.addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    try { localStorage.setItem('dragly-demo-lang', lang); } catch { /* noop */ }
    applyI18n();
  });
}

/* ---------------------------------------------------------
   Navigation: burger menu on small viewports.
   --------------------------------------------------------- */
function initNav() {
  const burger = byId('nav-burger');
  const links = byId('nav-links');
  if (!burger || !links) return;

  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? t('nav_close') : t('nav_open'));
  });

  $$('#nav-links a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', t('nav_open'));
    });
  });
}

/* ---------------------------------------------------------
   Install command
   --------------------------------------------------------- */
function initCopy() {
  const btn = byId('copy-install');
  if (!btn) return;
  const label = btn.querySelector('code');
  const set = (text) => { if (label) label.textContent = text; };

  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('npm i dragly');
      btn.dataset.copied = 'true';
      set(t('copied'));
      setTimeout(() => {
        delete btn.dataset.copied;
        set(t('copy'));
      }, 1400);
    } catch {
      set(t('copy'));
    }
  });
}

/* ---------------------------------------------------------
   Code tabs: rendered from demo-examples.js so cards and code
   never drift apart.
   --------------------------------------------------------- */
const escapeHtml = (str) => str
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

/* A tiny dependency-free highlighter, just enough for the three
   languages the demo ships. Tokens are escaped before wrapping. */
const RULES = {
  html: [
    [/<!--[\s\S]*?-->/y, 'comment'],
    [/<!DOCTYPE[^>]*>/iy, 'meta'],
    [/<\/?[A-Za-z][\w:-]*/y, 'tag'],
    [/\/?>/y, 'punct'],
    [/[A-Za-z_:][\w.:-]*(?=\s*=)/y, 'attr'],
    [/".*?"|'.*?'/y, 'string'],
    [/=/y, 'punct'],
  ],
  css: [
    [/\/\*[\s\S]*?\*\//y, 'comment'],
    [/".*?"|'.*?'/y, 'string'],
    [/@[\w-]+/y, 'keyword'],
    [/#[0-9a-fA-F]{3,8}\b/y, 'number'],
    [/[a-zA-Z-]+(?=\s*:)/y, 'property'],
    [/-?\d*\.?\d+(?:px|rem|em|%|vw|vh|s|ms|deg|fr)?/y, 'number'],
    [/[a-zA-Z-]+(?=\()/y, 'fn'],
    [/[{}();:,]/y, 'punct'],
  ],
  js: [
    [/\/\/[^\n]*|\/\*[\s\S]*?\*\//y, 'comment'],
    [/`(?:[^`\\]|\\.)*`/y, 'string'],
    [/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/y, 'string'],
    [/\b(?:import|from|const|let|var|function|return|if|else|for|of|in|new|true|false|null|undefined|export|default|async|await|class|this)\b/y, 'keyword'],
    [/\b\d+(?:\.\d+)?\b/y, 'number'],
    [/\b[A-Za-z_$][\w$]*(?=\s*\()/y, 'fn'],
    [/[{}()\[\];,.:=+\-*/<>!?&|]/y, 'punct'],
  ],
};

function highlight(code, lang) {
  const rules = RULES[lang];
  if (!rules) return escapeHtml(code);

  let out = '';
  let i = 0;
  outer: while (i < code.length) {
    for (const [re, cls] of rules) {
      re.lastIndex = i;
      const match = re.exec(code);
      if (match && match.index === i) {
        out += `<span class="tok-${cls}">${escapeHtml(match[0])}</span>`;
        i += match[0].length;
        continue outer;
      }
    }
    out += escapeHtml(code[i]);
    i += 1;
  }
  return out;
}

function renderCodePanels() {
  $$('[data-code-slot]').forEach((slot) => {
    const example = examples[slot.dataset.codeSlot];
    if (!example) return;

    const first = 'html';
    const tabs = ['html', 'css', 'js']
      .map((name) => `<button class="code-tab${name === first ? ' is-active' : ''}" type="button" role="tab" aria-selected="${name === first}" data-lang="${name}">${name.toUpperCase()}</button>`)
      .join('');

    const panels = ['html', 'css', 'js']
      .map((name) => `<pre class="code-body${name === first ? ' is-active' : ''}" data-lang-panel="${name}" role="tabpanel"><code>${highlight(example[name], name)}</code></pre>`)
      .join('');

    slot.innerHTML = `
      <div class="code-panel">
        <div class="code-bar">
          <div class="code-tabs" role="tablist" aria-label="Code source">${tabs}</div>
          <button class="code-copy" type="button" data-copy-code>${t('copy_code')}</button>
        </div>
        ${panels}
      </div>`;
  });
}

function initCodeUI() {
  document.addEventListener('click', async (e) => {
    const tab = e.target.closest('.code-tab');
    if (tab) {
      const panel = tab.closest('.code-panel');
      panel.querySelectorAll('.code-tab').forEach((el) => {
        const active = el === tab;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-selected', String(active));
      });
      const name = tab.dataset.lang;
      panel.querySelectorAll('.code-body').forEach((body) => {
        body.classList.toggle('is-active', body.dataset.langPanel === name);
      });
      return;
    }

    const copy = e.target.closest('[data-copy-code]');
    if (!copy) return;
    const panel = copy.closest('.code-panel');
    const code = panel.querySelector('.code-body.is-active code');
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.dataset.copied = 'true';
      copy.textContent = t('copied_code');
      clearTimeout(copy._timer);
      copy._timer = setTimeout(() => {
        delete copy.dataset.copied;
        copy.textContent = t('copy_code');
      }, 1400);
    } catch {
      copy.textContent = t('copy_code');
    }
  });
}

/* ---------------------------------------------------------
   Reveal on scroll; the hero shows up immediately.
   --------------------------------------------------------- */
function initReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = $$('.reveal');

  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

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
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

  scrollItems.forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------
   Demos
   --------------------------------------------------------- */
function initDraggables() {
  dragify('#free', { bounds: '#free-area', threshold: 4 });
  dragify('#free-axis', { bounds: '#free-area', axis: 'x', threshold: 4 });
}

function initDropzone() {
  const trash = byId('trash-item');
  if (!trash) return;

  dragify(trash, { revert: true, threshold: 2 });

  dropify('#bin', {
    accept: '.trash',
    canDrop: ({ item }) => item.id === 'trash-item',
    capture: true,
    onDrop({ item, zone }) {
      zone.querySelector('.hint')?.remove();
      item.dataset.dropped = 'true';
      item.textContent = t('dropped');
      item.style.cursor = 'default';
      item.setAttribute('aria-label', t('dropped'));
    },
    onReject({ zone }) {
      zone.classList.add('dragly-reject');
      setTimeout(() => zone.classList.remove('dragly-reject'), 350);
    },
  });
}

function initSortables() {
  sortify('#list', { item: 'li', animation: 180 });
  sortify('#grid', { item: '.sortable-item', animation: 180 });
  sortify('#palette', { group: { name: 'kanban', pull: 'clone', put: false }, item: 'li', animation: 180 });
  sortify('#todo', { group: 'kanban', item: 'li', animation: 180 });
  sortify('#done', { group: 'kanban', item: 'li', animation: 180 });
}

initTheme();
renderCodePanels();
initCodeUI();
initCopy();
initLang();
initNav();
initDraggables();
initDropzone();
initSortables();
applyI18n();
initReveal();
