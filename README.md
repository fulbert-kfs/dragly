# ⚡ dragly

Le drag & drop en **une ligne de code**. Zéro dépendance, souris + tactile + clavier.

[![npm version](https://img.shields.io/npm/v/dragly?logo=npm&label=npm)](https://www.npmjs.com/package/dragly)
[![npm downloads](https://img.shields.io/npm/dm/dragly?logo=npm&label=downloads)](https://www.npmjs.com/package/dragly)
[![license](https://img.shields.io/github/license/fulbert-kfs/dragly)](LICENSE)

## Installation

```bash
npm install dragly
```

## Démarrage rapide

```js
import { dragify, dropify, sortify } from 'dragly';

dragify('.carte', { bounds: 'parent', threshold: 4 }); // multi-éléments
dropify('#zone', { accept: '.carte', onDrop: ({ item }) => item.remove() });
sortify('#liste', { item: 'li', animation: 180 });
```

## API

### `dragify(target, options?)`

Rend un ou plusieurs éléments déplaçables (`selector`, `Element`, `NodeList`, `Array`).

```js
dragify('.carte', {
  handle: '.header',
  bounds: 'parent',        // 'parent' | 'window' | sélecteur | Element
  axis: 'both',            // 'x' | 'y' | 'both'
  threshold: 4,            // anti-clic accidentel / mobile
  delay: 0,                // press-and-hold optionnel
  scroll: true,            // auto-scroll près des bords
  keyboard: true,          // Space/Enter pour saisir, flèches, Esc pour annuler
  announcements: { pick: 'Attrapé', drop: 'Déposé', cancel: 'Annulé' },
  revert: false,
  onStart({ el, x, y, pointerType }) {},
  onDrag({ el, x, y, zone, pointerType }) {},
  onEnd({ el, x, y, zone, pointerType, cancelled }) {},
});
```

### `dropify(target, options?)`

Déclare une ou plusieurs zones de dépôt.

```js
dropify('#corbeille', {
  accept: '.dechet',
  canDrop: ({ item, zone }) => !item.classList.contains('locked'),
  capture: true,
  hoverClass: 'dragly-over',
  onEnter({ item, zone }) {},
  onLeave({ item, zone }) {},
  onDrop({ item, zone, event }) {},
  onReject({ item, zone, event }) {},
});
```

### `sortify(target, options?)`

Rend une liste, grille ou kanban réordonnable.

```js
sortify('#liste', {
  item: 'li',
  handle: '.handle',
  group: 'kanban',                 // ou { name, pull: 'clone', put: true }
  threshold: 4,
  delay: 120,
  delayOnTouchOnly: true,
  animation: 180,
  scroll: true,
  announcements: { move: ({ index, total }) => `Position ${index + 1}/${total}` },
  onStart({ item, from, oldIndex, pointerType }) {},
  onSort({ item, from, to, order, oldIndex, newIndex, clone }) {},
  onEnd({ item, from, to, order, oldIndex, newIndex, cancelled }) {},
});

const s = sortify('#liste');
s.toArray('data-id');              // ['a','b']
s.sort(['b','a'], 'data-id');      // réordonne
s.serialize('data-id');            // { order: [...] }
```

### `autoInit(root?)`

Initialise via attributs data (CDN/no-build).

```html
<ul data-dragly="sortable" data-dragly-group="kanban">
  <li>Un</li><li>Deux</li>
</ul>
<script type="module">
  import { autoInit } from 'dragly';
  autoInit();
</script>
```

## Fonctionnalités

- **Une ligne** : `dragify`, `dropify`, `sortify`, `autoInit`.
- **Multi-cibles** : sélecteur, `Element`, `NodeList`, `Array`.
- **Pointer Events** : souris + tactile natifs, `threshold`/`delay` mobile-safe.
- **Sortable avancé** : vertical/horizontal, grilles, FLIP, placeholder animé, `pull: 'clone'`.
- **Cross-list** : même `group` entre plusieurs `sortify`.
- **Auto-scroll** : près des bords pendant drag/tri.
- **Clavier/A11y** : focus, `Arrow/Home/End`, Space/Enter, `Escape`, `aria-live`, annonces configurables.
- **Helpers** : `toArray`, `sort`, `serialize`.
- **TypeScript** : types `.d.ts` fournis. CSS optionnel `dragly/style.css`.

## Méthodes

Chaque instance expose :

- `enable()` / `disable()` / `destroy()`
- `dragify(...)` ajoute `resetPosition(animate = false)`
- `sortify(...)` ajoute `order()`, `toArray(attr)`, `sort(order, attr)`, `serialize(attr)`

## CDN

```html
<link rel="stylesheet" href="https://unpkg.com/dragly/dist/dragly.css">
<script src="https://unpkg.com/dragly/dist/dragly.min.js"></script>
<script>
  dragly.dragify('.carte', { bounds: 'parent', threshold: 4 });
</script>
```

## Tests

```bash
npm run test      # Vitest (jsdom)
npm run test:e2e  # Playwright
npm run test:all
```

## Notes

- L’API reste volontairement petite; les cas avancés sont activés par options.
- Pour des besoins très spécifiques (virtualisation massive, DnD complexe multi-vues), une lib spécialisée peut rester plus adaptée.

Licence MIT.

---

**Documentation :** [Guide complet et démos interactives](https://fulbert-kfs.github.io/dragly/)
