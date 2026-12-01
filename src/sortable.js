import { $, $$, toElements, prefersReducedMotion, scrollParent, autoScrollAt, liveAnnounce } from './core/utils.js';

export const sortables = new Set();

const DEFAULTS = {
  item: ':scope > *',
  handle: null,
  group: null, // string | { name, pull: true|false|'clone', put: true|false }
  disabled: false,
  threshold: 0,
  delay: 0,
  delayOnTouchOnly: true,
  dragClass: 'dragly-sorting',
  placeholderClass: 'dragly-placeholder',
  ghostClass: 'dragly-ghost',
  animation: 180,
  scroll: true,
  scrollThreshold: 40,
  scrollSpeed: 18,
  announcements: null,
  onStart: null,
  onSort: null,
  onEnd: null,
};

const defaultAnnouncements = {
  pick: ({ index, total }) => `Picked up item ${index + 1} of ${total}. Use arrows to move, Escape to cancel.`,
  move: ({ index, total }) => `Moved to position ${index + 1} of ${total}.`,
  drop: ({ index, total }) => `Dropped at position ${index + 1} of ${total}.`,
  cancel: 'Sort cancelled.',
};

function getAnn(opts, key, payload) {
  const a = { ...defaultAnnouncements, ...opts.announcements };
  const v = a[key];
  return typeof v === 'function' ? v(payload) : v;
}

function normGroup(g) {
  if (!g) return null;
  if (typeof g === 'string') return { name: g, pull: true, put: true };
  return { name: g.name, pull: g.pull ?? true, put: g.put ?? true };
}

function sameGroup(a, b) {
  const ga = normGroup(a.opts.group);
  const gb = normGroup(b.opts.group);
  if (!ga || !gb || ga.name !== gb.name) return false;
  return true;
}

export class Sortable {
  constructor(target, options = {}) {
    this.list = $(target);
    if (!this.list) throw new Error('[dragly] liste introuvable');
    this.opts = { ...DEFAULTS, ...options };
    this.enabled = !this.opts.disabled;
    this.item = null;
    this._placeholder = null;

    this._onDown = this._onDown.bind(this);
    this._onMove = this._onMove.bind(this);
    this._onUp = this._onUp.bind(this);
    this._onKeyDown = this._onKeyDown.bind(this);

    this.list.addEventListener('pointerdown', this._onDown);
    this.list.addEventListener('keydown', this._onKeyDown);
    this.list.style.userSelect = 'none';
    this.list.style.touchAction = 'none';

    if (!this.list.hasAttribute('role')) this.list.setAttribute('role', 'list');
    this._syncA11y();
    sortables.add(this);
  }

  _items(container = this.list) {
    return toElements(container.children, this.opts.item).filter((el) => el !== this._placeholder && !el.classList.contains(this.opts.ghostClass));
  }

  _syncA11y() {
    for (const el of this._items()) {
      if (!el.hasAttribute('tabindex')) el.tabIndex = 0;
      if (!el.hasAttribute('role')) el.setAttribute('role', 'listitem');
      el.setAttribute('aria-grabbed', el === this.item ? 'true' : 'false');
    }
  }

  _delayApplies(e) {
    if (!this.opts.delay) return false;
    return this.opts.delayOnTouchOnly ? e.pointerType === 'touch' : true;
  }

  _onDown(e) {
    if (!this.enabled || this.item || this._pending) return;
    if (e.button !== undefined && e.button !== 0) return;
    if (this.opts.handle && !e.target.closest?.(this.opts.handle)) return;

    const item = e.target.closest(this.opts.item);
    if (!item || item === this.list || !this.list.contains(item)) return;
    e.preventDefault();

    this._pendingItem = item;
    this._pid = e.pointerId;
    this._startX = e.clientX;
    this._startY = e.clientY;
    this._startEvent = e;

    if (this.opts.threshold > 0 || this._delayApplies(e)) {
      this._pending = true;
      this._thresholdMet = this.opts.threshold <= 0;
      item.setPointerCapture?.(e.pointerId);
      item.addEventListener('pointermove', this._onPendingMove);
      item.addEventListener('pointerup', this._onPendingUp);
      item.addEventListener('pointercancel', this._onPendingUp);
      if (this._delayApplies(e)) {
        this._delayTimer = window.setTimeout(() => {
          this._delayTimer = null;
          if (this._pending && this._thresholdMet) this._beginDrag(this._pendingItem, this._startEvent);
        }, this.opts.delay);
      }
      if (this.opts.threshold <= 0 && !this._delayApplies(e)) this._beginDrag(item, e);
      return;
    }

    this._beginDrag(item, e);
  }

