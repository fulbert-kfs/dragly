/* French to English catalogue for the standalone guides.

   The guides are static HTML, so translations are applied to whole
   blocks (a paragraph, a list item, a table cell) instead of orphan
   text nodes. That keeps inline <code>, <kbd> and <strong> intact and
   makes the English read like English rather than word-by-word. */

import { readLang, writeLang } from './ui.js';
import { detectLang, highlight } from './highlight.js';

const TEXT_FR_EN = {
  /* Shared navigation, footer and actions. */
  "Aller au contenu": `Skip to content`,
  "Accessibilité": `Accessibility`,
  "Démo": `Demo`,
  "Guide": `Guide`,
  "Guides": `Guides`,
  "Continuer": `Continue`,
  "Lire le guide": `Read the guide`,
  "Lire l'API": `Read the API`,
  "Lire l'API complète": `Read the full API`,
  "Lire la documentation": `Read the documentation`,
  "Lire la section accessibilité": `Read the accessibility section`,
  "Lire les recettes": `Read the recipes`,
  "Ouvrir la démo": `Open the demo`,
  "Voir l'API en action": `See the API in action`,
  "Voir le drag and drop en action": `See drag and drop in action`,
  "Voir le kanban en action": `See the kanban in action`,
  "Tester au clavier": `Test with the keyboard`,
  "Tester la migration": `Try the migration`,
  "3 fonctions": `3 functions`,
  "6,7 Ko gzip": `6.7 KB gzip`,
  "MIT. 0 dépendance runtime. Souris, tactile, clavier.":
    `MIT. 0 runtime dependencies. Mouse, touch, keyboard.`,

  /* Shared page metadata values. */
  "Mis à jour le 4 décembre 2026": `Updated December 4, 2026`,
  "6 min de lecture": `6 min read`,
  "7 min de lecture": `7 min read`,
  "8 min de lecture": `8 min read`,
  "9 min de lecture": `9 min read`,
  "Comparaison": `Comparison`,

  /* Guides hub. */
  "Apprendre le drag and drop, sans dépendance.":
    `Learn drag and drop, without dependencies.`,
  "Quatre guides pratiques pour déplacer, déposer et trier en JavaScript. Chaque exemple fonctionne tel quel, avec la même API en trois fonctions.":
    `Four practical guides to move, drop and sort in JavaScript. Every example works as-is, with the same three-function API.`,
  "Drag and drop en JavaScript vanilla": `Vanilla JavaScript drag and drop`,
  "Déplacer une carte, la déposer dans une zone, gérer le tactile et le clavier. Sans framework.":
    `Move a card, drop it in a zone, handle touch and keyboard. No framework.`,
  "Rendre le drag and drop accessible": `Make drag and drop accessible`,
  "Clavier, focus, annonces vocales et alternative aux gestes souris.":
    `Keyboard, focus, screen reader announcements and an alternative to mouse gestures.`,
  "Alternative à SortableJS": `SortableJS alternative`,
  "Comparaison honnête, table de migration et ce qui change concrètement.":
    `An honest comparison, a migration table and what really changes.`,
  "Kanban en JavaScript": `JavaScript kanban`,
  "Trois colonnes, cross-list et sauvegarde locale, sans dépendance.":
    `Three columns, cross-list and local persistence, no dependencies.`,
  "La démo interactive montre chaque fonction avec le code correspondant.":
    `The interactive demo shows each function with its code.`,
  "La démo interactive reprend ces exemples avec le code de chaque fonction.":
    `The interactive demo reuses these examples with the code for each function.`,
  "La démo contient un kanban complet, avec le code et le cross-list.":
    `The demo includes a complete kanban, with the code and cross-list.`,
  "La démo interactive se pilote entièrement avec Tab, Espace et les flèches.":
    `The interactive demo is fully usable with Tab, Space and the arrow keys.`,
  "La démo reprend les cas d'une liste, d'une grille et d'un kanban, avec le code complet.":
    `The demo covers a list, a grid and a kanban, with the full code.`,

  /* Vanilla JavaScript guide. */
  "Drag and drop en JavaScript vanilla, sans dépendance.":
    `Vanilla JavaScript drag and drop, without dependencies.`,
  "Déplacer une carte, la déposer dans une zone, réordonner une liste. Voici comment le faire en JavaScript pur, avec le tactile et le clavier, sans framework et sans dépendance runtime.":
    `Move a card, drop it in a zone, reorder a list. Here is how to do it in plain JavaScript, with touch and keyboard, without a framework or runtime dependencies.`,
  "Pourquoi éviter l'API HTML5 de drag and drop":
    `Why avoid the HTML5 drag and drop API`,
  "L'attribut draggable et les événements dragstart, dragover ou drop existent depuis longtemps, mais ils sont pénibles dès qu'on sort du cas simple : le rendu du fantôme change selon le navigateur, le tactile n'est pas pris en charge de façon fiable, et le clavier n'est pas géré.":
    `The <code>draggable</code> attribute and the <code>dragstart</code>, <code>dragover</code> or <code>drop</code> events have existed for a long time, but they get painful as soon as you leave the simple case: the ghost rendering changes between browsers, touch is not reliably supported, and the keyboard is not handled.`,
  "Une approche par Pointer Events donne un comportement identique à la souris, au doigt et au stylet. C'est ce que fait Dragly : trois fonctions, un seul modèle d'événements, et un état visuel que vous contrôlez en CSS.":
    `An approach built on <strong>Pointer Events</strong> behaves the same with a mouse, a finger and a stylus. That is what Dragly does: three functions, one event model, and a visual state you control in CSS.`,
  "Installer Dragly": `Install Dragly`,
  "Avec npm, puis un import classique :": `With npm, then a standard import:`,
  "Sans build, le module ESM est disponible directement sur unpkg. Le CSS est optionnel : il fournit les classes d'état, vous pouvez aussi écrire les vôtres.":
    `Without a build step, the ESM module is available directly from unpkg. CSS is optional: it provides the state classes, and you can write your own.`,
  "Déplacer un élément": `Move an element`,
  "dragify accepte un sélecteur, un élément, une NodeList ou un tableau. L'option bounds limite le déplacement, threshold évite de déclencher un drag sur un simple clic.":
    `<code>dragify</code> accepts a selector, an element, a <code>NodeList</code> or an array. The <code>bounds</code> option limits movement, and <code>threshold</code> avoids starting a drag on a simple click.`,
  "Pendant le geste, la lib ajoute .dragly-dragging à l'élément. À vous de définir l'ombre, l'opacité ou le curseur dans votre CSS.":
    `During the gesture, the library adds <code>.dragly-dragging</code> to the element. You decide the shadow, opacity or cursor in your CSS.`,
  "Déposer dans une zone": `Drop into a zone`,
  "dropify déclare une cible. accept filtre les éléments, canDrop permet une règle métier, et onDrop reçoit l'élément déposé. La classe .dragly-over est appliquée pendant le survol.":
    `<code>dropify</code> declares a target. <code>accept</code> filters items, <code>canDrop</code> adds a business rule, and <code>onDrop</code> receives the dropped element. The <code>.dragly-over</code> class is applied while hovering.`,
  "Le HTML et le CSS complets": `The complete HTML and CSS`,
  "Un exemple minimal, à copier dans une page :": `A minimal example, ready to paste into a page:`,
  "À retenir : mettez touch-action: none sur les éléments déplaçables. Sans cela, le navigateur mobile interprète le geste comme un scroll et annule le drag.":
    `<strong>Remember:</strong> set <code>touch-action: none</code> on draggable elements. Without it, the mobile browser treats the gesture as a scroll and cancels the drag.`,
  "Trier une liste": `Sort a list`,
  "Pour réordonner, sortify suffit. Il gère les listes verticales, les grilles et les kanban, avec animation FLIP et placeholder.":
    `To reorder, <code>sortify</code> is enough. It handles vertical lists, grids and kanban boards, with FLIP animation and a placeholder.`,
  "L'instance expose toArray(), sort() et serialize() pour récupérer ou appliquer un ordre sans toucher au DOM à la main.":
    `The instance exposes <code>toArray()</code>, <code>sort()</code> and <code>serialize()</code> to read or apply an order without touching the DOM by hand.`,
  "Clavier et tactile": `Keyboard and touch`,
  "Le clavier est actif par défaut. Tab place le focus, Espace ou Entrée saisit l'élément, les flèches le déplacent, Échap annule. Les changements sont annoncés dans une zone aria-live.":
    `The keyboard is enabled by default. <kbd>Tab</kbd> moves focus, <kbd>Space</kbd> or <kbd>Enter</kbd> picks up the element, the arrow keys move it, and <kbd>Escape</kbd> cancels. Changes are announced in an <code>aria-live</code> region.`,
  "Côté tactile, rien à faire : les Pointer Events couvrent le doigt et le stylet. Le threshold et delay permettent d'éviter les faux positifs.":
    `On touch, there is nothing to do: Pointer Events cover fingers and styluses. <code>threshold</code> and <code>delay</code> help avoid false positives.`,
  "Ce qu'il faut retenir": `What to remember`,
  "Utilisez les Pointer Events plutôt que l'API HTML5.":
    `Use Pointer Events instead of the HTML5 API.`,
  "Ajoutez touch-action: none et un curseur grab.":
    `Add <code>touch-action: none</code> and a <code>grab</code> cursor.`,
  "Filtrez les cibles avec accept et canDrop.":
    `Filter targets with <code>accept</code> and <code>canDrop</code>.`,
  "Prévoyez le clavier et une alternative bouton pour les actions essentielles.":
    `Plan for the keyboard and a button alternative for essential actions.`,
  "Gardez le CSS d'état lisible : .dragly-dragging, .dragly-over.":
    `Keep the state CSS readable: <code>.dragly-dragging</code>, <code>.dragly-over</code>.`,

  /* Accessible drag and drop guide. */
  "Rendre le drag and drop accessible au clavier.":
    `Make drag and drop keyboard accessible.`,
  "Un drag and drop qui ne fonctionne qu'à la souris exclut une partie des utilisateurs. Voici les bases pour le rendre utilisable au clavier, au lecteur d'écran et sur mobile, sans sacrifier le geste.":
    `Drag and drop that only works with a mouse excludes part of your audience. Here are the basics to make it usable with a keyboard, a screen reader and on mobile, without giving up the gesture.`,
  "Le problème : une interaction pensée pour la souris":
    `The problem: an interaction designed for the mouse`,
  "Les gestes de glisser-déposer sont visuels et continus. Au clavier, il n'y a ni curseur ni position intermédiaire. Au lecteur d'écran, il n'y a aucun retour sur ce qui bouge. Résultat : une interface qui semble fonctionner, mais qui bloque une partie du public.":
    `Drag and drop gestures are visual and continuous. With a keyboard there is no cursor and no intermediate position. With a screen reader there is no feedback about what is moving. The result is an interface that seems to work but blocks part of the audience.`,
  "La règle de base est simple : toute action réalisable par un geste doit avoir un équivalent au clavier. Le drag and drop peut rester un raccourci agréable, il ne doit pas être le seul moyen.":
    `The basic rule is simple: <strong>every action that can be done with a gesture must have a keyboard equivalent.</strong> Drag and drop can remain a pleasant shortcut, but it must not be the only way.`,
  "Ce que Dragly fait par défaut": `What Dragly does by default`,
  "Les éléments déplaçables sont focusables et reçoivent un contour visible.":
    `Draggable elements are focusable and receive a visible outline.`,
  "Espace ou Entrée saisit l'élément, les flèches le déplacent.":
    `<kbd>Space</kbd> or <kbd>Enter</kbd> picks up the element, and the arrow keys move it.`,
  "Échap annule le déplacement en cours.":
    `<kbd>Escape</kbd> cancels the current move.`,
  "Une zone aria-live annonce la prise, le dépôt et l'annulation.":
    `An <code>aria-live</code> region announces pick up, drop and cancellation.`,
  "Le tri expose l'ancienne et la nouvelle position dans les événements.":
    `Sorting exposes the old and new position in its events.`,
  "L'option keyboard est active par défaut. Vous pouvez la désactiver si un composant parent gère déjà le clavier, mais c'est rarement une bonne idée.":
    `The <code>keyboard</code> option is enabled by default. You can disable it if a parent component already handles the keyboard, but that is rarely a good idea.`,
  "Écrire des annonces utiles": `Write useful announcements`,
  "Les messages par défaut sont en français et génériques. Si votre interface a un vocabulaire propre, personnalisez-les. Une annonce doit indiquer l'action et, si possible, la position.":
    `The default messages are in French and generic. If your interface has its own vocabulary, customize them. An announcement should state the action and, when possible, the position.`,
  "Attention : une annonce automatique ne remplace pas une alternative clavier. Elle accompagne l'action, elle ne la rend pas accessible à elle seule.":
    `<strong>Note:</strong> an automatic announcement does not replace a keyboard alternative. It accompanies the action; it does not make it accessible on its own.`,
  "Prévoir une alternative pour les actions essentielles":
    `Provide an alternative for essential actions`,
  "Pour un tri, ajoutez des boutons Monter et Descendre sur chaque ligne. C'est moins élégant qu'un drag, mais c'est prévisible, testable et compatible avec tous les lecteurs d'écran.":
    `For sorting, add Move up and Move down buttons on each row. It is less elegant than dragging, but it is predictable, testable and compatible with every screen reader.`,
  "Checklist avant de livrer": `Checklist before shipping`,
  "Le parcours complet se fait au clavier, sans souris.":
    `The complete flow works with the keyboard, without a mouse.`,
  "Le focus est visible et ne se perd pas après un déplacement.":
    `Focus is visible and is not lost after a move.`,
  "Les changements sont annoncés, pas seulement affichés.":
    `Changes are announced, not only displayed.`,
  "L'état ne repose pas uniquement sur la couleur : bordure, texte ou icône.":
    `State does not rely on color alone: use a border, text or an icon.`,
  "Les animations respectent prefers-reduced-motion.":
    `Animations respect <code>prefers-reduced-motion</code>.`,
  "Une alternative bouton existe pour les actions essentielles.":
    `A button alternative exists for essential actions.`,
  "Tester en 60 secondes": `Test in 60 seconds`,
  "Rechargez la page et appuyez sur Tab jusqu'au premier élément.":
    `Reload the page and press <kbd>Tab</kbd> until you reach the first element.`,
  "Appuyez sur Espace, puis déplacez avec les flèches.":
    `Press <kbd>Space</kbd>, then move with the arrow keys.`,
  "Appuyez sur Échap : l'élément doit revenir à sa place.":
    `Press <kbd>Escape</kbd>: the element should return to its place.`,
  "Refaites le test avec un lecteur d'écran et vérifiez les annonces.":
    `Repeat the test with a screen reader and check the announcements.`,
  "Répétez sur mobile, au doigt, avec un scroll autour de la zone.":
    `Repeat on mobile, with a finger, while scrolling around the zone.`,

  /* SortableJS alternative guide. */
  "Une alternative à SortableJS, sans dépendance.":
    `A SortableJS alternative, without dependencies.`,
  "SortableJS est solide et très répandu. Dragly prend un autre parti : trois fonctions, zéro dépendance runtime, et le clavier intégré. Voici ce qui change, comment migrer, et dans quels cas rester sur SortableJS.":
    `SortableJS is solid and very popular. Dragly takes a different stance: three functions, zero runtime dependencies, and keyboard support built in. Here is what changes, how to migrate, and when to stay on SortableJS.`,
  "Pourquoi chercher une alternative": `Why look for an alternative`,
  "On change rarement de bibliothèque par curiosité. En général, c'est pour réduire le poids, éviter une dépendance de plus, ou parce que l'accessibilité clavier est devenue un critère. Dragly répond à ces trois besoins avec une API volontairement petite.":
    `People rarely switch libraries out of curiosity. Usually it is to reduce weight, avoid one more dependency, or because keyboard accessibility has become a requirement. Dragly answers those three needs with a deliberately small API.`,
  "Ce n'est pas une réécriture de SortableJS et ce n'est pas un remplacement universel. C'est un choix différent, adapté aux interfaces qui tiennent dans trois verbes : déplacer, déposer, trier.":
    `This is not a rewrite of SortableJS and not a universal replacement. It is a different choice, suited to interfaces that fit into three verbs: move, drop, sort.`,
  "Comparaison rapide": `Quick comparison`,
  "Critère": `Criterion`,
  "Poids": `Weight`,
  "Clavier et ARIA": `Keyboard and ARIA`,
  "Licence": `License`,
  "Plus élevé selon la version": `Higher depending on the version`,
  "Intégrés": `Built in`,
  "Constructeur et options": `Constructor and options`,
  "À compléter": `To be completed`,
  "Types fournis": `Types included`,
  "Selon la version": `Depending on the version`,
  "Comparez les versions que vous utilisez réellement. Les deux projets évoluent. Les chiffres ci-dessus décrivent Dragly 1.0 et l'état général de SortableJS, pas une vérité figée.":
    `<strong>Compare the versions you actually use.</strong> Both projects evolve. The figures above describe Dragly 1.0 and the general state of SortableJS, not a frozen truth.`,
  "Migrer une liste simple": `Migrate a simple list`,
  "Avant, avec SortableJS :": `Before, with SortableJS:`,
  "Après, avec Dragly :": `After, with Dragly:`,
  "La différence principale est item. SortableJS déduit les enfants ; Dragly demande le sélecteur explicitement, ce qui évite les surprises sur les listes qui contiennent d'autres éléments.":
    `The main difference is <code>item</code>. SortableJS infers the children; Dragly asks for the selector explicitly, which avoids surprises on lists that contain other elements.`,
  "Correspondance des options": `Option mapping`,
  "Remarque": `Note`,
  "Durée en millisecondes": `Duration in milliseconds`,
  "Sélecteur de la poignée": `Handle selector`,
  "Nom ou objet avec pull et put":
    `Name or object with <code>pull</code> and <code>put</code>`,
  "Appui long avant le drag": `Long press before dragging`,
  "Réserve le délai au tactile": `Restricts the delay to touch`,
  "Auto-scroll près des bords": `Auto-scroll near the edges`,
  "Non couverts": `Not covered`,
  "À adapter en CSS ou via canDrop":
    `Adapt in CSS or through <code>canDrop</code>`,
  "Correspondance des événements": `Event mapping`,
  "Reçoit item, from, oldIndex, pointerType":
    `Receives <code>item</code>, <code>from</code>, <code>oldIndex</code>, <code>pointerType</code>`,
  "Reçoit aussi order et clone":
    `Also receives <code>order</code> and <code>clone</code>`,
  "Reçoit cancelled en plus":
    `Also receives <code>cancelled</code>`,
  "Utilisez from et to pour distinguer le cas":
    `Use <code>from</code> and <code>to</code> to tell the cases apart`,
  "Ce que Dragly ne remplace pas": `What Dragly does not replace`,
  "La virtualisation de très longues listes.":
    `Virtualization of very long lists.`,
  "Le drag entre fenêtres ou entre iframes.":
    `Dragging between windows or between iframes.`,
  "Les arbres imbriqués complexes et les plugins de l'écosystème SortableJS.":
    `Complex nested trees and plugins from the SortableJS ecosystem.`,
  "Les besoins très spécifiques qui justifient une bibliothèque spécialisée.":
    `Very specific needs that justify a specialized library.`,
  "Dans ces cas, garder SortableJS ou une solution dédiée est un choix raisonnable. Dragly vise le cas courant : des cartes, des listes, des grilles et des kanban, avec une API courte et un comportement accessible.":
    `In those cases, keeping SortableJS or a dedicated solution is a reasonable choice. Dragly targets the common case: cards, lists, grids and kanban boards, with a short API and accessible behavior.`,
  "Quand choisir l'un ou l'autre": `When to choose one or the other`,
  "Choisissez Dragly si vous voulez peu de code, aucune dépendance, une taille maîtrisée et le clavier sans travail supplémentaire.":
    `<strong>Choose Dragly</strong> if you want little code, no dependencies, a controlled size and keyboard support without extra work.`,
  "Gardez SortableJS si vous dépendez déjà de ses plugins, de ses cas avancés, ou si votre équipe connaît déjà son API par cœur.":
    `<strong>Keep SortableJS</strong> if you already depend on its plugins or advanced cases, or if your team already knows its API by heart.`,

  /* Kanban guide. */
  "Créer un kanban en JavaScript, sans dépendance.":
    `Build a kanban board in JavaScript, without dependencies.`,
  "Trois colonnes, des cartes qui passent de l'une à l'autre, et un ordre sauvegardé. Voici un kanban complet en JavaScript pur, avec le clavier et le tactile, sans framework et sans dépendance runtime.":
    `Three columns, cards that move from one to another, and a saved order. Here is a complete kanban board in plain JavaScript, with keyboard and touch, without a framework or runtime dependencies.`,
  "Le HTML de départ": `The starting HTML`,
  "Un kanban n'est qu'une suite de listes. Chaque colonne est un ul avec un attribut qui l'identifie, et chaque carte est un li. Rien de plus.":
    `A kanban board is just a series of lists. Each column is a <code>ul</code> with an identifying attribute, and each card is a <code>li</code>. Nothing more.`,
  "Activer le tri et le cross-list": `Enable sorting and cross-list`,
  "sortify s'applique à chaque liste. L'option group autorise le passage d'une liste à l'autre : deux listes qui partagent le même nom de groupe peuvent échanger leurs cartes.":
    `<code>sortify</code> applies to each list. The <code>group</code> option allows moving between lists: two lists that share the same group name can exchange cards.`,
  "Par défaut, une carte peut sortir de sa liste et entrer dans une autre. Si vous voulez contrôler ce comportement, passez un objet à group avec pull et put, comme dans SortableJS.":
    `By default, a card can leave its list and enter another. To control that behavior, pass an object to <code>group</code> with <code>pull</code> and <code>put</code>, as in SortableJS.`,
  "Sauvegarder l'ordre": `Save the order`,
  "onEnd reçoit la carte, la liste d'origine, la liste de destination et les index. C'est le seul endroit nécessaire pour persister l'état.":
    `<code>onEnd</code> receives the card, the source list, the destination list and the indexes. It is the only place you need to persist the state.`,
  "Pour restaurer, relisez l'objet et replacez les cartes au bon endroit avec sort(), ou en réordonnant le DOM avant d'initialiser Dragly.":
    `To restore, read the object back and put the cards in the right place with <code>sort()</code>, or by reordering the DOM before initializing Dragly.`,
  "Le style minimal": `The minimal style`,
  "Le kanban n'a besoin que de quelques règles. L'important est touch-action: none sur les cartes et une hauteur minimale sur les listes pour qu'une colonne vide reste une cible de dépôt.":
    `The kanban needs only a few rules. The important ones are <code>touch-action: none</code> on cards and a minimum height on lists so an empty column remains a drop target.`,
  "Accessibilité : ne pas oublier le bouton": `Accessibility: do not forget the button`,
  "Le glisser-déposer est un raccourci. Pour une application réelle, ajoutez un menu « Déplacer vers » sur chaque carte, ou des boutons dans un menu contextuel. Le clavier de Dragly déplace la carte, mais un bouton reste plus simple à comprendre et à tester.":
    `Drag and drop is a shortcut. For a real application, add a "Move to" menu on each card, or buttons in a context menu. Dragly's keyboard support moves the card, but a button remains easier to understand and test.`,
  "Bon réflexe : gardez les identifiants dans le DOM (data-id). Vous pourrez reconstruire l'état côté serveur sans dépendre de l'ordre visuel.":
    `<strong>Good habit:</strong> keep identifiers in the DOM (<code>data-id</code>). You can rebuild the state on the server without depending on the visual order.`,
  "Une liste = un ul, une carte = un li.":
    `One list = one <code>ul</code>, one card = one <code>li</code>.`,
  "group autorise le passage entre colonnes.":
    `<code>group</code> allows moving between columns.`,
  "onEnd suffit pour sauvegarder l'état.":
    `<code>onEnd</code> is enough to save the state.`,
  "Une hauteur minimale garde les colonnes vides utilisables.":
    `A minimum height keeps empty columns usable.`,
  "Prévoyez toujours une alternative bouton pour les actions clés.":
    `Always provide a button alternative for key actions.`,

  /* Composite "next guide" links keep their inline <small> subtitle. */
  "Drag and drop en JavaScript vanilla Les bases, sans framework.":
    `Vanilla JavaScript drag and drop<small>The basics, without a framework.</small>`,
  "Rendre le drag and drop accessible au clavier Focus, annonces et alternative aux gestes souris.":
    `Make drag and drop keyboard accessible<small>Focus, announcements and an alternative to mouse gestures.</small>`,
  "Alternative à SortableJS Comparaison, migration et limites.":
    `SortableJS alternative<small>Comparison, migration and limits.</small>`,
  "Créer un kanban en JavaScript Trois colonnes, cross-list et sauvegarde locale.":
    `JavaScript kanban<small>Three columns, cross-list and local persistence.</small>`,

  /* Comparison table header that has no accent. */
  "Dépendances runtime": `Runtime dependencies`,
};

