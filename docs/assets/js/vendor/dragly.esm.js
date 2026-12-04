/* Generated from src/index.js by npm run build:docs-vendor. Do not edit. */
var c = (n, t = document) => (typeof n == "string" ? t.querySelector(n) : n),
  _ = (n, t = document) =>
    n
      ? typeof n == "string"
        ? [...t.querySelectorAll(n)]
        : n instanceof Element
          ? [n]
          : NodeList.prototype.isPrototypeOf(n) || Array.isArray(n)
            ? [...n].filter((e) => e instanceof Element)
            : []
      : [],
  g = (n, t, e) => Math.max(t, Math.min(n, e)),
  C = (n, t) => [...n].filter((e) => e.nodeType === 1 && (!t || e.matches(t))),
  U = (n) => {
    if (!n || n === document.body || n === document.documentElement) return !1;
    let t = getComputedStyle(n);
    return /(auto|scroll|overlay)/.test(t.overflow + t.overflowY + t.overflowX);
  },
  E = (n) => {
    let t = n?.parentElement;
    for (; t; ) {
      if (U(t)) return t;
      t = t.parentElement;
    }
    return document.scrollingElement || document.documentElement;
  },
  S = () =>
    typeof window < "u" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
function L(n, t, e, i = 40, s = 18) {
  if (!n) return;
  let o =
      n === document.scrollingElement ||
      n === document.documentElement ||
      n === document.body,
    r = o
      ? {
          left: 0,
          top: 0,
          right: window.innerWidth,
          bottom: window.innerHeight,
        }
      : n.getBoundingClientRect(),
    l = 0,
    h = 0;
  if (
    (t < r.left + i
      ? (l = -((r.left + i - t) / i) * s)
      : t > r.right - i && (l = ((t - (r.right - i)) / i) * s),
    e < r.top + i
      ? (h = -((r.top + i - e) / i) * s)
      : e > r.bottom - i && (h = ((e - (r.bottom - i)) / i) * s),
    (l = g(l, -s, s)),
    (h = g(h, -s, s)),
    l || h)
  )
    if (o)
      try {
        window.scrollBy(l, h);
      } catch {}
    else ((n.scrollLeft += l), (n.scrollTop += h));
}
var p = (() => {
  let n;
  return (t) => {
    typeof document > "u" ||
      (n ||
        ((n =
          document.getElementById("dragly-live") ||
          document.createElement("div")),
        (n.id = "dragly-live"),
        n.setAttribute("aria-live", "polite"),
        n.setAttribute("aria-atomic", "true"),
        Object.assign(n.style, {
          position: "fixed",
          width: "1px",
          height: "1px",
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          whiteSpace: "nowrap",
          border: "0",
          padding: "0",
          margin: "-1px",
        }),
        n.parentNode || document.body.appendChild(n)),
      (n.textContent = ""),
      window.setTimeout(() => {
        n.textContent = t;
      }, 20));
  };
})();
var k = new Set(),
  $ = {
    accept: null,
    canDrop: null,
    capture: !1,
    disabled: !1,
    hoverClass: "dragly-over",
    onEnter: null,
    onLeave: null,
    onDrop: null,
    onReject: null,
  },
  d = class {
    static hit(t, e, i) {
      for (let s of [...k].reverse()) {
        if (!s.enabled || (s.opts.accept && !t.el.matches(s.opts.accept)))
          continue;
        let o = s.el.getBoundingClientRect();
        if (e >= o.left && e <= o.right && i >= o.top && i <= o.bottom)
          return s;
      }
      return null;
    }
    constructor(t, e = {}) {
      if (((this.el = c(t)), !this.el))
        throw new Error("[dragly] zone introuvable");
      ((this.opts = { ...$, ...e }),
        (this.enabled = !this.opts.disabled),
        k.add(this));
    }
    canDrop(t, e) {
      return this.opts.accept && !t.el.matches(this.opts.accept)
        ? !1
        : this.opts.canDrop
          ? !!this.opts.canDrop({
              item: t.el,
              zone: this.el,
              drag: t,
              event: e,
            })
          : !0;
    }
    _enter(t) {
      (this.el.classList.add(this.opts.hoverClass),
        this.opts.onEnter?.({ item: t.el, zone: this.el, drag: t }));
    }
    _leave(t) {
      (this.el.classList.remove(this.opts.hoverClass),
        this.opts.onLeave?.({ item: t.el, zone: this.el, drag: t }));
    }
    _drop(t, e) {
      this.opts.onDrop?.({ item: t.el, zone: this.el, event: e, drag: t });
    }
    _reject(t, e) {
      this.opts.onReject?.({ item: t.el, zone: this.el, event: e, drag: t });
    }
    enable() {
      return ((this.enabled = !0), this);
    }
    disable() {
      return ((this.enabled = !1), this);
    }
    destroy() {
      (this.disable(),
        k.delete(this),
        this.el.classList.remove(this.opts.hoverClass));
    }
  };