  _onPendingMove = (e) => {
    if (!this._pending || e.pointerId !== this._pid) return;
    if (!this._thresholdMet && Math.hypot(e.clientX - this._startX, e.clientY - this._startY) >= this.opts.threshold) {
      this._thresholdMet = true;
      if (!this.opts.delay || !this._delayApplies(e) || !this._delayTimer) {
        this._clearPendingListeners(this._pendingItem);
        this._beginDrag(this._pendingItem, e);
      }
    }
  };

  _onPendingUp = (e) => {
    if (!this._pending || e.pointerId !== this._pid) return;
    this._cancelPending();
  };

  _cancelPending() {
    if (this._delayTimer) { clearTimeout(this._delayTimer); this._delayTimer = null; }
    this._clearPendingListeners(this._pendingItem);
    this._pending = false;
    this._pendingItem = null;
  }

  _clearPendingListeners(item) {
    if (!item) return;
    item.removeEventListener('pointermove', this._onPendingMove);
    item.removeEventListener('pointerup', this._onPendingUp);
    item.removeEventListener('pointercancel', this._onPendingUp);
  }

  _beginDrag(item, e) {
    this._pending = false;
    if (this._delayTimer) { clearTimeout(this._delayTimer); this._delayTimer = null; }
    this._clearPendingListeners(item);
    this._pendingItem = null;
    if (!this.enabled) return;

    const group = normGroup(this.opts.group);
    this._isClone = group?.pull === 'clone';

    this.item = this._isClone ? item.cloneNode(true) : item;
    this._sourceItem = item;
    this._pid = e.pointerId;
    this._fromList = this.list;
    this._activeList = this.list;
    this._startIndex = this._items().indexOf(item);
    this._pointerType = e.pointerType || 'mouse';

    const rect = item.getBoundingClientRect();
    this._offsetX = e.clientX - rect.left;
    this._offsetY = e.clientY - rect.top;

    this._placeholder = document.createElement(item.tagName === 'LI' ? 'li' : 'div');
    this._placeholder.className = this.opts.placeholderClass;
    this._placeholder.setAttribute('aria-hidden', 'true');
    Object.assign(this._placeholder.style, { width: `${rect.width}px`, height: `${rect.height}px`, pointerEvents: 'none' });

    if (this._isClone) {
      this._sourceItem.classList.add(this.opts.ghostClass);
      item.parentNode.insertBefore(this._placeholder, item.nextSibling);
    } else {
      item.parentNode.insertBefore(this._placeholder, item.nextSibling);
    }

    const dragItem = this.item;
    dragItem.classList.add(this.opts.dragClass);
    Object.assign(dragItem.style, {
      position: 'fixed', left: `${rect.left}px`, top: `${rect.top}px`,
      width: `${rect.width}px`, height: `${rect.height}px`,
      zIndex: '1000', pointerEvents: 'none', margin: '0',
    });

    document.body.appendChild(dragItem);
    dragItem.setPointerCapture?.(e.pointerId);
    dragItem.addEventListener('pointermove', this._onMove);
    dragItem.addEventListener('pointerup', this._onUp);
    dragItem.addEventListener('pointercancel', this._onUp);
    window.addEventListener('keydown', this._onEsc, true);

    this._syncA11y();
    const payload = this._payload(e, this.list);
    this.opts.onStart?.(payload);
    liveAnnounce(getAnn(this.opts, 'pick', { index: this._startIndex, total: this._items(this._fromList).length + (this._isClone ? 0 : 0) }));
  }

  _payload(event, toList) {
    const to = toList || this._placeholder?.parentNode || this.list;
    const toSortable = this._sortableForList(to) || this;
    const order = toSortable._items();
    const newIndex = order.indexOf(this.item);
    return {
      list: to, item: this.item, from: this._fromList, to,
      order, event, pointerType: this._pointerType || 'mouse',
      oldIndex: this._startIndex, newIndex, clone: this._isClone,
    };
  }

  _onEsc = (e) => {
    if (e.key === 'Escape' && this.item) { e.preventDefault(); this._cancelDrag(e); }
  };

  _onMove(e) {
    if (!this.item || e.pointerId !== this._pid) return;
    this.item.style.left = `${e.clientX - this._offsetX}px`;
    this.item.style.top = `${e.clientY - this._offsetY}px`;

    const targetSortable = this._findSortableAt(e.clientX, e.clientY);
    if (targetSortable) {
      this._activeList = targetSortable.list;
      const moved = targetSortable._placePlaceholder(e.clientX, e.clientY, this._placeholder);
      if (moved) {
        const payload = this._payload(e, targetSortable.list);
        this.opts.onSort?.(payload);
        if (targetSortable !== this) targetSortable.opts.onSort?.(payload);
      }
    }

    if (this.opts.scroll) {
      autoScrollAt(scrollParent(this._activeList || this.list), e.clientX, e.clientY, this.opts.scrollThreshold, this.opts.scrollSpeed);
    }
  }

