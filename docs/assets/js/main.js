import { dragify, dropify, sortify } from './vendor/dragly.esm.js';
import { $, $$, byId, initNav, initReveal, initShare, initTheme, writeClipboard } from './ui.js';
import { initI18n, t } from './i18n-docs.js';

/* ---------------------------------------------------------
   Copy buttons
   --------------------------------------------------------- */
async function copyText(text, button) {
  if (!(await writeClipboard(text))) return false;

  button.classList.add('is-copied');

  if (button.querySelector('.copy-ico')) {
    setTimeout(() => button.classList.remove('is-copied'), 1400);
    return true;
  }

  button.textContent = t('Copié ✓');
  setTimeout(() => {
    button.classList.remove('is-copied');
    button.textContent = t('Copier');
  }, 1400);
  return true;
}

function initCopy() {
  $$('.code-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.closest('.code')?.querySelector('pre code');
      if (code) copyText(code.textContent.trim(), btn);
    });
  });

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ico = btn.querySelector('.copy-ico');
      const original = ico?.innerHTML;

      if (!(await copyText(btn.dataset.copy, btn))) return;
      if (!ico || !btn.classList.contains('copy-pill')) return;

      ico.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
      setTimeout(() => { if (original) ico.innerHTML = original; }, 1400);
    });
  });
}

/* ---------------------------------------------------------
   Hero canvas: pointer light, direct 1:1, no idle loop.
   --------------------------------------------------------- */
function initStageAmbience() {
  const stage = byId('hero-stage');
  if (!stage) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let frame = 0;
  let x = 0;
  let y = 0;

  const render = () => {
    frame = 0;
    stage.style.setProperty('--mx', `${x}px`);
    stage.style.setProperty('--my', `${y}px`);
  };

  const track = (event) => {
    const rect = stage.getBoundingClientRect();
    x = event.clientX - rect.left;
    y = event.clientY - rect.top;
    if (!frame) frame = requestAnimationFrame(render);
  };

  stage.addEventListener('pointerenter', (event) => {
    track(event);
    stage.classList.add('is-engaged');
  });
  stage.addEventListener('pointermove', track);
  stage.addEventListener('pointerleave', () => stage.classList.remove('is-engaged'));
}

/* ---------------------------------------------------------
   Hero mascot: fixed outside the canvas, top-right corner.
   Only the eyes follow the pointer. Desktop (fine pointer)
   only, hidden on touch devices.
   --------------------------------------------------------- */
