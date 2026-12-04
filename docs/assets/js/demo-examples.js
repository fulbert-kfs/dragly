/* Source snippets shown in the demo code tabs.
   Kept in one module so every demo card documents exactly what it runs. */
export const examples = {
  free: {
    html: `<div class="playground" id="free-area">
  <div class="tile" id="free">Glisse-moi partout</div>
  <div class="tile" id="free-axis">Axe X seulement</div>
</div>`,
    css: `.playground {
  position: relative;
  min-height: 220px;
  overflow: hidden;
}

.tile {
  position: absolute;
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.tile:active { cursor: grabbing; }`,
    js: `import { dragify } from 'dragly';

// Free movement, constrained to the playground.
dragify('#free', {
  bounds: '#free-area',
  threshold: 4,
});

// Horizontal movement only.
dragify('#free-axis', {
  bounds: '#free-area',
  axis: 'x',
  threshold: 4,
});`,
  },

  drop: {
    html: `<div class="drop-layout">
  <div class="playground">
    <div class="tile trash" id="trash-item">Dépose-moi</div>
  </div>

  <div class="dropzone" id="bin">
    <span class="hint">Dépose ici</span>
  </div>
</div>`,
    css: `.dropzone {
  display: grid;
  place-items: center;
  min-height: 220px;
  border: 1.5px dashed var(--border-strong);
  border-radius: 16px;
  transition: border-color 160ms ease, background 160ms ease;
}

.dropzone.dragly-over {
  border-color: var(--accent);
  background: var(--accent-soft);
}`,
    js: `import { dragify, dropify } from 'dragly';

dragify('#trash-item', {
  revert: true,
  threshold: 2,
});

dropify('#bin', {
  accept: '.trash',
  capture: true,
  onDrop({ item, zone }) {
    zone.querySelector('.hint')?.remove();
    zone.append(item);
    item.textContent = 'Déposé ✓';
  },
});`,
  },

  list: {
    html: `<ul class="sort-list" id="list">
  <li class="sortable-item">Concevoir l’API</li>
  <li class="sortable-item">Écrire les tests</li>
  <li class="sortable-item">Polir la démo</li>
  <li class="sortable-item">Publier sur npm</li>
</ul>`,
    css: `.sort-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.sortable-item {
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.sortable-item:active { cursor: grabbing; }`,
    js: `import { sortify } from 'dragly';

sortify('#list', {
  item: 'li',
  animation: 180,
});

// Keyboard is on by default:
// Tab to focus, Space to grab, arrows to move,
// Space to drop, Escape to cancel.`,
  },

  grid: {
    html: `<div class="sort-grid" id="grid">
  <div class="sortable-item">01</div>
  <div class="sortable-item">02</div>
  <div class="sortable-item">03</div>
  <div class="sortable-item">04</div>
  <div class="sortable-item">05</div>
  <div class="sortable-item">06</div>
</div>`,
    css: `.sort-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
}

.sort-grid .sortable-item {
  display: grid;
  place-items: center;
  min-height: 72px;
}`,
    js: `import { sortify } from 'dragly';

// The FLIP animation follows the item from
// its old cell to its new one.
sortify('#grid', {
  item: '.sortable-item',
  animation: 180,
});`,
  },

  kanban: {
    html: `<ul class="kanban-list" id="palette">
  <li class="sortable-item">Idée</li>
  <li class="sortable-item">Bug</li>
</ul>

<ul class="kanban-list" id="todo">
  <li class="sortable-item">Spécifier le README</li>
</ul>

<ul class="kanban-list" id="done">
  <li class="sortable-item">API dragify/dropify</li>
</ul>`,
    css: `.kanban-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin: 0;
  padding: 0.75rem;
  list-style: none;
  min-height: 200px;
}

.kanban-list.dragly-over {
  border-radius: 14px;
  background: var(--accent-soft);
}`,
    js: `import { sortify } from 'dragly';

// The palette only clones, it never loses its items.
sortify('#palette', {
  group: { name: 'kanban', pull: 'clone', put: false },
  item: 'li',
  animation: 180,
});

// The columns share the same group, so items can
// travel from one to another.
sortify('#todo', { group: 'kanban', item: 'li' });
sortify('#done', { group: 'kanban', item: 'li' });`,
  },
};