  _onUp(e) {
    if (!this.item || e.pointerId !== this._pid) return;
    if (e.type === 'pointercancel') { this._cancelDrag(e); return; }
    this._finishDrag(e, false);
  }

  _cancelDrag(e) {
    if (!this.item) return;
    const item = this.item;
    item.removeEventListener('pointermove', this._onMove);
    item.removeEventListener('pointerup', this._onUp);
    item.removeEventListener('pointercancel', this._onUp);
    window.removeEventListener('keydown', this._onEsc, true);

    if (this._isClone) {
      item.remove();
      this._sourceItem?.classList.remove(this.opts.ghostClass);
    } else {
      const fromItems = this._items(this._fromList);
      const ref = fromItems[this._startIndex] || null;
      this._fromList.insertBefore(item, ref);
    }

    this._placeholder?.remove();
    this._cleanupItem(item);
    this.item = null; this._placeholder = null;
    this._syncA11y();
    liveAnnounce(getAnn(this.opts, 'cancel', {}));
    this.opts.onEnd?.({ ...this._payload(e, this._fromList), newIndex: this._startIndex, cancelled: true });
  }

  _finishDrag(e, cancelled) {
    const item = this.item;
    item.removeEventListener('pointermove', this._onMove);
    item.removeEventListener('pointerup', this._onUp);
    item.removeEventListener('pointercancel', this._onUp);
    window.removeEventListener('keydown', this._onEsc, true);

    const toList = this._placeholder?.parentNode || this.list;
    const toSortable = this._sortableForList(toList) || this;
    this._placeholder.parentNode.insertBefore(item, this._placeholder);
    this._placeholder.remove();
    this._placeholder = null;
    if (this._isClone) this._sourceItem?.classList.remove(this.opts.ghostClass);
    this._cleanupItem(item);

    this.item = null;
    this._syncA11y();
    toSortable._syncA11y();

    const payload = { ...this._payload(e, toList), cancelled: false };
    payload.newIndex = toSortable._items().indexOf(item);
    payload.order = toSortable._items();
    this.opts.onEnd?.(payload);
    if (toSortable !== this) toSortable.opts.onEnd?.(payload);
    liveAnnounce(getAnn(this.opts, 'drop', { index: payload.newIndex, total: payload.order.length }));
  }

  _cleanupItem(item) {
    item.classList.remove(this.opts.dragClass);
    Object.assign(item.style, { position: '', left: '', top: '', width: '', height: '', zIndex: '', pointerEvents: '', margin: '' });
  }

  _findSortableAt(x, y) {
    if (this._pointInList(this.list, x, y)) return this;
    for (const s of sortables) {
      if (!s.enabled || s === this) continue;
      if (!sameGroup(this, s)) continue;
      const sg = normGroup(this.opts.group);
      const tg = normGroup(s.opts.group);
      if (sg?.pull === false) continue;
      if (tg?.put === false) continue;
      if (this._pointInList(s.list, x, y)) return s;
    }
    return this._pointInList(this.list, x, y) ? this : null;
  }

  _pointInList(list, x, y) {
    const rect = list.getBoundingClientRect();
    return x >= rect.left - 24 && x <= rect.right + 24 && y >= rect.top - 24 && y <= rect.bottom + 24;
  }

  _sortableForList(list) {
    for (const s of sortables) if (s.list === list) return s;
    return null;
  }

  _layoutAxis() {
    const items = this._items();
    if (items.length < 2) return 'y';
    const rects = items.slice(0, 4).map((el) => el.getBoundingClientRect());
    let sameRow = true;
    for (let i = 1; i < rects.length; i++) if (Math.abs(rects[i].top - rects[0].top) > 8) { sameRow = false; break; }
    if (sameRow) return 'x';
    let sameCol = true;
    for (let i = 1; i < rects.length; i++) if (Math.abs(rects[i].left - rects[0].left) > 8) { sameCol = false; break; }
    return sameCol ? 'y' : 'grid';
  }