const ATTR_FR_EN = {
  "Dragly, accueil": `Dragly, home`,
  "Fil d'Ariane": `Breadcrumb`,
  "Guides suivants": `Next guides`,
  "Liens de pied de page": `Footer links`,
  "Voir le dépôt GitHub": `View GitHub repository`,
};

/* Code samples keep their identifiers, but the parts a reader actually
   reads (comments, labels, demo strings) follow the page language. */
const CODE_FR_EN = [
  ["Carte attrapée. Utilisez les flèches pour la déplacer.", "Card picked up. Use the arrow keys to move it."],
  ["Carte déposée.", "Card dropped."],
  ["Déplacement annulé.", "Move cancelled."],
  ["Position ${index + 1} sur ${total}.", "Position ${index + 1} of ${total}."],
  ["<span>Étape 1</span>", "<span>Step 1</span>"],
  ['aria-label="Monter Étape 1"', 'aria-label="Move Step 1 up"'],
  ['aria-label="Descendre Étape 1"', 'aria-label="Move Step 1 down"'],
  ["// obligatoire : le sélecteur des enfants triables", "// required: the selector for sortable children"],
  ["// 'parent', 'window', un sélecteur ou un Element", "// 'parent', 'window', a selector or an Element"],
  ["// pixels avant de considérer que c'est un drag", "// pixels before it counts as a drag"],
  ["// Space/Enter pour saisir, flèches pour déplacer", "// Space/Enter to pick up, arrows to move"],
  ["'refusé'", "'rejected'"],
  ["Ma carte", "My card"],
  ["Déposer ici", "Drop here"],
  ["// optionnel : seule la poignée lance le tri", "// optional: only the handle starts sorting"],
  ["// même groupe pour toutes les colonnes", "// same group for every column"],
  ["// on ne sort pas de Terminé", "// cards cannot leave Done"],
  ["À faire", "To do"],
  ["En cours", "In progress"],
  ["Terminé", "Done"],
  ["Maquetter la page", "Mock up the page"],
  ["Écrire les tests", "Write the tests"],
];

