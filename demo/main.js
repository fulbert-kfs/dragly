import { dragify, dropify, sortify } from '../src/index.js';

const byId = (id) => document.getElementById(id);

const i18n = {
  fr: {
    cta_demo: 'Tester les démos', cta_api: 'Voir l’API', lang_label: 'EN', lang_aria: 'Switch to English',
    eyebrow: 'dragly / zero dependency',
    hero_title: 'Le drag and drop,<br>sans la complexité.',
    hero_lead: 'Une API en une ligne pour déplacer, déposer et trier. Souris, tactile, clavier, grilles, cross-list, clone, auto-scroll et animations FLIP, sans sacrifier la simplicité.',
    m1v: '1 ligne', m1l: 'pour démarrer', m2v: '0 dep', m2l: 'runtime, ESM/CJS/IIFE', m3v: 'A11y', m3l: 'clavier + aria-live', m4v: 'Avancé', m4l: 'clone, seuil, auto-init',
    demos_title: 'Démos interactives', demos_desc: 'Chaque bloc montre un cas réel. Même API simple, plus de capacités.',
    card1_title: 'Déplacement libre', free_any: 'Glisse-moi partout', free_x: 'Axe X seulement',
    card2_title: 'Dropzone avec capture', trash: 'Dépose-moi', drop_hint: 'Dépose ici', dropped: 'Déposé ✓',
    card3_title: 'Liste triable + clavier', card3_hint: 'focus puis flèches/Home/End',
    l1: 'Concevoir l’API', l2: 'Écrire les tests', l3: 'Polir la démo', l4: 'Publier sur npm',
    card4_title: 'Grille triable FLIP',
    kanban_title: 'Kanban cross-list + clone', kanban_desc: 'Même <code>group</code>, clone depuis la palette, auto-scroll près des bords, Escape pour annuler.',
    col_palette: 'Palette (clone)', col_todo: 'À faire', col_done: 'Terminé',
    k1: 'Idée', k2: 'Bug', k3: 'Feature', k4: 'Spécifier le README', k5: 'Ajouter les types .d.ts', k6: 'API dragify/dropify',
    api_title: 'API minimale', api_desc: 'Simple par défaut, options avancées seulement quand tu en as besoin.',
    th_fn: 'Fonction', th_role: 'Rôle', th_opts: 'Options clés',
    api_drag: 'Déplacer un ou plusieurs éléments', api_drop: 'Créer une zone de dépôt', api_sort: 'Trier liste/grille/kanban', api_auto: 'Initialiser via data attributes',
    footer: 'Dragly, MIT. Zéro dépendance. Souris, tactile, clavier.',
    copy: 'npm i dragly', copied: 'Copié ✓',
  },
  en: {
    cta_demo: 'Try the demos', cta_api: 'View API', lang_label: 'FR', lang_aria: 'Passer en français',
    eyebrow: 'dragly / zero dependency',
    hero_title: 'Drag and drop,<br>without the complexity.',
    hero_lead: 'A one-line API to move, drop, and sort. Mouse, touch, keyboard, grids, cross-list, clone, auto-scroll and FLIP animations, without sacrificing simplicity.',
    m1v: '1 line', m1l: 'to get started', m2v: '0 deps', m2l: 'runtime, ESM/CJS/IIFE', m3v: 'A11y', m3l: 'keyboard + aria-live', m4v: 'Advanced', m4l: 'clone, threshold, auto-init',
    demos_title: 'Interactive demos', demos_desc: 'Each block shows a real use case. Same simple API, more capabilities.',
    card1_title: 'Free drag', free_any: 'Drag me anywhere', free_x: 'X axis only',
    card2_title: 'Dropzone with capture', trash: 'Drop me', drop_hint: 'Drop here', dropped: 'Dropped ✓',
    card3_title: 'Sortable list + keyboard', card3_hint: 'focus then arrows/Home/End',
    l1: 'Design the API', l2: 'Write tests', l3: 'Polish the demo', l4: 'Publish to npm',
    card4_title: 'Sortable FLIP grid',
    kanban_title: 'Cross-list kanban + clone', kanban_desc: 'Same <code>group</code>, clone from palette, auto-scroll near edges, Escape to cancel.',
    col_palette: 'Palette (clone)', col_todo: 'To do', col_done: 'Done',
    k1: 'Idea', k2: 'Bug', k3: 'Feature', k4: 'Specify the README', k5: 'Add .d.ts types', k6: 'dragify/dropify API',
    api_title: 'Minimal API', api_desc: 'Simple by default, advanced options only when you need them.',
    th_fn: 'Function', th_role: 'Role', th_opts: 'Key options',
    api_drag: 'Move one or more elements', api_drop: 'Create a drop zone', api_sort: 'Sort list/grid/kanban', api_auto: 'Initialize via data attributes',
    footer: 'Dragly, MIT. Zero dependency. Mouse, touch, keyboard.',
    copy: 'npm i dragly', copied: 'Copied ✓',
  },
};

let lang = 'fr';

function t(key) { return i18n[lang][key] ?? key; }

function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key === 'trash' && el.textContent.includes('✓')) return; // preserve dropped state
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  const toggle = byId('lang-toggle');
  if (toggle) { toggle.textContent = t('lang_label'); toggle.setAttribute('aria-label', t('lang_aria')); }
  const copy = byId('copy-install');
  if (copy && !copy.textContent.includes('✓')) copy.innerHTML = `<span class="mono">${t('copy')}</span>`;
}

function initCopy() {
  const btn = byId('copy-install');
  btn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('npm i dragly');
      btn.innerHTML = `<span class="mono">${t('copied')}</span>`;
      setTimeout(() => { btn.innerHTML = `<span class="mono">${t('copy')}</span>`; }, 1400);
    } catch {
      btn.innerHTML = `<span class="mono">${t('copy')}</span>`;
    }
  });
}

function initLang() {
  byId('lang-toggle')?.addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    applyI18n();
  });
}

function initDraggables() {
  dragify('#free', { bounds: '#free-area', threshold: 4 });
  dragify('#free-axis', { bounds: '#free-area', axis: 'x', threshold: 4 });
}

function initDropzone() {
  const trash = byId('trash-item');
  dragify(trash, { revert: true, threshold: 2 });

  dropify('#bin', {
    accept: '.trash',
    canDrop: ({ item }) => item.id === 'trash-item',
    capture: true,
    onDrop({ item, zone }) {
      zone.querySelector('.hint')?.remove();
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

initCopy();
initLang();
initDraggables();
initDropzone();
initSortables();
applyI18n();