  _placePlaceholder(x, y, placeholder) {
    const items = this._items();
    if (items.length === 0) {
      if (placeholder.parentNode !== this.list) { this.list.appendChild(placeholder); return true; }
      return false;
    }
    const axis = this._layoutAxis();
    let index = items.length;
    for (let i = 0; i < items.length; i++) {
      const rect = items[i].getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const sameRow = Math.abs(y - cy) <= rect.height / 2;
      if (axis === 'x') { if (x < cx) { index = i; break; } }
      else if (axis === 'y') { if (y < cy) { index = i; break; } }
      else { if (sameRow) { if (x < cx) { index = i; break; } } else if (y < cy) { index = i; break; } }
    }
    const currentIndex = items.indexOf(placeholder);
    const ref = items[index] || null;
    if (ref === placeholder || placeholder.nextSibling === ref) return false;
    if (currentIndex !== -1 && (index === currentIndex || index === currentIndex + 1)) return false;
    const prev = this._snapshotPositions();
    this.list.insertBefore(placeholder, ref);
    this._animateFrom(prev);
    return true;
  }

  _snapshotPositions() {
    const map = new Map();
    for (const el of this._items()) map.set(el, el.getBoundingClientRect());
    return map;
  }

  _animateFrom(prevPositions) {
    if (prefersReducedMotion() || !this.opts.animation) return;
    for (const el of this._items()) {
      const prev = prevPositions.get(el);
      if (!prev) continue;
      const next = el.getBoundingClientRect();
      const dx = prev.left - next.left;
      const dy = prev.top - next.top;
      if (!dx && !dy) continue;
      if (el._draglyAnim) { el._draglyAnim(); el._draglyAnim = null; }
      el.style.transition = 'none';
      el.style.transform = `translate(${dx}px, ${dy}px)`;
      requestAnimationFrame(() => {
        el.style.transition = `transform ${this.opts.animation}ms cubic-bezier(.2,.8,.2,1)`;
        el.style.transform = '';
        const clear = () => {
          if (el._draglyAnim !== clear) return;
          el.style.transition = ''; el.style.transform = '';
          el.removeEventListener('transitionend', clear); el._draglyAnim = null;
        };
        el._draglyAnim = clear;
        el.addEventListener('transitionend', clear);
        window.setTimeout(clear, this.opts.animation + 50);
      });
    }
  }

  _onKeyDown(e) {
    if (!this.enabled) return;
    const item = e.target.closest(this.opts.item);
    if (!item || !this.list.contains(item)) return;
    const items = this._items();
    const index = items.indexOf(item);
    if (index < 0) return;

    const key = e.key;
    let nextIndex = -1;
    if (key === 'ArrowUp' || key === 'ArrowLeft') nextIndex = index - 1;
    if (key === 'ArrowDown' || key === 'ArrowRight') nextIndex = index + 1;
    if (key === 'Home') nextIndex = 0;
    if (key === 'End') nextIndex = items.length - 1;

    if (nextIndex >= 0 && nextIndex < items.length && nextIndex !== index) {
      e.preventDefault();
      const prev = this._snapshotPositions();
      const ref = items[nextIndex];
      if (nextIndex < index) this.list.insertBefore(item, ref);
      else this.list.insertBefore(item, ref.nextSibling);
      this._animateFrom(prev);
      item.focus();
      this._syncA11y();
      const order = this.order();
      const ni = order.indexOf(item);
      this.opts.onSort?.({ list: this.list, item, from: this.list, to: this.list, order, event: e, oldIndex: index, newIndex: ni, pointerType: 'keyboard' });
      liveAnnounce(getAnn(this.opts, 'move', { index: ni, total: order.length }));
    }
  }

  order() { return this._items(); }
  toArray(attr = 'id') { return this._items().map((el) => el.getAttribute(attr) || ''); }
  sort(order, attr = 'id') {
    const items = this._items();
    const map = new Map(items.map((el) => [el.getAttribute(attr) || '', el]));
    for (const id of order) { const el = map.get(String(id)); if (el) this.list.appendChild(el); }
    return this;
  }
  serialize(attr = 'id') { return { order: this.toArray(attr) }; }

  enable() { this.enabled = true; return this; }
  disable() { this.enabled = false; return this; }

  destroy() {
    this.disable();
    this._cancelPending();
    if (this.item && this._placeholder) {
      this._placeholder.parentNode?.insertBefore(this.item, this._placeholder);
      this._placeholder.remove();
      this._cleanupItem(this.item);
      this.item = null; this._placeholder = null;
    }
    this.list.removeEventListener('pointerdown', this._onDown);
    this.list.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keydown', this._onEsc, true);
    this.list.style.userSelect = '';
    this.list.style.touchAction = '';
    for (const el of toElements(this.list.children, this.opts.item)) el.removeAttribute('aria-grabbed');
    sortables.delete(this);
  }
}

export function sortify(target, options) {
  const els = $$(target);
  if (els.length <= 1) return new Sortable(els[0] || target, options);
  return els.map((el) => new Sortable(el, options));
}
