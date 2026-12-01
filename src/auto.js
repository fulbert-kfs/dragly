import { dragify } from './draggable.js';
import { dropify } from './dropzone.js';
import { sortify } from './sortable.js';

function parseOptions(el) {
  const raw = el.getAttribute('data-dragly-options');
  if (!raw) return {};
  try { return JSON.parse(raw); } catch { return {}; }
}

export function autoInit(root = document) {
  const instances = [];
  root.querySelectorAll('[data-dragly]').forEach((el) => {
    const type = el.getAttribute('data-dragly');
    const opts = parseOptions(el);
    if (type === 'drag' || type === 'draggable') instances.push(dragify(el, opts));
    else if (type === 'drop' || type === 'dropzone') instances.push(dropify(el, opts));
    else if (type === 'sort' || type === 'sortable') {
      const group = el.getAttribute('data-dragly-group');
      if (group && !opts.group) opts.group = group;
      instances.push(sortify(el, opts));
    }
  });
  return instances;
}