const META = {
  index: {
    fr: {
      title: "Guides Dragly : drag and drop en JavaScript",
      description:
        "Guides Dragly : drag and drop en JavaScript vanilla, accessibilité clavier, kanban, et migration depuis SortableJS.",
      ogTitle: "Guides Dragly : drag and drop en JavaScript",
      ogDescription:
        "Tutoriels pratiques pour déplacer, déposer et trier en JavaScript, sans dépendance.",
    },
    en: {
      title: "Dragly guides: drag and drop in JavaScript",
      description:
        "Practical Dragly guides: vanilla JavaScript drag and drop, keyboard accessibility, kanban, and migrating from SortableJS.",
      ogTitle: "Dragly guides: drag and drop in JavaScript",
      ogDescription:
        "Practical tutorials to move, drop and sort in JavaScript, without dependencies.",
    },
  },
  "drag-and-drop-vanilla-js": {
    fr: {
      title: "Drag and drop en JavaScript vanilla, sans dépendance",
      description:
        "Créer un drag and drop en JavaScript vanilla : déplacer un élément, le déposer dans une zone, trier une liste, avec le tactile et le clavier. Sans framework ni dépendance.",
      ogTitle: "Drag and drop en JavaScript vanilla, sans dépendance",
      ogDescription:
        "Déplacer, déposer et trier en JavaScript pur, avec le tactile et le clavier.",
    },
    en: {
      title: "Vanilla JavaScript drag and drop, without dependencies",
      description:
        "Build drag and drop in vanilla JavaScript: move an element, drop it in a zone, sort a list, with touch and keyboard. No framework, no dependencies.",
      ogTitle: "Vanilla JavaScript drag and drop, without dependencies",
      ogDescription:
        "Move, drop and sort in plain JavaScript, with touch and keyboard.",
    },
  },
  "accessible-drag-and-drop": {
    fr: {
      title: "Rendre le drag and drop accessible au clavier",
      description:
        "Rendre le drag and drop accessible : clavier, focus, annonces aria-live et alternative aux gestes souris. Guide pratique avec Dragly.",
      ogTitle: "Rendre le drag and drop accessible au clavier",
      ogDescription:
        "Focus, annonces aria-live et alternative aux gestes souris pour un drag and drop utilisable par tous.",
    },
    en: {
      title: "Make drag and drop keyboard accessible",
      description:
        "Make drag and drop accessible: keyboard, focus, aria-live announcements and an alternative to mouse gestures. A practical guide with Dragly.",
      ogTitle: "Make drag and drop keyboard accessible",
      ogDescription:
        "Focus, aria-live announcements and an alternative to mouse gestures for drag and drop everyone can use.",
    },
  },
  "alternative-sortablejs": {
    fr: {
      title: "Alternative à SortableJS : comparaison et migration",
      description:
        "Comparaison entre Dragly et SortableJS, table de migration des options et des événements, et limites à connaître avant de changer de bibliothèque.",
      ogTitle: "Alternative à SortableJS : comparaison et migration",
      ogDescription:
        "Ce qui change entre SortableJS et Dragly, comment migrer une liste, et quand garder SortableJS.",
    },
    en: {
      title: "SortableJS alternative: comparison and migration",
      description:
        "A comparison of Dragly and SortableJS, a migration table for options and events, and the limits to know before switching libraries.",
      ogTitle: "SortableJS alternative: comparison and migration",
      ogDescription:
        "What changes between SortableJS and Dragly, how to migrate a list, and when to keep SortableJS.",
    },
  },
  "kanban-javascript": {
    fr: {
      title: "Créer un kanban en JavaScript, sans dépendance",
      description:
        "Créer un tableau kanban en JavaScript avec trois colonnes, le déplacement entre listes et la sauvegarde locale, sans framework ni dépendance.",
      ogTitle: "Créer un kanban en JavaScript, sans dépendance",
      ogDescription: "Trois colonnes, cross-list et sauvegarde locale en JavaScript pur.",
    },
    en: {
      title: "Build a kanban board in JavaScript, without dependencies",
      description:
        "Build a kanban board in JavaScript with three columns, moving cards between lists and local persistence, without a framework or dependencies.",
      ogTitle: "Build a kanban board in JavaScript, without dependencies",
      ogDescription: "Three columns, cross-list and local persistence in plain JavaScript.",
    },
  },
};