function b(n, t) {
  let e = _(n);
  return e.length <= 1 ? new d(e[0] || n, t) : e.map((i) => new d(i, t));
}
var X = {
    handle: null,
    bounds: null,
    axis: "both",
    revert: !1,
    disabled: !1,
    threshold: 0,
    delay: 0,
    delayOnTouchOnly: !0,
    scroll: !0,
    scrollThreshold: 40,
    scrollSpeed: 18,
    keyboard: !0,
    keyboardStep: 20,
    announcements: null,
    dragClass: "dragly-dragging",
    onStart: null,
    onDrag: null,
    onEnd: null,
  },
  Y = {
    pick: "Draggable item grabbed. Use arrow keys to move, Enter to drop, Escape to cancel.",
    move: ({ x: n, y: t }) => `Moved to ${Math.round(n)}, ${Math.round(t)}.`,
    drop: ({ zone: n }) => (n ? "Dropped on target." : "Dropped."),
    cancel: "Drag cancelled.",
  };
function A(n, t, e) {
  let s = { ...Y, ...n.announcements }[t];
  return typeof s == "function" ? s(e) : s;
}
var u = class {
  constructor(t, e = {}) {
    if (((this.el = c(t)), !this.el))
      throw new Error("[dragly] \xE9l\xE9ment introuvable");
    ((this.opts = { ...X, ...e }),
      (this.enabled = !this.opts.disabled),
      (this.dragging = !1),
      (this._pending = !1),
      (this.x = 0),
      (this.y = 0),
      (this.zone = null),
      (this._baseTransform = this.el.style.transform || ""),
      (this._onDown = this._onDown.bind(this)),
      (this._onMove = this._onMove.bind(this)),
      (this._onUp = this._onUp.bind(this)),
      (this._onKeyDown = this._onKeyDown.bind(this)),
      this.el.addEventListener("pointerdown", this._onDown),
      this.el.addEventListener("keydown", this._onKeyDown),
      (this.el.style.touchAction = this.opts.handle ? "manipulation" : "none"),
      (this.el.style.userSelect = "none"),
      this.opts.keyboard &&
        !this.el.hasAttribute("tabindex") &&
        (this.el.tabIndex = 0),
      this.opts.keyboard && this.el.setAttribute("aria-grabbed", "false"));
  }
  _delayApplies(t) {
    return this.opts.delay
      ? this.opts.delayOnTouchOnly
        ? t.pointerType === "touch"
        : !0
      : !1;
  }
  _onDown(t) {
    if (
      !(!this.enabled || this.dragging || this._pending) &&
      !(t.button !== void 0 && t.button !== 0)
    ) {
      if (this.opts.handle) {
        let e = t.target.closest?.(this.opts.handle);
        if (!e || !this.el.contains(e)) return;
      }
      if (
        ((this._startEvent = t),
        (this._pid = t.pointerId),
        (this._startX = t.clientX),
        (this._startY = t.clientY),
        this.opts.threshold > 0 || this._delayApplies(t))
      ) {
        ((this._pending = !0),
          (this._thresholdMet = this.opts.threshold <= 0),
          this.el.setPointerCapture?.(t.pointerId),
          this.el.addEventListener("pointermove", this._onPendingMove),
          this.el.addEventListener("pointerup", this._onPendingUp),
          this.el.addEventListener("pointercancel", this._onPendingUp),
          this._delayApplies(t) &&
            (this._delayTimer = window.setTimeout(() => {
              ((this._delayTimer = null),
                this._pending &&
                  this._thresholdMet &&
                  this._beginDrag(this._startEvent));
            }, this.opts.delay)),
          this.opts.threshold <= 0 &&
            !this._delayApplies(t) &&
            this._beginDrag(t));
        return;
      }
      (t.preventDefault(), this._beginDrag(t));
    }
  }
  _onPendingMove = (t) => {
    if (!this._pending || t.pointerId !== this._pid) return;
    let e = t.clientX - this._startX,
      i = t.clientY - this._startY;
    !this._thresholdMet &&
      Math.hypot(e, i) >= this.opts.threshold &&
      ((this._thresholdMet = !0),
      (!this.opts.delay || !this._delayApplies(t) || !this._delayTimer) &&
        (this._clearPendingListeners(), this._beginDrag(t)));
  };
  _onPendingUp = (t) => {
    !this._pending || t.pointerId !== this._pid || this._cancelPending();
  };
  _cancelPending() {
    (this._delayTimer &&
      (clearTimeout(this._delayTimer), (this._delayTimer = null)),
      this._clearPendingListeners(),
      (this._pending = !1));
  }
  _clearPendingListeners() {
    (this.el.removeEventListener("pointermove", this._onPendingMove),
      this.el.removeEventListener("pointerup", this._onPendingUp),
      this.el.removeEventListener("pointercancel", this._onPendingUp));
  }
  _beginDrag(t) {
    if (
      ((this._pending = !1),
      this._delayTimer &&
        (clearTimeout(this._delayTimer), (this._delayTimer = null)),
      this._clearPendingListeners(),
      !this.enabled)
    )
      return;
    ((this.dragging = !0),
      (this._pid = t.pointerId),
      (this._startX = t.clientX),
      (this._startY = t.clientY),
      (this._originX = this.x),
      (this._originY = this.y),
      (this._pointerType = t.pointerType || "mouse"));
    let e = this.el.getBoundingClientRect();
    ((this._base = {
      left: e.left - this.x,
      top: e.top - this.y,
      width: e.width,
      height: e.height,
    }),
      this.el.setPointerCapture?.(t.pointerId),
      this.el.classList.add(this.opts.dragClass),
      this.el.setAttribute("aria-grabbed", "true"),
      this.el.addEventListener("pointermove", this._onMove),
      this.el.addEventListener("pointerup", this._onUp),
      this.el.addEventListener("pointercancel", this._onUp),
      window.addEventListener("keydown", this._onEsc, !0),
      this.opts.onStart?.({
        el: this.el,
        x: this.x,
        y: this.y,
        event: t,
        pointerType: this._pointerType,
      }));
  }
  _onEsc = (t) => {
    t.key === "Escape" &&
      this.dragging &&
      (t.preventDefault(), this._cancelDrag(t));
  };
  _onMove(t) {
    if (!this.dragging || t.pointerId !== this._pid) return;
    let e = t.clientX - this._startX,
      i = t.clientY - this._startY;
    (this.opts.axis === "x" && (i = 0),
      this.opts.axis === "y" && (e = 0),
      ([this.x, this.y] = this._clamp(this._originX + e, this._originY + i)),
      this._applyTransform(),
      this._updateZone(),
      this.opts.scroll &&
        L(
          E(this.el),
          t.clientX,
          t.clientY,
          this.opts.scrollThreshold,
          this.opts.scrollSpeed,
        ),
      this.opts.onDrag?.({
        el: this.el,
        x: this.x,
        y: this.y,
        zone: this.zone ? this.zone.el : null,
        event: t,
        pointerType: this._pointerType,
      }));
  }
  _finishDrag(t, e = !1) {
    ((this.dragging = !1),
      window.removeEventListener("keydown", this._onEsc, !0),
      t?.pointerId != null &&
        this.el.hasPointerCapture?.(t.pointerId) &&
        this.el.releasePointerCapture(t.pointerId),
      this.el.classList.remove(this.opts.dragClass),
      this.el.setAttribute("aria-grabbed", "false"),
      this.el.removeEventListener("pointermove", this._onMove),
      this.el.removeEventListener("pointerup", this._onUp),
      this.el.removeEventListener("pointercancel", this._onUp));
    let i = this.zone;
    if ((i && (i._leave(this), (this.zone = null)), e)) {
      ((this.x = this._originX),
        (this.y = this._originY),
        this._applyTransform(),
        p(A(this.opts, "cancel", { el: this.el })),
        this.opts.onEnd?.({
          el: this.el,
          x: this.x,
          y: this.y,
          zone: null,
          event: t,
          pointerType: this._pointerType || "mouse",
          cancelled: !0,
        }));
      return;
    }
    if (i) {
      let s = i.canDrop(this);
      (s
        ? (i._drop(this, t),
          i.opts.capture && (i.el.appendChild(this.el), this.resetPosition()))
        : (i._reject(this, t), this.opts.revert && this.resetPosition(!0)),
        this.opts.onEnd?.({
          el: this.el,
          x: this.x,
          y: this.y,
          zone: s ? i.el : null,
          event: t,
          pointerType: this._pointerType || "mouse",
          cancelled: !1,
        }));
      return;
    }
    (this.opts.revert && this.resetPosition(!0),
      this.opts.onEnd?.({
        el: this.el,
        x: this.x,
        y: this.y,
        zone: null,
        event: t,
        pointerType: this._pointerType || "mouse",
        cancelled: !1,
      }));
  }
  _onUp(t) {
    !this.dragging ||
      t.pointerId !== this._pid ||
      this._finishDrag(t, t.type === "pointercancel");
  }
  _cancelDrag(t) {
    this.dragging && this._finishDrag(t, !0);
  }
  _onKeyDown(t) {
    if (!this.opts.keyboard || !this.enabled) return;
    if (t.key === " " || t.key === "Enter") {
      if (
        (t.preventDefault(),
        (this._keyboardGrabbed = !this._keyboardGrabbed),
        this._keyboardGrabbed)
      )
        ((this._originX = this.x),
          (this._originY = this.y),
          this.el.setAttribute("aria-grabbed", "true"),
          p(A(this.opts, "pick", { el: this.el })),
          this.opts.onStart?.({
            el: this.el,
            x: this.x,
            y: this.y,
            event: t,
            pointerType: "keyboard",
          }));
      else {
        let r = d.hit(this, ...this._center()),
          l = r?.canDrop(this);
        (r && r._leave(this),
          (this.zone = null),
          r && l
            ? (r._drop(this, t),
              r.opts.capture &&
                (r.el.appendChild(this.el), this.resetPosition()))
            : r && r._reject(this, t),
          this.el.setAttribute("aria-grabbed", "false"),
          p(A(this.opts, "drop", { zone: l ? r?.el : null })),
          this.opts.onEnd?.({
            el: this.el,
            x: this.x,
            y: this.y,
            zone: l ? r.el : null,
            event: t,
            pointerType: "keyboard",
            cancelled: !1,
          }));
      }
      return;
    }
    if (!this._keyboardGrabbed) return;
    if (t.key === "Escape") {
      (t.preventDefault(),
        (this._keyboardGrabbed = !1),
        (this.x = this._originX),
        (this.y = this._originY),
        this._applyTransform(),
        this.el.setAttribute("aria-grabbed", "false"),
        p(A(this.opts, "cancel", { el: this.el })),
        this.opts.onEnd?.({
          el: this.el,
          x: this.x,
          y: this.y,
          zone: null,
          event: t,
          pointerType: "keyboard",
          cancelled: !0,
        }));
      return;
    }
    let e = t.shiftKey ? this.opts.keyboardStep * 4 : this.opts.keyboardStep,
      i = 0,
      s = 0;
    if (t.key === "ArrowLeft") i = -e;
    else if (t.key === "ArrowRight") i = e;
    else if (t.key === "ArrowUp") s = -e;
    else if (t.key === "ArrowDown") s = e;
    else return;
    (t.preventDefault(),
      this.opts.axis === "x" && (s = 0),
      this.opts.axis === "y" && (i = 0));
    let o = this.el.getBoundingClientRect();
    ((this._base = {
      left: o.left - this.x,
      top: o.top - this.y,
      width: o.width,
      height: o.height,
    }),
      ([this.x, this.y] = this._clamp(this.x + i, this.y + s)),
      this._applyTransform(),
      this._updateZone(),
      this.opts.onDrag?.({
        el: this.el,
        x: this.x,
        y: this.y,
        zone: this.zone?.el || null,
        event: t,
        pointerType: "keyboard",
      }));
  }
  _center() {
    let t = this.el.getBoundingClientRect();
    return [t.left + t.width / 2, t.top + t.height / 2];
  }
  _applyTransform() {
    let t = `translate(${this.x}px, ${this.y}px)`;
    this.el.style.transform = [this._baseTransform, t]
      .filter(Boolean)
      .join(" ");
  }
  _computeBounds() {
    let t = this.opts.bounds;
    if (!t) return null;
    if (t === "window")
      return {
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    let e = t === "parent" ? this.el.parentElement : c(t);
    if (!e) return null;
    let i = e.getBoundingClientRect();
    return { left: i.left, top: i.top, width: i.width, height: i.height };
  }
  _clamp(t, e) {
    let i = this._computeBounds();
    if (!i) return [t, e];
    let s = this._base,
      o = i.left - s.left,
      r = i.left + i.width - s.left - s.width,
      l = i.top - s.top,
      h = i.top + i.height - s.top - s.height;
    return [
      g(t, Math.min(o, r), Math.max(o, r)),
      g(e, Math.min(l, h), Math.max(l, h)),
    ];
  }
  _updateZone() {
    let [t, e] = this._center(),
      i = d.hit(this, t, e);
    i !== this.zone &&
      (this.zone && this.zone._leave(this),
      (this.zone = i),
      i && i._enter(this));
  }
  resetPosition(t = !1) {
    if (((this.x = 0), (this.y = 0), t)) {
      let e = this.el.style.transition;
      ((this.el.style.transition = "transform .25s ease"),
        (this.el.style.transform = this._baseTransform),
        window.setTimeout(() => {
          this.el.style.transition = e;
        }, 260));
      return;
    }
    this.el.style.transform = this._baseTransform;
  }
  enable() {
    return ((this.enabled = !0), this);
  }
  disable() {
    return ((this.enabled = !1), this);
  }
  destroy() {
    (this.disable(),
      this._cancelPending(),
      this.el.removeEventListener("pointerdown", this._onDown),
      this.el.removeEventListener("keydown", this._onKeyDown),
      this.el.removeEventListener("pointermove", this._onMove),
      this.el.removeEventListener("pointerup", this._onUp),
      this.el.removeEventListener("pointercancel", this._onUp),
      window.removeEventListener("keydown", this._onEsc, !0),
      this.el.classList.remove(this.opts.dragClass),
      (this.el.style.touchAction = ""),
      (this.el.style.userSelect = ""),
      (this.el.style.transform = this._baseTransform),
      this.el.removeAttribute("aria-grabbed"));
  }
};
function v(n, t) {
  let e = _(n);
  return e.length <= 1 ? new u(e[0] || n, t) : e.map((i) => new u(i, t));
}
var T = new Set(),
  B = {
    item: ":scope > *",
    handle: null,
    group: null,
    disabled: !1,
    threshold: 0,
    delay: 0,
    delayOnTouchOnly: !0,
    dragClass: "dragly-sorting",
    placeholderClass: "dragly-placeholder",
    ghostClass: "dragly-ghost",
    animation: 180,
    scroll: !0,
    scrollThreshold: 40,
    scrollSpeed: 18,
    announcements: null,
    onStart: null,
    onSort: null,
    onEnd: null,
  },
  O = {
    pick: ({ index: n, total: t }) =>
      `Picked up item ${n + 1} of ${t}. Use arrows to move, Escape to cancel.`,
    move: ({ index: n, total: t }) => `Moved to position ${n + 1} of ${t}.`,
    drop: ({ index: n, total: t }) => `Dropped at position ${n + 1} of ${t}.`,
    cancel: "Sort cancelled.",
  };
function D(n, t, e) {
  let s = { ...O, ...n.announcements }[t];
  return typeof s == "function" ? s(e) : s;
}
function w(n) {
  return n
    ? typeof n == "string"
      ? { name: n, pull: !0, put: !0 }
      : { name: n.name, pull: n.pull ?? !0, put: n.put ?? !0 }
    : null;
}
function R(n, t) {
  let e = w(n.opts.group),
    i = w(t.opts.group);
  return !(!e || !i || e.name !== i.name);
}
var f = class {
  constructor(t, e = {}) {
    if (((this.list = c(t)), !this.list))
      throw new Error("[dragly] liste introuvable");
    ((this.opts = { ...B, ...e }),
      (this.enabled = !this.opts.disabled),
      (this.item = null),
      (this._placeholder = null),
      (this._onDown = this._onDown.bind(this)),
      (this._onMove = this._onMove.bind(this)),
      (this._onUp = this._onUp.bind(this)),
      (this._onKeyDown = this._onKeyDown.bind(this)),
      this.list.addEventListener("pointerdown", this._onDown),
      this.list.addEventListener("keydown", this._onKeyDown),
      (this.list.style.userSelect = "none"),
      (this.list.style.touchAction = "none"),
      this.list.hasAttribute("role") || this.list.setAttribute("role", "list"),
      this._syncA11y(),
      T.add(this));
  }
  _items(t = this.list) {
    return C(t.children, this.opts.item).filter(
      (e) =>
        e !== this._placeholder && !e.classList.contains(this.opts.ghostClass),
    );
  }
  _syncA11y() {
    for (let t of this._items())
      (t.hasAttribute("tabindex") || (t.tabIndex = 0),
        t.hasAttribute("role") || t.setAttribute("role", "listitem"),
        t.setAttribute("aria-grabbed", t === this.item ? "true" : "false"));
  }
  _delayApplies(t) {
    return this.opts.delay
      ? this.opts.delayOnTouchOnly
        ? t.pointerType === "touch"
        : !0
      : !1;
  }
  _onDown(t) {
    if (
      !this.enabled ||
      this.item ||
      this._pending ||
      (t.button !== void 0 && t.button !== 0) ||
      (this.opts.handle && !t.target.closest?.(this.opts.handle))
    )
      return;
    let e = t.target.closest(this.opts.item);
    if (!(!e || e === this.list || !this.list.contains(e))) {
      if (
        (t.preventDefault(),
        (this._pendingItem = e),
        (this._pid = t.pointerId),
        (this._startX = t.clientX),
        (this._startY = t.clientY),
        (this._startEvent = t),
        this.opts.threshold > 0 || this._delayApplies(t))
      ) {
        ((this._pending = !0),
          (this._thresholdMet = this.opts.threshold <= 0),
          e.setPointerCapture?.(t.pointerId),
          e.addEventListener("pointermove", this._onPendingMove),
          e.addEventListener("pointerup", this._onPendingUp),
          e.addEventListener("pointercancel", this._onPendingUp),
          this._delayApplies(t) &&
            (this._delayTimer = window.setTimeout(() => {
              ((this._delayTimer = null),
                this._pending &&
                  this._thresholdMet &&
                  this._beginDrag(this._pendingItem, this._startEvent));
            }, this.opts.delay)),
          this.opts.threshold <= 0 &&
            !this._delayApplies(t) &&
            this._beginDrag(e, t));
        return;
      }
      this._beginDrag(e, t);
    }
  }
  _onPendingMove = (t) => {
    !this._pending ||
      t.pointerId !== this._pid ||
      (!this._thresholdMet &&
        Math.hypot(t.clientX - this._startX, t.clientY - this._startY) >=
          this.opts.threshold &&
        ((this._thresholdMet = !0),
        (!this.opts.delay || !this._delayApplies(t) || !this._delayTimer) &&
          (this._clearPendingListeners(this._pendingItem),
          this._beginDrag(this._pendingItem, t))));
  };
  _onPendingUp = (t) => {
    !this._pending || t.pointerId !== this._pid || this._cancelPending();
  };
  _cancelPending() {
    (this._delayTimer &&
      (clearTimeout(this._delayTimer), (this._delayTimer = null)),
      this._clearPendingListeners(this._pendingItem),
      (this._pending = !1),
      (this._pendingItem = null));
  }
  _clearPendingListeners(t) {
    t &&
      (t.removeEventListener("pointermove", this._onPendingMove),
      t.removeEventListener("pointerup", this._onPendingUp),
      t.removeEventListener("pointercancel", this._onPendingUp));
  }
  _beginDrag(t, e) {
    if (
      ((this._pending = !1),
      this._delayTimer &&
        (clearTimeout(this._delayTimer), (this._delayTimer = null)),
      this._clearPendingListeners(t),
      (this._pendingItem = null),
      !this.enabled)
    )
      return;
    let i = w(this.opts.group);
    ((this._isClone = i?.pull === "clone"),
      (this.item = this._isClone ? t.cloneNode(!0) : t),
      (this._sourceItem = t),
      (this._pid = e.pointerId),
      (this._fromList = this.list),
      (this._activeList = this.list),
      (this._startIndex = this._items().indexOf(t)),
      (this._pointerType = e.pointerType || "mouse"));
    let s = t.getBoundingClientRect();
    ((this._offsetX = e.clientX - s.left),
      (this._offsetY = e.clientY - s.top),
      (this._placeholder = document.createElement(
        t.tagName === "LI" ? "li" : "div",
      )),
      (this._placeholder.className = this.opts.placeholderClass),
      this._placeholder.setAttribute("aria-hidden", "true"),
      Object.assign(this._placeholder.style, {
        width: `${s.width}px`,
        height: `${s.height}px`,
        pointerEvents: "none",
      }),
      this._isClone
        ? (this._sourceItem.classList.add(this.opts.ghostClass),
          t.parentNode.insertBefore(this._placeholder, t.nextSibling))
        : t.parentNode.insertBefore(this._placeholder, t.nextSibling));
    let o = this.item;
    (o.classList.add(this.opts.dragClass),
      Object.assign(o.style, {
        position: "fixed",
        left: `${s.left}px`,
        top: `${s.top}px`,
        width: `${s.width}px`,
        height: `${s.height}px`,
        zIndex: "1000",
        pointerEvents: "none",
        margin: "0",
      }),
      document.body.appendChild(o),
      o.setPointerCapture?.(e.pointerId),
      o.addEventListener("pointermove", this._onMove),
      o.addEventListener("pointerup", this._onUp),
      o.addEventListener("pointercancel", this._onUp),
      window.addEventListener("keydown", this._onEsc, !0),
      this._syncA11y());
    let r = this._payload(e, this.list);
    (this.opts.onStart?.(r),
      p(
        D(this.opts, "pick", {
          index: this._startIndex,
          total: this._items(this._fromList).length + (this._isClone, 0),
        }),
      ));
  }
  _payload(t, e) {
    let i = e || this._placeholder?.parentNode || this.list,
      o = (this._sortableForList(i) || this)._items(),
      r = o.indexOf(this.item);
    return {
      list: i,
      item: this.item,
      from: this._fromList,
      to: i,
      order: o,
      event: t,
      pointerType: this._pointerType || "mouse",
      oldIndex: this._startIndex,
      newIndex: r,
      clone: this._isClone,
    };
  }
  _onEsc = (t) => {
    t.key === "Escape" &&
      this.item &&
      (t.preventDefault(), this._cancelDrag(t));
  };
  _onMove(t) {
    if (!this.item || t.pointerId !== this._pid) return;
    ((this.item.style.left = `${t.clientX - this._offsetX}px`),
      (this.item.style.top = `${t.clientY - this._offsetY}px`));
    let e = this._findSortableAt(t.clientX, t.clientY);
    if (
      e &&
      ((this._activeList = e.list),
      e._placePlaceholder(t.clientX, t.clientY, this._placeholder))
    ) {
      let s = this._payload(t, e.list);
      (this.opts.onSort?.(s), e !== this && e.opts.onSort?.(s));
    }
    this.opts.scroll &&
      L(
        E(this._activeList || this.list),
        t.clientX,
        t.clientY,
        this.opts.scrollThreshold,
        this.opts.scrollSpeed,
      );
  }
  _onUp(t) {
    if (!(!this.item || t.pointerId !== this._pid)) {
      if (t.type === "pointercancel") {
        this._cancelDrag(t);
        return;
      }
      this._finishDrag(t, !1);
    }
  }
  _cancelDrag(t) {
    if (!this.item) return;
    let e = this.item;
    if (
      (e.removeEventListener("pointermove", this._onMove),
      e.removeEventListener("pointerup", this._onUp),
      e.removeEventListener("pointercancel", this._onUp),
      window.removeEventListener("keydown", this._onEsc, !0),
      this._isClone)
    )
      (e.remove(), this._sourceItem?.classList.remove(this.opts.ghostClass));
    else {
      let s = this._items(this._fromList)[this._startIndex] || null;
      this._fromList.insertBefore(e, s);
    }
    (this._placeholder?.remove(),
      this._cleanupItem(e),
      (this.item = null),
      (this._placeholder = null),
      this._syncA11y(),
      p(D(this.opts, "cancel", {})),
      this.opts.onEnd?.({
        ...this._payload(t, this._fromList),
        newIndex: this._startIndex,
        cancelled: !0,
      }));
  }
  _finishDrag(t, e) {
    let i = this.item;
    (i.removeEventListener("pointermove", this._onMove),
      i.removeEventListener("pointerup", this._onUp),
      i.removeEventListener("pointercancel", this._onUp),
      window.removeEventListener("keydown", this._onEsc, !0));
    let s = this._placeholder?.parentNode || this.list,
      o = this._sortableForList(s) || this;
    (this._placeholder.parentNode.insertBefore(i, this._placeholder),
      this._placeholder.remove(),
      (this._placeholder = null),
      this._isClone && this._sourceItem?.classList.remove(this.opts.ghostClass),
      this._cleanupItem(i),
      (this.item = null),
      this._syncA11y(),
      o._syncA11y());
    let r = { ...this._payload(t, s), cancelled: !1 };
    ((r.newIndex = o._items().indexOf(i)),
      (r.order = o._items()),
      this.opts.onEnd?.(r),
      o !== this && o.opts.onEnd?.(r),
      p(D(this.opts, "drop", { index: r.newIndex, total: r.order.length })));
  }
  _cleanupItem(t) {
    (t.classList.remove(this.opts.dragClass),
      Object.assign(t.style, {
        position: "",
        left: "",
        top: "",
        width: "",
        height: "",
        zIndex: "",
        pointerEvents: "",
        margin: "",
      }));
  }
  _findSortableAt(t, e) {
    if (this._pointInList(this.list, t, e)) return this;
    for (let i of T) {
      if (!i.enabled || i === this || !R(this, i)) continue;
      let s = w(this.opts.group),
        o = w(i.opts.group);
      if (s?.pull !== !1 && o?.put !== !1 && this._pointInList(i.list, t, e))
        return i;
    }
    return this._pointInList(this.list, t, e) ? this : null;
  }
  _pointInList(t, e, i) {
    let s = t.getBoundingClientRect();
    return (
      e >= s.left - 24 &&
      e <= s.right + 24 &&
      i >= s.top - 24 &&
      i <= s.bottom + 24
    );
  }
  _sortableForList(t) {
    for (let e of T) if (e.list === t) return e;
    return null;
  }
  _layoutAxis() {
    let t = this._items();
    if (t.length < 2) return "y";
    let e = t.slice(0, 4).map((o) => o.getBoundingClientRect()),
      i = !0;
    for (let o = 1; o < e.length; o++)
      if (Math.abs(e[o].top - e[0].top) > 8) {
        i = !1;
        break;
      }
    if (i) return "x";
    let s = !0;
    for (let o = 1; o < e.length; o++)
      if (Math.abs(e[o].left - e[0].left) > 8) {
        s = !1;
        break;
      }
    return s ? "y" : "grid";
  }
  _placePlaceholder(t, e, i) {
    let s = this._items();
    if (s.length === 0)
      return i.parentNode !== this.list ? (this.list.appendChild(i), !0) : !1;
    let o = this._layoutAxis(),
      r = s.length;
    for (let a = 0; a < s.length; a++) {
      let y = s[a].getBoundingClientRect(),
        M = y.left + y.width / 2,
        I = y.top + y.height / 2,
        z = Math.abs(e - I) <= y.height / 2;
      if (o === "x") {
        if (t < M) {
          r = a;
          break;
        }
      } else if (o === "y") {
        if (e < I) {
          r = a;
          break;
        }
      } else if (z) {
        if (t < M) {
          r = a;
          break;
        }
      } else if (e < I) {
        r = a;
        break;
      }
    }
    let l = s.indexOf(i),
      h = s[r] || null;
    if (
      h === i ||
      i.nextSibling === h ||
      (l !== -1 && (r === l || r === l + 1))
    )
      return !1;
    let m = this._snapshotPositions();
    return (this.list.insertBefore(i, h), this._animateFrom(m), !0);
  }
  _snapshotPositions() {
    let t = new Map();
    for (let e of this._items()) t.set(e, e.getBoundingClientRect());
    return t;
  }
  _animateFrom(t) {
    if (!(S() || !this.opts.animation))
      for (let e of this._items()) {
        let i = t.get(e);
        if (!i) continue;
        let s = e.getBoundingClientRect(),
          o = i.left - s.left,
          r = i.top - s.top;
        (!o && !r) ||
          (e._draglyAnim && (e._draglyAnim(), (e._draglyAnim = null)),
          (e.style.transition = "none"),
          (e.style.transform = `translate(${o}px, ${r}px)`),
          requestAnimationFrame(() => {
            ((e.style.transition = `transform ${this.opts.animation}ms cubic-bezier(.2,.8,.2,1)`),
              (e.style.transform = ""));
            let l = () => {
              e._draglyAnim === l &&
                ((e.style.transition = ""),
                (e.style.transform = ""),
                e.removeEventListener("transitionend", l),
                (e._draglyAnim = null));
            };
            ((e._draglyAnim = l),
              e.addEventListener("transitionend", l),
              window.setTimeout(l, this.opts.animation + 50));
          }));
      }
  }
  _onKeyDown(t) {
    if (!this.enabled) return;
    let e = t.target.closest(this.opts.item);
    if (!e || !this.list.contains(e)) return;
    let i = this._items(),
      s = i.indexOf(e);
    if (s < 0) return;
    let o = t.key,
      r = -1;
    if (
      ((o === "ArrowUp" || o === "ArrowLeft") && (r = s - 1),
      (o === "ArrowDown" || o === "ArrowRight") && (r = s + 1),
      o === "Home" && (r = 0),
      o === "End" && (r = i.length - 1),
      r >= 0 && r < i.length && r !== s)
    ) {
      t.preventDefault();
      let l = this._snapshotPositions(),
        h = i[r];
      (r < s
        ? this.list.insertBefore(e, h)
        : this.list.insertBefore(e, h.nextSibling),
        this._animateFrom(l),
        e.focus(),
        this._syncA11y());
      let m = this.order(),
        a = m.indexOf(e);
      (this.opts.onSort?.({
        list: this.list,
        item: e,
        from: this.list,
        to: this.list,
        order: m,
        event: t,
        oldIndex: s,
        newIndex: a,
        pointerType: "keyboard",
      }),
        p(D(this.opts, "move", { index: a, total: m.length })));
    }
  }
  order() {
    return this._items();
  }
  toArray(t = "id") {
    return this._items().map((e) => e.getAttribute(t) || "");
  }
  sort(t, e = "id") {
    let i = this._items(),
      s = new Map(i.map((o) => [o.getAttribute(e) || "", o]));
    for (let o of t) {
      let r = s.get(String(o));
      r && this.list.appendChild(r);
    }
    return this;
  }
  serialize(t = "id") {
    return { order: this.toArray(t) };
  }
  enable() {
    return ((this.enabled = !0), this);
  }
  disable() {
    return ((this.enabled = !1), this);
  }
  destroy() {
    (this.disable(),
      this._cancelPending(),
      this.item &&
        this._placeholder &&
        (this._placeholder.parentNode?.insertBefore(
          this.item,
          this._placeholder,
        ),
        this._placeholder.remove(),
        this._cleanupItem(this.item),
        (this.item = null),
        (this._placeholder = null)),
      this.list.removeEventListener("pointerdown", this._onDown),
      this.list.removeEventListener("keydown", this._onKeyDown),
      window.removeEventListener("keydown", this._onEsc, !0),
      (this.list.style.userSelect = ""),
      (this.list.style.touchAction = ""));
    for (let t of C(this.list.children, this.opts.item))
      t.removeAttribute("aria-grabbed");
    T.delete(this);
  }
};
function x(n, t) {
  let e = _(n);
  return e.length <= 1 ? new f(e[0] || n, t) : e.map((i) => new f(i, t));
}
function N(n) {
  let t = n.getAttribute("data-dragly-options");
  if (!t) return {};
  try {
    return JSON.parse(t);
  } catch {
    return {};
  }
}
function P(n = document) {
  let t = [];
  return (
    n.querySelectorAll("[data-dragly]").forEach((e) => {
      let i = e.getAttribute("data-dragly"),
        s = N(e);
      if (i === "drag" || i === "draggable") t.push(v(e, s));
      else if (i === "drop" || i === "dropzone") t.push(b(e, s));
      else if (i === "sort" || i === "sortable") {
        let o = e.getAttribute("data-dragly-group");
        (o && !s.group && (s.group = o), t.push(x(e, s)));
      }
    }),
    t
  );
}
var ot = {
  dragify: v,
  dropify: b,
  sortify: x,
  autoInit: P,
  Draggable: u,
  DropZone: d,
  Sortable: f,
};
export {
  u as Draggable,
  d as DropZone,
  f as Sortable,
  P as autoInit,
  ot as default,
  v as dragify,
  b as dropify,
  x as sortify,
};
