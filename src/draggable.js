import { $, $$, clamp, scrollParent, autoScrollAt, liveAnnounce } from './core/utils.js';
import { DropZone } from './dropzone.js';

const DEFAULTS = {
  handle: null,
  bounds: null,
  axis: 'both',
  revert: false,
  disabled: false,
  threshold: 0,
  delay: 0,
  delayOnTouchOnly: true,
  scroll: true,
  scrollThreshold: 40,
  scrollSpeed: 18,
  keyboard: true,
  keyboardStep: 20,
  announcements: null,
  dragClass: 'dragly-dragging',
  onStart: null,
  onDrag: null,
  onEnd: null,
};

const defaultAnnouncements = {
  pick: 'Draggable item grabbed. Use arrow keys to move, Enter to drop, Escape to cancel.',
  move: ({ x, y }) => `Moved to ${Math.round(x)}, ${Math.round(y)}.`,
  drop: ({ zone }) => zone ? 'Dropped on target.' : 'Dropped.',
  cancel: 'Drag cancelled.',
};

function getAnn(opts, key, payload) {
  const a = { ...defaultAnnouncements, ...opts.announcements };
  const v = a[key];
  return typeof v === 'function' ? v(payload) : v;
}

export class Draggable {
  constructor(target, options = {}) {
    this.el = $(target);
    if (!this.el) throw new Error('[dragly] élément introuvable');
    this.opts = { ...DEFAULTS, ...options };
    this.enabled = !this.opts.disabled;
    this.dragging = false;
    this._pending = false;
    this.x = 0;
    this.y = 0;
    this.zone = null;
    this._baseTransform = this.el.style.transform || '';

    this._onDown = this._onDown.bind(this);
    this._onMove = this._onMove.bind(this);
    this._onUp = this._onUp.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);