const BLOCK_SELECTOR = [
  'h1', 'h2', 'h3', 'p', 'li', 'th', 'td',
  '.note', '.kicker', '.lead',
  '.guide-meta span',
  '.crumbs a', '.crumbs span',
  '.guide-card h2', '.guide-card p', '.guide-card span',
  '.guide-next a',
  '.footer-note', '.footer-links a',
  '.nav-links a', '.skip-link',
].join(',');

const ATTRS = ['aria-label', 'title', 'alt', 'placeholder'];
const normalize = (text) => text.replace(/\s+/g, ' ').trim();

let lang = 'fr';
let blocks = [];
let attributes = [];
const codeSources = new WeakMap();

function pageKey() {
  const file = location.pathname.split('/').pop() || 'index.html';
  return file === 'index.html' || file === '' ? 'index' : file.replace(/\.html$/, '');
}

function collectBlocks() {
  blocks = [...document.querySelectorAll(BLOCK_SELECTOR)]
    .filter((el) => !el.querySelector(BLOCK_SELECTOR))
    .map((el) => ({ el, fr: el.innerHTML, key: normalize(el.textContent) }));
}

function applyBlocks() {
  const map = TEXT_FR_EN;

  for (const item of blocks) {
    const next = lang === 'en' ? map[item.key] : undefined;
    item.el.innerHTML = next ?? item.fr;
  }
}