function initHeroBuddy() {
  const buddy = document.querySelector('.bonhomme');
  const stage = byId('hero-stage');
  const hero = buddy?.closest('.hero');
  if (!buddy || !stage || !hero) return;

  const desktop = window.matchMedia('(min-width: 1100px) and (hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = window.matchMedia('(any-pointer: coarse)');

  const setLook = (x, y) => {
    buddy.style.setProperty('--look-x', x.toFixed(3));
    buddy.style.setProperty('--look-y', y.toFixed(3));
  };

  const ua = navigator.userAgent || '';
  const tabletLike =
    /iPad|Tablet|PlayBook|Silk/i.test(ua) ||
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ||
    (/Android/i.test(ua) && !/Mobile/i.test(ua));

  let eligible = false;

  const sync = () => {
    // Touch devices are treated as mobile/tablet even when their width or
    // pointer media query looks desktop-like (iPad with a trackpad).
    eligible =
      desktop.matches && !coarse.matches && navigator.maxTouchPoints === 0 && !tabletLike;
    document.documentElement.classList.toggle('has-hero-buddy', eligible);
    if (!eligible || reduced.matches) setLook(0, 0);
  };

  hero.addEventListener('pointermove', (event) => {
    if (!eligible || reduced.matches) return;
    const rect = buddy.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setLook(
      Math.max(-1, Math.min(1, (event.clientX - centerX) / 190)),
      Math.max(-1, Math.min(1, (event.clientY - centerY) / 140))
    );
  }, { passive: true });

  hero.addEventListener('pointerleave', () => setLook(0, 0));

  desktop.addEventListener('change', sync);
  coarse.addEventListener('change', sync);
  reduced.addEventListener('change', sync);

  setLook(0, 0);
  sync();
}

function initHeroDemo() {
  const stage = byId('hero-stage');
  const card = byId('hero-drag');
  const drop = byId('hero-drop');
  if (!stage || !card || !drop) return;

  const instance = dragify(card, {
    bounds: stage,
    threshold: 3,
    onStart() { stage.classList.add('is-dragging'); },
    onEnd({ zone }) {
      stage.classList.remove('is-dragging');
      if (zone) {
        drop.classList.add('is-filled');
        const label = drop.querySelector('.hero-drop-label');
        const hint = drop.querySelector('small');
        if (label) label.textContent = t('déposé ✓');
        if (hint) hint.textContent = t('dropify() a reçu la carte');
        setTimeout(() => instance.resetPosition(true), 420);
        setTimeout(() => {
          drop.classList.remove('is-filled');
          if (label) label.textContent = 'dropify()';
          if (hint) hint.textContent = t('Dépose la carte ici');
        }, 1900);
      }
    },
  });

  dropify(drop, { accept: '#hero-drag' });

  stage.addEventListener('dblclick', () => instance.resetPosition(true));
}

function initQuickList() {
  const list = byId('quick-list');
  if (!list) return;
  sortify(list, { item: 'li', animation: 180 });
}

function initDocDropzone() {
  const token = byId('doc-trash');
  const bin = byId('doc-bin');
  const reset = byId('doc-reset');
  if (!token || !bin) return;

  const tokenDrag = dragify(token, { revert: true, threshold: 2 });

  dropify(bin, {
    accept: '.doc-token',
    capture: true,
    onDrop({ item, zone }) {
      const hint = zone.querySelector('.doc-bin-hint');
      hint?.remove();
      item.textContent = t('Déposé ✓');
      item.setAttribute('aria-label', t('Déposé'));
      token.classList.add('is-captured');
    },
    onReject({ zone }) {
      zone.classList.add('dragly-reject');
      setTimeout(() => zone.classList.remove('dragly-reject'), 380);
    },
  });

  reset?.addEventListener('click', () => {
    token.classList.remove('is-captured');
    token.textContent = t('Dépose-moi');
    token.setAttribute('aria-label', t('Élément à déposer'));
    tokenDrag.resetPosition();

    const source = $('.drop-source');
    if (source && !source.contains(token)) source.appendChild(token);
    if (!bin.querySelector('.doc-bin-hint')) {
      const hint = document.createElement('span');
      hint.className = 'doc-bin-hint';
      hint.textContent = t('Dépose ici');
      bin.appendChild(hint);
    }
  });
}

function initGrid() {
  const grid = byId('doc-grid');
  if (!grid) return;
  sortify(grid, { item: '.grid-tile', animation: 180 });
}

function initKanban() {
  const palette = byId('doc-palette');
  const todo = byId('doc-todo');
  const done = byId('doc-done');
  if (!palette || !todo || !done) return;

  sortify(palette, {
    item: 'li',
    animation: 180,
    group: { name: 'kanban', pull: 'clone', put: false },
  });
  sortify(todo, { item: 'li', animation: 180, group: 'kanban' });
  sortify(done, { item: 'li', animation: 180, group: 'kanban' });
}

let syncTheme = () => {};
let syncNav = () => {};
let syncShare = () => {};

initI18n({
  onChange() {
    syncTheme();
    syncNav();
    syncShare();
  },
});
syncTheme = initTheme({
  getLabels: () => ({
    toLight: t('Passer au thème clair'),
    toDark: t('Passer au thème sombre'),
  }),
});
syncNav = initNav({
  getLabels: () => ({ open: t('Ouvrir le menu'), close: t('Fermer le menu') }),
});
syncShare = initShare({
  getLabels: () => ({
    share: t('Partager cette page'),
    copied: t('Lien copié'),
    shared: t('Lien partagé'),
  }),
});
initReveal();
initCopy();
initStageAmbience();
initHeroBuddy();
initHeroDemo();
initQuickList();
initDocDropzone();
initGrid();
initKanban();
