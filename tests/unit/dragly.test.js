import { describe, it, expect, beforeEach } from 'vitest';
import { dragify, dropify, sortify } from '../../src/index.js';

function pointer(el, type, { x = 0, y = 0, pointerId = 1, button = 0 } = {}) {
  const EventCtor = typeof PointerEvent !== 'undefined' ? PointerEvent : MouseEvent;
  const event = new EventCtor(type, {
    bubbles: true,
    cancelable: true,
    clientX: x,
    clientY: y,
    pointerId,
    button,
  });
  // jsdom MouseEvent may not carry pointerId/button as expected
  if (!('pointerId' in event)) Object.defineProperty(event, 'pointerId', { value: pointerId });
  if (typeof event.button !== 'number') Object.defineProperty(event, 'button', { value: button });
  el.dispatchEvent(event);
  return event;
}

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('dragify', () => {
  it('creates a draggable and moves element on pointer events', () => {
    document.body.innerHTML = `<div id="box" style="position:absolute;left:0;top:0;width:100px;height:50px;"></div>`;
    const el = document.getElementById('box');
    el.getBoundingClientRect = () => ({ left: el._left ?? 0, top: el._top ?? 0, width: 100, height: 50, right: (el._left ?? 0) + 100, bottom: (el._top ?? 0) + 50 });
    el._left = 0; el._top = 0;

    const d = dragify('#box');
    pointer(el, 'pointerdown', { x: 10, y: 10 });
    el._left = 40; el._top = 30;
    pointer(el, 'pointermove', { x: 50, y: 40 });
    pointer(el, 'pointerup', { x: 50, y: 40 });

    expect(d.x).toBe(40);
    expect(d.y).toBe(30);
    expect(el.style.transform).toContain('translate(40px, 30px)');
    d.destroy();
  });

  it('supports disable/enable', () => {
    document.body.innerHTML = `<div id="box" style="width:100px;height:50px;"></div>`;
    const el = document.getElementById('box');
    el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 50, right: 100, bottom: 50 });
    const d = dragify('#box');
    d.disable();
    pointer(el, 'pointerdown', { x: 0, y: 0 });
    pointer(el, 'pointermove', { x: 50, y: 50 });
    pointer(el, 'pointerup', { x: 50, y: 50 });
    expect(d.x).toBe(0);
    d.enable();
    d.destroy();
  });
});

describe('dropify', () => {
  it('fires drop on accepted zone and can capture', () => {
    document.body.innerHTML = `
      <div id="item" class="item" style="position:absolute;left:0;top:0;width:50px;height:50px;"></div>
      <div id="zone" style="position:absolute;left:100px;top:0;width:100px;height:100px;"></div>
    `;
    const item = document.getElementById('item');
    const zone = document.getElementById('zone');
    item.getBoundingClientRect = () => ({ left: item._l ?? 0, top: 0, width: 50, height: 50, right: (item._l ?? 0) + 50, bottom: 50 });
    zone.getBoundingClientRect = () => ({ left: 100, top: 0, width: 100, height: 100, right: 200, bottom: 100 });

    let dropped = false;
    const d = dragify('#item');
    const z = dropify('#zone', { accept: '.item', capture: true, onDrop: () => { dropped = true; } });

    pointer(item, 'pointerdown', { x: 10, y: 10 });
    item._l = 120;
    pointer(item, 'pointermove', { x: 130, y: 10 });
    pointer(item, 'pointerup', { x: 130, y: 10 });

    expect(dropped).toBe(true);
    expect(item.parentElement).toBe(zone);
    d.destroy(); z.destroy();
  });
});

describe('sortify', () => {
  it('reorders items and reports order', () => {
    document.body.innerHTML = `<ul id="list"><li id="a">A</li><li id="b">B</li><li id="c">C</li></ul>`;
    const list = document.getElementById('list');
    const [a, b, c] = ['a', 'b', 'c'].map(id => document.getElementById(id));

    // simple vertical layout mock
    const setRects = () => {
      const items = [a, b, c].filter(n => n.isConnected);
      items.forEach((el, i) => {
        el.getBoundingClientRect = () => ({ left: 0, top: i * 40, width: 100, height: 40, right: 100, bottom: i * 40 + 40 });
      });
      list.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 120, right: 100, bottom: 120 });
    };
    setRects();

    const s = sortify('#list', { item: 'li', animation: 0 });
    pointer(a, 'pointerdown', { x: 10, y: 10 });
    // move over C
    setRects();
    pointer(a, 'pointermove', { x: 10, y: 110 });
    setRects();
    pointer(a, 'pointerup', { x: 10, y: 110 });

    const order = s.order().map(el => el.id);
    expect(order.indexOf('a')).toBeGreaterThan(order.indexOf('b'));
    s.destroy();
  });

  it('supports keyboard reorder', () => {
    document.body.innerHTML = `<ul id="list"><li id="a">A</li><li id="b">B</li><li id="c">C</li></ul>`;
    const b = document.getElementById('b');
    const s = sortify('#list', { item: 'li', animation: 0 });
    b.focus();
    b.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    expect(s.order().map(el => el.id)).toEqual(['b', 'a', 'c']);
    s.destroy();
  });
});
