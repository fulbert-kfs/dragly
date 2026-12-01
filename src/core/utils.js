export const $ = (target, root = document) =>
  typeof target === 'string' ? root.querySelector(target) : target;

export const $$ = (target, root = document) => {
  if (!target) return [];
  if (typeof target === 'string') return [...root.querySelectorAll(target)];
  if (target instanceof Element) return [target];
  if (NodeList.prototype.isPrototypeOf(target) || Array.isArray(target)) return [...target].filter((el) => el instanceof Element);
  return [];
};

export const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

export const toElements = (list, selector) =>
  [...list].filter((el) => el.nodeType === 1 && (!selector || el.matches(selector)));

export const isScrollable = (el) => {
  if (!el || el === document.body || el === document.documentElement) return false;
  const style = getComputedStyle(el);
  return /(auto|scroll|overlay)/.test(style.overflow + style.overflowY + style.overflowX);
};

export const scrollParent = (el) => {
  let parent = el?.parentElement;
  while (parent) {
    if (isScrollable(parent)) return parent;
    parent = parent.parentElement;
  }
  return document.scrollingElement || document.documentElement;
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function autoScrollAt(container, x, y, threshold = 40, maxSpeed = 18) {
  if (!container) return;
  const docScroll = container === document.scrollingElement || container === document.documentElement || container === document.body;
  const rect = docScroll
    ? { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight }
    : container.getBoundingClientRect();

  let dx = 0;
  let dy = 0;

  if (x < rect.left + threshold) dx = -((rect.left + threshold - x) / threshold) * maxSpeed;
  else if (x > rect.right - threshold) dx = ((x - (rect.right - threshold)) / threshold) * maxSpeed;

  if (y < rect.top + threshold) dy = -((rect.top + threshold - y) / threshold) * maxSpeed;
  else if (y > rect.bottom - threshold) dy = ((y - (rect.bottom - threshold)) / threshold) * maxSpeed;

  dx = clamp(dx, -maxSpeed, maxSpeed);
  dy = clamp(dy, -maxSpeed, maxSpeed);

  if (dx || dy) {
    if (docScroll) {
      try { window.scrollBy(dx, dy); } catch { /* noop */ }
    } else {
      container.scrollLeft += dx;
      container.scrollTop += dy;
    }
  }
}

export const liveAnnounce = (() => {
  let el;
  return (msg) => {
    if (typeof document === 'undefined') return;
    if (!el) {
      el = document.getElementById('dragly-live') || document.createElement('div');
      el.id = 'dragly-live';
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-atomic', 'true');
      Object.assign(el.style, {
        position: 'fixed', width: '1px', height: '1px', overflow: 'hidden',
        clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', border: '0', padding: '0', margin: '-1px',
      });
      if (!el.parentNode) document.body.appendChild(el);
    }
    el.textContent = '';
    window.setTimeout(() => { el.textContent = msg; }, 20);
  };
})();
