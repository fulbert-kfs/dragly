import { dragify, dropify, sortify } from '../src/index.js';

const byId = (id) => document.getElementById(id);
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------------------------------------------------------
   Theme: follows the system until the user makes a choice.
   --------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const btn = byId('theme-toggle');
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (theme) => {
    root.dataset.theme = theme;
    btn?.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'
    );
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
   Navigation
   --------------------------------------------------------- */
function initNav() {
  const burger = byId('nav-burger');
  const links = byId('nav-links');

  burger?.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });

  $$('#nav-links a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('is-open');
      burger?.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------------------------------------------------------
   Scroll reveal, cancelled for reduced motion.
   --------------------------------------------------------- */
function initReveal() {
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
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  scrollItems.forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------
   Copy buttons
   --------------------------------------------------------- */
async function copyText(text, button, label = 'Copier') {
  try {
    await navigator.clipboard.writeText(text);
    button.classList.add('is-copied');
    const hasIcon = !!button.querySelector('.copy-ico');
    if (!hasIcon) {
      button.textContent = 'Copié ✓';
      setTimeout(() => {
        button.classList.remove('is-copied');
        button.textContent = label;
      }, 1400);
    } else {
      setTimeout(() => button.classList.remove('is-copied'), 1400);
    }
  } catch { /* clipboard unavailable */ }
}

function initCopy() {
  $$('.code-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.closest('.code')?.querySelector('pre code');
      if (code) copyText(code.textContent.trim(), btn);
    });
  });

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const isPill = btn.classList.contains('copy-pill');
      const ico = btn.querySelector('.copy-ico');
      const original = ico?.innerHTML;
      copyText(btn.dataset.copy, btn, isPill ? 'Copier' : undefined);
      if (isPill && ico) {
        ico.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
        setTimeout(() => { if (original) ico.innerHTML = original; }, 1400);
      }
    });
  });
}

/* ---------------------------------------------------------
   Demos
   --------------------------------------------------------- */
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
   Hero mascot: a little 3D ball that rolls along the canvas
   edge. Desktop (fine pointer) only and off for reduced motion.
   --------------------------------------------------------- */
