import { $, $$ } from './core/utils.js';

export const zones = new Set();

const DEFAULTS = {
  accept: null,
  canDrop: null,
  capture: false,
  disabled: false,
  hoverClass: 'dragly-over',
  onEnter: null,
  onLeave: null,
  onDrop: null,
  onReject: null,
};

export class DropZone {
  static hit(drag, x, y) {
    for (const zone of [...zones].reverse()) {
      if (!zone.enabled) continue;
      if (zone.opts.accept && !drag.el.matches(zone.opts.accept)) continue;
      const rect = zone.el.getBoundingClientRect();
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return zone;
    }
    return null;
  }

  constructor(target, options = {}) {
    this.el = $(target);
    if (!this.el) throw new Error('[dragly] zone introuvable');
    this.opts = { ...DEFAULTS, ...options };
    this.enabled = !this.opts.disabled;
    zones.add(this);
  }

  canDrop(drag, event) {
    if (this.opts.accept && !drag.el.matches(this.opts.accept)) return false;
    if (this.opts.canDrop) return !!this.opts.canDrop({ item: drag.el, zone: this.el, drag, event });
    return true;
  }

  _enter(drag) {
    this.el.classList.add(this.opts.hoverClass);
    this.opts.onEnter?.({ item: drag.el, zone: this.el, drag });
  }

  _leave(drag) {
    this.el.classList.remove(this.opts.hoverClass);
    this.opts.onLeave?.({ item: drag.el, zone: this.el, drag });
  }

  _drop(drag, event) {
    this.opts.onDrop?.({ item: drag.el, zone: this.el, event, drag });
  }

  _reject(drag, event) {
    this.opts.onReject?.({ item: drag.el, zone: this.el, event, drag });
  }

  enable() { this.enabled = true; return this; }
  disable() { this.enabled = false; return this; }

  destroy() {
    this.disable();
    zones.delete(this);
    this.el.classList.remove(this.opts.hoverClass);
  }
}

export function dropify(target, options) {
  const els = $$(target);
  if (els.length <= 1) return new DropZone(els[0] || target, options);
  return els.map((el) => new DropZone(el, options));
}