function collectAttributes() {
  attributes = [...document.querySelectorAll('[aria-label], [title], [alt], [placeholder]')]
    .map((el) => ({
      el,
      values: Object.fromEntries(ATTRS.map((name) => [name, el.getAttribute(name)])),
    }));
}

function applyAttributes() {
  for (const { el, values } of attributes) {
    for (const name of ATTRS) {
      const original = values[name];
      if (original == null) continue;

      const next = lang === 'en' ? ATTR_FR_EN[normalize(original)] : original;
      el.setAttribute(name, next ?? original);
    }
  }
}

function setMeta(attr, name, content) {
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.append(el);
  }
  el.setAttribute('content', content);
}

function applyMeta() {
  const meta = META[pageKey()];
  if (!meta) return;

  const copy = meta[lang];
  document.title = copy.title;
  setMeta('name', 'description', copy.description);
  setMeta('property', 'og:title', copy.ogTitle);
  setMeta('property', 'og:description', copy.ogDescription);
  setMeta('property', 'og:locale', lang === 'en' ? 'en_US' : 'fr_FR');
  setMeta('property', 'og:locale:alternate', lang === 'en' ? 'fr_FR' : 'en_US');

  const image = `https://fulbert-kfs.github.io/dragly/assets/img/og-image${lang === 'en' ? '-en' : ''}.png`;
  setMeta('property', 'og:image', image);
  setMeta('name', 'twitter:image', image);
  setMeta('name', 'twitter:title', copy.ogTitle);
  setMeta('name', 'twitter:description', copy.ogDescription);
}

function applyButton() {
  const button = document.getElementById('lang-toggle');
  if (!button) return;

  button.textContent = lang === 'fr' ? 'EN' : 'FR';
  button.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
}

function applyAll() {
  document.documentElement.lang = lang;
  applyBlocks();
  applyAttributes();
  applyMeta();
  applyButton();
  highlightCode();
}

function translateCode(source) {
  if (lang !== 'en') return source;

  let out = source;
  for (const [fr, en] of CODE_FR_EN) out = out.split(fr).join(en);
  return out;
}

function highlightCode() {
  for (const code of document.querySelectorAll('.guide pre > code')) {
    if (!codeSources.has(code)) codeSources.set(code, code.textContent);

    const raw = codeSources.get(code);
    const source = translateCode(raw);
    const name = code.dataset.lang || detectLang(raw);
    code.innerHTML = highlight(source, name);
  }
}

export function initGuides() {
  lang = readLang();
  collectBlocks();
  collectAttributes();
  applyAll();

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    lang = lang === 'fr' ? 'en' : 'fr';
    writeLang(lang);
    applyAll();
  });
}

if (document.querySelector('.guide')) initGuides();