function initHeroBuddy() {
  const buddy = document.querySelector('.bonhomme');
  const stage = byId('hero-stage');
  const hero = buddy?.closest('.hero');
  if (!buddy || !stage || !hero) return;

  const desktop = window.matchMedia('(min-width: 1100px) and (hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = window.matchMedia('(any-pointer: coarse)');

  const RADIUS = 27;
  const SPEED = 104;
  const RAD_TO_DEG = 180 / Math.PI;

  let frame = 0;
  let last = 0;
  let x = 0;
  let direction = 1;
  let roll = 0;
  let lean = 0;
  let lookX = 0;
  let lookY = 0;
  let aimX = 0;
  let aimY = 0;
  let pointerLooking = false;
  let pauseUntil = 0;
  let bumpTimer = 0;
  let inView = true;

  const halfRange = () => Math.max(60, stage.clientWidth / 2 - 80);

  const paint = () => {
    buddy.style.setProperty('--bx', `${(x * halfRange()).toFixed(1)}px`);
    buddy.style.setProperty('--roll', `${roll.toFixed(2)}deg`);
    buddy.style.setProperty('--lean', `${lean.toFixed(2)}deg`);
    buddy.style.setProperty('--look-x', lookX.toFixed(3));
    buddy.style.setProperty('--look-y', lookY.toFixed(3));
  };

  const bump = (now) => {
    buddy.classList.remove('is-bump');
    void buddy.offsetWidth;
    buddy.classList.add('is-bump');
    window.clearTimeout(bumpTimer);
    bumpTimer = window.setTimeout(() => buddy.classList.remove('is-bump'), 460);
    pauseUntil = now + 420;
  };

  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    if (!last) last = now;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    if (!desktop.matches || reduced.matches || document.hidden || !inView) return;

    if (now > pauseUntil) {
      const step = direction * SPEED * dt;
      x += step / halfRange();
      roll = (roll + (step / RADIUS) * RAD_TO_DEG) % 360;

      if (x >= 1) {
        x = 1;
        direction = -1;
        bump(now);
      } else if (x <= -1) {
        x = -1;
        direction = 1;
        bump(now);
      }
    }

    if (!pointerLooking) {
      aimX = direction * 0.72;
      aimY = 0.08;
    }

    const ease = Math.min(1, dt * 9);
    lookX += (aimX - lookX) * ease;
    lookY += (aimY - lookY) * ease;
    lean += (direction * 3.4 - lean) * Math.min(1, dt * 6);
    paint();
  };

  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    x = 0;
    direction = 1;
    roll = 0;
    lean = 0;
    lookX = 0;
    lookY = 0;
    aimX = 0;
    aimY = 0;
    pointerLooking = false;
    pauseUntil = 0;
    buddy.classList.remove('is-bump');
    paint();
  };

  const start = () => {
    if (frame) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };

  const ua = navigator.userAgent || '';
  const tabletLike =
    /iPad|Tablet|PlayBook|Silk/i.test(ua) ||
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ||
    (/Android/i.test(ua) && !/Mobile/i.test(ua));

  const sync = () => {
    // Touch devices are treated as mobile/tablet even when their width or
    // pointer media query looks desktop-like (iPad with a trackpad).
    const eligible =
      desktop.matches && !coarse.matches && navigator.maxTouchPoints === 0 && !tabletLike;
    document.documentElement.classList.toggle('has-hero-buddy', eligible);
    if (eligible && !reduced.matches) start();
    else stop();
  };

  hero.addEventListener('pointermove', (event) => {
    if (!desktop.matches || reduced.matches) return;
    const rect = stage.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2 + x * halfRange();
    const centerY = rect.top - 52 + RADIUS;
    pointerLooking = true;
    aimX = Math.max(-1, Math.min(1, (event.clientX - centerX) / 190));
    aimY = Math.max(-1, Math.min(1, (event.clientY - centerY) / 140));
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    pointerLooking = false;
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? true;
      if (inView) last = 0;
    }).observe(stage);
  }

  window.addEventListener('resize', paint, { passive: true });
  desktop.addEventListener('change', sync);
  coarse.addEventListener('change', sync);
  reduced.addEventListener('change', sync);

  paint();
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
        if (label) label.textContent = 'déposé ✓';
        if (hint) hint.textContent = 'dropify() a reçu la carte';
        setTimeout(() => instance.resetPosition(true), 420);
        setTimeout(() => {
          drop.classList.remove('is-filled');
          if (label) label.textContent = 'dropify()';
          if (hint) hint.textContent = 'Dépose la carte ici';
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

  dragify(token, { revert: true, threshold: 2 });

  dropify(bin, {
    accept: '.doc-token',
    capture: true,
    onDrop({ item, zone }) {
      const hint = zone.querySelector('.doc-bin-hint');
      hint?.remove();
      item.textContent = 'Déposé ✓';
      item.setAttribute('aria-label', 'Déposé');
      token.classList.add('is-captured');
    },
    onReject({ zone }) {
      zone.classList.add('dragly-reject');
      setTimeout(() => zone.classList.remove('dragly-reject'), 380);
    },
  });

  reset?.addEventListener('click', () => {
    token.classList.remove('is-captured');
    token.textContent = 'Dépose-moi';
    token.setAttribute('aria-label', 'Élément à déposer');
    token.style.transform = '';
    if (typeof token.resetPosition === 'function') token.resetPosition();

    const source = $('.drop-source');
    if (source && !source.contains(token)) source.appendChild(token);
    if (!bin.querySelector('.doc-bin-hint')) {
      const hint = document.createElement('span');
      hint.className = 'doc-bin-hint';
      hint.textContent = 'Dépose ici';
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

function initSmoothAnchors() {
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', id);
    });
  });
}

initTheme();
initNav();
initReveal();
initCopy();
initStageAmbience();
initHeroBuddy();
initHeroDemo();
initQuickList();
initDocDropzone();
initGrid();
initKanban();
initSmoothAnchors();