    this.el.addEventListener('pointerdown', this._onDown);
    this.el.addEventListener('keydown', this._onKeyDown);
    this.el.style.touchAction = this.opts.handle ? 'manipulation' : 'none';
    this.el.style.userSelect = 'none';
    if (this.opts.keyboard && !this.el.hasAttribute('tabindex')) this.el.tabIndex = 0;
    if (this.opts.keyboard) this.el.setAttribute('aria-grabbed', 'false');
  }

  _delayApplies(e) {
    if (!this.opts.delay) return false;
    return this.opts.delayOnTouchOnly ? e.pointerType === 'touch' : true;
  }

  _onDown(e) {
    if (!this.enabled || this.dragging || this._pending) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (this.opts.handle) {
      const handle = e.target.closest?.(this.opts.handle);
      if (!handle || !this.el.contains(handle)) return;
    }

    this._startEvent = e;
    this._pid = e.pointerId;
    this._startX = e.clientX;
    this._startY = e.clientY;

    if (this.opts.threshold > 0 || this._delayApplies(e)) {
      this._pending = true;
      this._thresholdMet = this.opts.threshold <= 0;
      this.el.setPointerCapture?.(e.pointerId);
      this.el.addEventListener('pointermove', this._onPendingMove);
      this.el.addEventListener('pointerup', this._onPendingUp);
      this.el.addEventListener('pointercancel', this._onPendingUp);
      if (this._delayApplies(e)) {
        this._delayTimer = window.setTimeout(() => {
          this._delayTimer = null;
          if (this._pending && this._thresholdMet) this._beginDrag(this._startEvent);
        }, this.opts.delay);
      }
      if (this.opts.threshold <= 0 && !this._delayApplies(e)) this._beginDrag(e);
      return;
    }

    e.preventDefault();
    this._beginDrag(e);
  }

  _onPendingMove = (e) => {
    if (!this._pending || e.pointerId !== this._pid) return;
    const dx = e.clientX - this._startX;
    const dy = e.clientY - this._startY;
    if (!this._thresholdMet && Math.hypot(dx, dy) >= this.opts.threshold) {
      this._thresholdMet = true;
      if (!this.opts.delay || !this._delayApplies(e) || !this._delayTimer) {
        this._clearPendingListeners();
        this._beginDrag(e);
      }
    }
  };

  _onPendingUp = (e) => {
    if (!this._pending || e.pointerId !== this._pid) return;
    this._cancelPending();
  };

  _cancelPending() {
    if (this._delayTimer) { clearTimeout(this._delayTimer); this._delayTimer = null; }
    this._clearPendingListeners();
    this._pending = false;
  }

  _clearPendingListeners() {
    this.el.removeEventListener('pointermove', this._onPendingMove);
    this.el.removeEventListener('pointerup', this._onPendingUp);
    this.el.removeEventListener('pointercancel', this._onPendingUp);
  }

  _beginDrag(e) {
    this._pending = false;
    if (this._delayTimer) { clearTimeout(this._delayTimer); this._delayTimer = null; }
    this._clearPendingListeners();
    if (!this.enabled) return;

    this.dragging = true;
    this._pid = e.pointerId;
    this._startX = e.clientX;
    this._startY = e.clientY;
    this._originX = this.x;
    this._originY = this.y;
    this._pointerType = e.pointerType || 'mouse';

    const rect = this.el.getBoundingClientRect();
    this._base = { left: rect.left - this.x, top: rect.top - this.y, width: rect.width, height: rect.height };

    this.el.setPointerCapture?.(e.pointerId);
    this.el.classList.add(this.opts.dragClass);
    this.el.setAttribute('aria-grabbed', 'true');
    this.el.addEventListener('pointermove', this._onMove);
    this.el.addEventListener('pointerup', this._onUp);
    this.el.addEventListener('pointercancel', this._onUp);
    window.addEventListener('keydown', this._onEsc, true);

    this.opts.onStart?.({ el: this.el, x: this.x, y: this.y, event: e, pointerType: this._pointerType });
  }

  _onEsc = (e) => {
    if (e.key === 'Escape' && this.dragging) {
      e.preventDefault();
      this._cancelDrag(e);
    }
  };

  _onMove(e) {
    if (!this.dragging || e.pointerId !== this._pid) return;

    let dx = e.clientX - this._startX;
    let dy = e.clientY - this._startY;
    if (this.opts.axis === 'x') dy = 0;
    if (this.opts.axis === 'y') dx = 0;

    [this.x, this.y] = this._clamp(this._originX + dx, this._originY + dy);
    this._applyTransform();
    this._updateZone();

    if (this.opts.scroll) autoScrollAt(scrollParent(this.el), e.clientX, e.clientY, this.opts.scrollThreshold, this.opts.scrollSpeed);

    this.opts.onDrag?.({
      el: this.el, x: this.x, y: this.y,
      zone: this.zone ? this.zone.el : null, event: e, pointerType: this._pointerType,
    });
  }

  _finishDrag(e, cancelled = false) {
    this.dragging = false;
    window.removeEventListener('keydown', this._onEsc, true);
    if (e?.pointerId != null && this.el.hasPointerCapture?.(e.pointerId)) this.el.releasePointerCapture(e.pointerId);
    this.el.classList.remove(this.opts.dragClass);
    this.el.setAttribute('aria-grabbed', 'false');
    this.el.removeEventListener('pointermove', this._onMove);
    this.el.removeEventListener('pointerup', this._onUp);
    this.el.removeEventListener('pointercancel', this._onUp);

    const zone = this.zone;
    if (zone) { zone._leave(this); this.zone = null; }

    if (cancelled) {
      this.x = this._originX;
      this.y = this._originY;
      this._applyTransform();
      liveAnnounce(getAnn(this.opts, 'cancel', { el: this.el }));
      this.opts.onEnd?.({ el: this.el, x: this.x, y: this.y, zone: null, event: e, pointerType: this._pointerType || 'mouse', cancelled: true });
      return;
    }

    if (zone) {
      const can = zone.canDrop(this);
      if (can) {
        zone._drop(this, e);
        if (zone.opts.capture) { zone.el.appendChild(this.el); this.resetPosition(); }
      } else {
        zone._reject(this, e);
        if (this.opts.revert) this.resetPosition(true);
      }
      this.opts.onEnd?.({ el: this.el, x: this.x, y: this.y, zone: can ? zone.el : null, event: e, pointerType: this._pointerType || 'mouse', cancelled: false });
      return;
    }

    if (this.opts.revert) this.resetPosition(true);
    this.opts.onEnd?.({ el: this.el, x: this.x, y: this.y, zone: null, event: e, pointerType: this._pointerType || 'mouse', cancelled: false });
  }

  _onUp(e) {
    if (!this.dragging || e.pointerId !== this._pid) return;
    this._finishDrag(e, e.type === 'pointercancel');
  }

  _cancelDrag(e) {
    if (!this.dragging) return;
    this._finishDrag(e, true);
  }

  _onKeyDown(e) {
    if (!this.opts.keyboard || !this.enabled) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      this._keyboardGrabbed = !this._keyboardGrabbed;
      if (this._keyboardGrabbed) {
        this._originX = this.x; this._originY = this.y;
        this.el.setAttribute('aria-grabbed', 'true');
        liveAnnounce(getAnn(this.opts, 'pick', { el: this.el }));
        this.opts.onStart?.({ el: this.el, x: this.x, y: this.y, event: e, pointerType: 'keyboard' });
      } else {
        const zone = DropZone.hit(this, ...this._center());
        const can = zone?.canDrop(this);
        if (zone) zone._leave(this);
        this.zone = null;
        if (zone && can) { zone._drop(this, e); if (zone.opts.capture) { zone.el.appendChild(this.el); this.resetPosition(); } }
        else if (zone) { zone._reject(this, e); }
        this.el.setAttribute('aria-grabbed', 'false');
        liveAnnounce(getAnn(this.opts, 'drop', { zone: can ? zone?.el : null }));
        this.opts.onEnd?.({ el: this.el, x: this.x, y: this.y, zone: can ? zone.el : null, event: e, pointerType: 'keyboard', cancelled: false });
      }
      return;
    }
    if (!this._keyboardGrabbed) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      this._keyboardGrabbed = false;
      this.x = this._originX; this.y = this._originY; this._applyTransform();
      this.el.setAttribute('aria-grabbed', 'false');
      liveAnnounce(getAnn(this.opts, 'cancel', { el: this.el }));
      this.opts.onEnd?.({ el: this.el, x: this.x, y: this.y, zone: null, event: e, pointerType: 'keyboard', cancelled: true });
      return;
    }
    const step = e.shiftKey ? this.opts.keyboardStep * 4 : this.opts.keyboardStep;
    let dx = 0, dy = 0;
    if (e.key === 'ArrowLeft') dx = -step;
    else if (e.key === 'ArrowRight') dx = step;
    else if (e.key === 'ArrowUp') dy = -step;
    else if (e.key === 'ArrowDown') dy = step;
    else return;
    e.preventDefault();
    if (this.opts.axis === 'x') dy = 0;
    if (this.opts.axis === 'y') dx = 0;
    const rect = this.el.getBoundingClientRect();
    this._base = { left: rect.left - this.x, top: rect.top - this.y, width: rect.width, height: rect.height };
    [this.x, this.y] = this._clamp(this.x + dx, this.y + dy);
    this._applyTransform();
    this._updateZone();
    this.opts.onDrag?.({ el: this.el, x: this.x, y: this.y, zone: this.zone?.el || null, event: e, pointerType: 'keyboard' });
  }

  _center() {
    const r = this.el.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
  }

  _applyTransform() {
    const translate = `translate(${this.x}px, ${this.y}px)`;
    this.el.style.transform = [this._baseTransform, translate].filter(Boolean).join(' ');
  }

  _computeBounds() {
    const bounds = this.opts.bounds;
    if (!bounds) return null;
    if (bounds === 'window') return { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    const el = bounds === 'parent' ? this.el.parentElement : $(bounds);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
  }

  _clamp(x, y) {
    const bounds = this._computeBounds();
    if (!bounds) return [x, y];
    const base = this._base;
    const minX = bounds.left - base.left;
    const maxX = bounds.left + bounds.width - base.left - base.width;
    const minY = bounds.top - base.top;
    const maxY = bounds.top + bounds.height - base.top - base.height;
    return [
      clamp(x, Math.min(minX, maxX), Math.max(minX, maxX)),
      clamp(y, Math.min(minY, maxY), Math.max(minY, maxY)),
    ];
  }

  _updateZone() {
    const [cx, cy] = this._center();
    const zone = DropZone.hit(this, cx, cy);
    if (zone === this.zone) return;
    if (this.zone) this.zone._leave(this);
    this.zone = zone;
    if (zone) zone._enter(this);
  }

  resetPosition(animate = false) {
    this.x = 0; this.y = 0;
    if (animate) {
      const prevTransition = this.el.style.transition;
      this.el.style.transition = 'transform .25s ease';
      this.el.style.transform = this._baseTransform;
      window.setTimeout(() => { this.el.style.transition = prevTransition; }, 260);
      return;
    }
    this.el.style.transform = this._baseTransform;
  }

  enable() { this.enabled = true; return this; }
  disable() { this.enabled = false; return this; }

  destroy() {
    this.disable();
    this._cancelPending();
    this.el.removeEventListener('pointerdown', this._onDown);
    this.el.removeEventListener('keydown', this._onKeyDown);
    this.el.removeEventListener('pointermove', this._onMove);
    this.el.removeEventListener('pointerup', this._onUp);
    this.el.removeEventListener('pointercancel', this._onUp);
    window.removeEventListener('keydown', this._onEsc, true);
    this.el.classList.remove(this.opts.dragClass);
    this.el.style.touchAction = '';
    this.el.style.userSelect = '';
    this.el.style.transform = this._baseTransform;
    this.el.removeAttribute('aria-grabbed');
  }
}

export function dragify(target, options) {
  const els = $$(target);
  if (els.length <= 1) return new Draggable(els[0] || target, options);
  return els.map((el) => new Draggable(el, options));
}
