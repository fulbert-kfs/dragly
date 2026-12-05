/* French to English catalogue for the documentation page.
   Text nodes and attributes are translated in place so the interactive
   demos keep their listeners and their state. */

import { byId, readLang, writeLang } from './ui.js';

const TEXT_FR_EN = {
  "Aller au contenu": "Skip to content",
  "Démarrage": "Getting started",
  "Recettes": "Recipes",
  "Accessibilité": "Accessibility",
  "Démo": "Demo",
  "Partager cette page": "Share this page",
  "Lien copié": "Link copied",
  "Lien partagé": "Link shared",
  "Le drag and drop,": "Drag and drop,",
  "sans la complexité.": "without the complexity.",
  "Trois fonctions, zéro dépendance runtime, et tout ce qu'il faut pour déplacer, déposer et trier. Ce guide couvre l'installation, l'API complète, les recettes et l'accessibilité, de A à Z.":
    "Three functions, zero runtime dependencies, and everything you need to move, drop and sort. This guide covers installation, the full API, recipes and accessibility, from A to Z.",
  "Commencer": "Get started",
  "Explorer l'API": "Explore the API",
  "0 dépendance runtime": "0 runtime dependencies",
  "6,7 KB gzip": "6.7 KB gzip",
  "TypeScript inclus": "TypeScript included",
  "Clavier + tactile": "Keyboard + touch",
  "01 · glisse la carte": "01 · drag the card",
  "Déplace-moi": "Move me",
  "Souris, tactile ou clavier": "Mouse, touch or keyboard",
  "Dépose la carte ici": "Drop the card here",
  "puis": "then",
  "Pourquoi Dragly": "Why Dragly",
  "Petit par choix.": "Small by choice.",
  "Complet par défaut.": "Complete by default.",
  "L'API reste minuscule, mais les comportements qui comptent vraiment sont déjà là : tactile, clavier, animations, cross-list, clone et accessibilité.":
    "The API stays tiny, but the behaviours that really matter are already there: touch, keyboard, animations, cross-list, clone and accessibility.",
  "Trois verbes, une promesse.": "Three verbs, one promise.",
  "Tout part de trois intentions claires.": "It all starts with three clear intentions.",
  "déplacer": "move",
  "déposer": "drop",
  "trier": "sort",
  "Poids": "Weight",
  "dépendance": "dependency",
  "Environ 6,7 KB gzip. Aucun moteur, aucun framework, aucun polyfill.":
    "About 6.7 KB gzip. No engine, no framework, no polyfill.",
  "Fluide": "Fluid",
  "FLIP, placeholder animé et auto-scroll. Les éléments suivent le doigt, pas une durée figée.":
    "FLIP, animated placeholder and auto-scroll. Elements follow your finger, not a fixed duration.",
  "Clavier complet, rôles ARIA, annonces aria-live et respect de":
    "Full keyboard support, ARIA roles, aria-live announcements and respect for",
  "Tactile": "Touch",
  "et": "and",
  "évitent de voler le scroll sur mobile. Le drag commence quand l'intention est claire.":
    "avoid stealing scroll on mobile. Dragging starts when the intent is clear.",
  "En ligne en trois étapes.": "Online in three steps.",
  "Pas de build obligatoire, pas de configuration. Installe, importe, initialise.":
    "No build required, no configuration. Install, import, initialize.",
  "Installer": "Install",
  "Choisis npm ou le CDN. Le CSS est optionnel : tout fonctionne sans lui, il ajoute seulement les états visuels.":
    "Choose npm or the CDN. CSS is optional: everything works without it, it only adds the visual states.",
  "Copier": "Copy",
  "style optionnel": "optional styles",
  "En CDN :": "Via CDN:",
  ", puis": ", then",
  "Initialiser": "Initialize",
  "Une ligne suffit pour démarrer. Les options ne servent que lorsque le comportement par défaut ne suffit pas.":
    "One line is enough to get started. Options only matter when the default behaviour is not enough.",
  "Appelle l'initialisation après le rendu du DOM. En React, fais-le dans un":
    "Call initialization after the DOM is rendered. In React, do it in a",
  ", et pense à": ", and remember to",
  "au démontage.": "on unmount.",
  "Utiliser": "Use",
  "Glisse une ligne, ou utilise": "Drag a row, or use",
  "puis les flèches. C'est le même composant que dans la vraie vie.":
    "then the arrow keys. It is the same component as in real life.",
  "Liste triable": "Sortable list",
  "glisser ou clavier": "drag or keyboard",
  "Concevoir l'API": "Design the API",
  "Écrire les tests": "Write the tests",
  "Polir la démo": "Polish the demo",
  "Publier sur npm": "Publish to npm",
  "Référence": "Reference",
  "L'API, en entier.": "The API, in full.",
  "Chaque option, chaque callback, chaque méthode. Les défauts sont pensés pour être les bons.":
    "Every option, every callback, every method. The defaults are meant to be the right ones.",
  "Sur cette page": "On this page",
  "Méthodes": "Methods",
  "Déplacer": "Move",
  "Rend un ou plusieurs éléments déplaçables. Accepte un sélecteur, un":
    "Makes one or more elements draggable. Accepts a selector, an",
  ", une": ", a",
  "ou un tableau. Retourne une instance, ou un tableau d'instances quand la cible en contient plusieurs.":
    "or an array. Returns an instance, or an array of instances when the target contains several.",
  "Défaut": "Default",
  "Sélecteur de la poignée qui démarre le drag.":
    "Selector for the handle that starts the drag.",
  "Limite le déplacement à une zone.": "Restricts movement to an area.",
  "Verrouille un axe.": "Locks an axis.",
  "Distance en px avant de démarrer le drag.": "Distance in px before the drag starts.",
  "Délai en ms avant de démarrer, utile sur mobile.":
    "Delay in ms before starting, useful on mobile.",
  "Applique le délai uniquement au tactile.": "Applies the delay to touch only.",
  "Retour animé si le drop échoue ou sort de toute zone.":
    "Animated return if the drop fails or leaves every zone.",
  "Auto-scroll quand le pointeur approche d'un bord.":
    "Auto-scroll when the pointer nears an edge.",
  "Distance du bord qui déclenche l'auto-scroll, en px.":
    "Edge distance that triggers auto-scroll, in px.",
  "Vitesse maximale de l'auto-scroll.": "Maximum auto-scroll speed.",
  "Active le déplacement au clavier.": "Enables keyboard movement.",
  "Pas des flèches en px (×4 avec Maj).": "Arrow step in px (×4 with Shift).",
  "Textes aria-live :": "aria-live texts:",
  "Classe appliquée pendant le drag.": "Class applied during the drag.",
  "Désactive l'instance dès la création.": "Disables the instance on creation.",
  "Bon à savoir": "Good to know",
  "utilise": "uses",
  "pour déplacer l'élément. Évite d'appliquer ta propre transformation CSS sur la même cible : mets plutôt l'élément dans un wrapper si tu as besoin d'un scale permanent.":
    "to move the element. Avoid applying your own CSS transform to the same target: put the element in a wrapper instead if you need a permanent scale.",
  "exemple complet": "full example",
  "Déposer": "Drop",
  "Déclare une zone de dépôt. La détection se fait au centre de l'élément déplacé, et la dernière zone enregistrée gagne en cas de chevauchement.":
    "Declares a drop zone. Detection uses the centre of the dragged element, and the last registered zone wins when zones overlap.",
  "Sélecteur CSS que l'élément doit matcher.": "CSS selector the element must match.",
  "Règle métier synchrone :": "Synchronous business rule:",
  "Déplace l'élément dans la zone après un drop accepté.":
    "Moves the element into the zone after an accepted drop.",
  "Classe appliquée quand un élément survole la zone.":
    "Class applied when an element hovers the zone.",
  "Désactive la zone.": "Disables the zone.",
  "Dropzone avec capture": "Dropzone with capture",
  "Réinitialiser": "Reset",
  "Dépose-moi": "Drop me",
  "Dépose ici": "Drop here",
  "règles de drop": "drop rules",
  "Trier": "Sort",
  "Rend une liste, une grille ou un kanban réordonnable. Le layout est détecté automatiquement : vertical, horizontal ou grille. Le FLIP et le placeholder animé sont intégrés.":
    "Makes a list, grid or kanban reorderable. Layout is detected automatically: vertical, horizontal or grid. FLIP and the animated placeholder are built in.",
  "Sélecteur des enfants triables.": "Selector for sortable children.",
  "Poignée qui démarre le tri.": "Handle that starts sorting.",
  "Cross-list :": "Cross-list:",
  "duplique.": "duplicates.",
  "Distance en px avant de démarrer.": "Distance in px before starting.",
  "Délai en ms (tactile par défaut).": "Delay in ms (touch by default).",
  "Durée du FLIP en ms.": "FLIP duration in ms.",
  "désactive.": "disables.",
  "Auto-scroll pendant le tri.": "Auto-scroll while sorting.",
  "Distance du bord en px.": "Edge distance in px.",
  "Vitesse maximale.": "Maximum speed.",
  "Classe de l'élément en cours de tri.": "Class of the element being sorted.",
  "Classe du placeholder animé.": "Class of the animated placeholder.",
  "Classe de la source quand on clone.": "Class of the source when cloning.",
  "Désactive l'instance.": "Disables the instance.",
  "Payload de tri": "Sort payload",
  "Grille FLIP": "FLIP grid",
  "glisse les tuiles": "drag the tiles",
  "Méthode": "Method",
  "Retour": "Returns",
  "Éléments triables dans l'ordre courant.": "Sortable elements in the current order.",
  "Valeurs d'attribut dans l'ordre courant.": "Attribute values in the current order.",
  "Réordonne selon une liste de valeurs.": "Reorders according to a list of values.",
  "Objet prêt à sauvegarder.": "Object ready to save.",
  "uniquement : replace l'élément à son origine.": "only: resets the element to its origin.",
  "Toutes les instances. Active ou suspend les interactions.":
    "All instances. Enables or suspends interactions.",
  "Toutes les instances. Retire les listeners et l'état ARIA.":
    "All instances. Removes listeners and ARIA state.",
  "persister l'ordre": "persist order",
  "Sans build": "No build",
  "Pour le HTML statique, le CDN ou les pages sans bundler.":
    "For static HTML, the CDN, or pages without a bundler.",
  "est explicite : rien ne s'initialise tant que tu ne l'appelles pas.":
    "is explicit: nothing initializes until you call it.",
  "Attribut": "Attribute",
  "Valeurs": "Values",
  "Rôle": "Role",
  "Type d'instance à créer.": "Type of instance to create.",
  "Raccourci pour": "Shorthand for",
  "sur un sortable.": "on a sortable.",
  "Options complètes, parsées en JSON.": "Full options, parsed from JSON.",
  "Prêt à copier.": "Ready to copy.",
  "Les cas réels, avec le code minimal et une démo quand c'est utile.":
    "Real-world cases, with minimal code and a demo when useful.",
  "Kanban avec palette clone": "Kanban with a clone palette",
  "Une palette qui clone, des colonnes qui acceptent. La source reste en place, l'élément déposé est une copie.":
    "A palette that clones, columns that accept. The source stays in place, the dropped element is a copy.",
  "Palette": "Palette",
  "Idée": "Idea",
  "À faire": "To do",
  "Spécifier le README": "Specify the README",
  "Ajouter les types": "Add the types",
  "Terminé": "Done",
  "Ne pas voler le scroll": "Do not steal scroll",
  "Un seuil avant de démarrer, et un appui long sur tactile. Le scroll de la page reste naturel.":
    "A threshold before starting, and a long press on touch. Page scrolling stays natural.",
  "Annulation": "Cancellation",
  "Échap, toujours": "Escape, always",
  "Échap": "Esc",
  "Espace": "Space",
  "Entrée": "Enter",
  "Maj": "Shift",
  "Pendant un drag ou un tri,": "During a drag or a sort,",
  "restaure l'état. Le callback reçoit": "restores the state. The callback receives",
  "Classes et CSS optionnel": "Classes and optional CSS",
  "Importe": "Import",
  "pour les états de base, ou style les classes toi-même.":
    "for the base states, or style the classes yourself.",
  "élément libre en cours de drag": "free element being dragged",
  "élément trié (porté)": "sorted element (lifted)",
  "emplacement animé": "animated placeholder",
  "source d'un clone": "source of a clone",
  "zone survolée": "hovered zone",
  "Poignée": "Handle",
  "Drag contrôlé": "Controlled drag",
  "Quand une carte contient des boutons ou du texte sélectionnable, limite le drag à une poignée.":
    "When a card contains buttons or selectable text, limit dragging to a handle.",
  "Intégration propre": "Clean integration",
  "Initialise après le rendu, détruis au démontage. L'API reste vanilla, donc le wrapper tient en quelques lignes.":
    "Initialize after render, destroy on unmount. The API stays vanilla, so the wrapper fits in a few lines.",
  "Utilisable sans souris.": "Usable without a mouse.",
  "Le clavier n'est pas une option ajoutée après coup. Il fait partie du comportement par défaut.":
    "The keyboard is not an option added afterwards. It is part of the default behaviour.",
  "focus sur l'élément": "focus the element",
  "saisir, puis déposer": "grab, then drop",
  "déplacer de 20 px": "move by 20 px",
  "+ flèche : pas de 80 px": "+ arrow: 80 px step",
  "annuler et revenir": "cancel and return",
  "focus sur un élément": "focus an element",
  "déplacer dans la liste": "move within the list",
  "début, fin": "start, end",
  "annuler le tri en cours": "cancel the current sort",
  "Les éléments reçoivent automatiquement": "Elements automatically receive",
  ". La liste reçoit": ". The list receives",
  "si elle n'en a pas.": "if it does not have one.",
  "ARIA et annonces": "ARIA and announcements",
  "Un élément en cours de déplacement porte": "An element being moved carries",
  ". Les messages sont envoyés dans une région": ". Messages are sent to a region",
  "créée automatiquement. Tu peux les adapter sans changer le comportement :":
    "created automatically. You can adapt them without changing the behaviour:",
  "Mouvement réduit": "Reduced motion",
  "Si": "If",
  "est actif, le FLIP est désactivé. Le drag reste direct, sans animation décorative.":
    "is active, FLIP is disabled. Dragging stays direct, without decorative animation.",
  "Ton propre CSS peut suivre le même signal pour les transitions de page et les entrées de sections.":
    "Your own CSS can follow the same signal for page transitions and section entrances.",
  "Bonnes pratiques": "Best practices",
  "Un": "A",
  "sur mobile pour ne pas bloquer le scroll.": "on mobile so scrolling is not blocked.",
  "si la carte contient des contrôles interactifs.":
    "if the card contains interactive controls.",
  "Des libellés explicites : le texte de l'élément est lu par le clavier.":
    "Explicit labels: the element text is read by the keyboard.",
  "au démontage d'un composant.": "when a component unmounts.",
  "Des types, pas du bruit.": "Types, not noise.",
  "Les déclarations sont fournies avec le package. Les options et les payloads sont typés.":
    "Declarations ship with the package. Options and payloads are typed.",
  "inclus dans le package": "included in the package",
  "Les questions qui reviennent.": "The questions that keep coming back.",
  "Est-ce que Dragly fonctionne avec React, Vue ou Svelte ?":
    "Does Dragly work with React, Vue or Svelte?",
  "Oui. Dragly est vanilla et ne dépend d'aucun framework. Initialise après le rendu, par exemple dans":
    "Yes. Dragly is vanilla and does not depend on any framework. Initialize after render, for example in",
  "ou": "or",
  ", et appelle": ", and call",
  "au démontage pour retirer les listeners.": "on unmount to remove the listeners.",
  "Pourquoi mon élément saute au premier drag ?": "Why does my element jump on the first drag?",
  "Dragly écrit": "Dragly writes",
  "sur l'élément. Si ton CSS applique déjà un": "on the element. If your CSS already applies a",
  ", un": ", an",
  "ou une animation de transformation sur la même cible, les deux se remplacent. Utilise un wrapper pour les transformations permanentes.":
    "or a transform animation to the same target, the two overwrite each other. Use a wrapper for permanent transforms.",
  "Comment sauvegarder l'ordre d'une liste ?": "How do I save a list's order?",
  "Donne un identifiant stable à chaque élément (": "Give each element a stable identifier (",
  "), puis utilise": "), then use",
  "après un tri et": "after a sort and",
  "au chargement. La recette complète est dans la section API.":
    "on load. The full recipe is in the API section.",
  "Faut-il importer le CSS ?": "Do I need to import the CSS?",
  "Non. Le comportement fonctionne sans feuille de style.":
    "No. The behaviour works without a stylesheet.",
  "ajoute seulement des états visuels de base : placeholder, ghost, curseur et survol de zone. Tu peux aussi styler les classes toi-même.":
    "only adds basic visual states: placeholder, ghost, cursor and zone hover. You can also style the classes yourself.",
  "Quelle différence avec SortableJS ?": "What is the difference from SortableJS?",
  "Dragly couvre trois intentions dans une API minuscule : déplacer librement, déposer, trier. Il inclut aussi le drag libre, les dropzones et le clavier, sans plugins ni dépendances. SortableJS reste plus riche pour des besoins très avancés ou un écosystème de plugins.":
    "Dragly covers three intentions in a tiny API: free dragging, dropping and sorting. It also includes free drag, dropzones and keyboard support, with no plugins or dependencies. SortableJS remains richer for very advanced needs or a plugin ecosystem.",
  "Est-ce que ça marche avec le Shadow DOM ?": "Does it work with Shadow DOM?",
  "Pas officiellement. Les sélecteurs et la délégation d'événements sont pensés pour le document principal. Pour un composant isolé, initialise Dragly à l'intérieur du shadow root avec les éléments concernés, en vérifiant les cas de drop entre racines.":
    "Not officially. Selectors and event delegation are designed for the main document. For an isolated component, initialize Dragly inside the shadow root with the relevant elements, and check cross-root drop cases.",
  "Comment désactiver temporairement le drag ?": "How do I temporarily disable dragging?",
  "Chaque instance expose": "Every instance exposes",
  ". Tu peux aussi passer": ". You can also pass",
  "à la création, ou appeler": "on creation, or call",
  "pour retirer complètement les listeners.": "to remove listeners completely.",
  "Quelles sont les limites assumées ?": "What are the accepted limits?",
  "Pas de virtualisation, pas de multi-sélection, pas de wrapper framework officiel, pas de support Shadow DOM garanti. Dragly vise les cas courants en vanilla, pas les moteurs de DnD complexes.":
    "No virtualization, no multi-select, no official framework wrapper, no guaranteed Shadow DOM support. Dragly targets common vanilla cases, not complex DnD engines.",
  "C'est parti": "Let's go",
  "Prêt à glisser ?": "Ready to drag?",
  "Une installation, trois fonctions, et ton interface devient manipulable.":
    "One install, three functions, and your interface becomes manipulable.",
  "Ouvrir la démo": "Open the demo",
  "MIT. 0 dépendance runtime. Souris, tactile, clavier.":
    "MIT. 0 runtime dependencies. Mouse, touch, keyboard.",

  /* Labels set by the documentation scripts. */
  "Copié ✓": "Copied ✓",
  "déposé ✓": "dropped ✓",
  "dropify() a reçu la carte": "dropify() received the card",
  "Déposé ✓": "Dropped ✓",
  "Déposé": "Dropped",
  "Élément à déposer": "Item to drop",
};

/* Comments inside the code samples stay code, so they get their own pass. */
const CODE_FR_EN = {
  "// remettre à la position d'origine avec animation":
    "// reset to the original position with animation",
  "// helpers typés": "// typed helpers",
  "'annulé'": "'cancelled'",
  "'déposé sur'": "'dropped on'",
  "'retour à'": "'back to'",
  "`Élément ${index + 1} sur ${total} saisi.`":
    "`Item ${index + 1} of ${total} picked up.`",
  "`Position ${index + 1} sur ${total}.`":
    "`Position ${index + 1} of ${total}.`",
  "`Déposé en position ${index + 1} sur ${total}.`":
    "`Dropped at position ${index + 1} of ${total}.`",
  "'Tri annulé.'": "'Sort cancelled.'",
};

const ATTR_FR_EN = {
  "Dragly, accueil": "Dragly, home",
  "Voir le dépôt GitHub": "View GitHub repository",
  "Passer au thème sombre": "Switch to dark theme",
  "Passer au thème clair": "Switch to light theme",
  "Ouvrir le menu": "Open menu",
  "Fermer le menu": "Close menu",
  "Copier la commande npm i dragly": "Copy the npm i dragly command",
  "Démo interactive de drag and drop": "Interactive drag and drop demo",
  "Liste de démonstration triable": "Demo sortable list",
  "Sommaire de la référence": "Reference contents",
  "Grille triable de démonstration": "Demo sortable grid",
  "Palette de cartes": "Card palette",
  "Colonne à faire": "To do column",
  "Colonne terminé": "Done column",
  "Liens de pied de page": "Footer links",
};

const META = {
  fr: {
    title: "Dragly, documentation",
    description:
      "Documentation complète de Dragly : installer, déplacer, déposer, trier, gérer le clavier, l'accessibilité, le tactile et le cross-list. De A à Z.",
    ogTitle: "Dragly, documentation",
    ogDescription: "Le drag and drop en trois fonctions. Guide complet, recettes et référence API.",
    imageAlt:
      "Dragly : le drag and drop sans la complexité. Trois fonctions, zéro dépendance runtime.",
    image: "https://fulbert-kfs.github.io/dragly/assets/img/og-image.png",
    locale: "fr_FR",
    alternateLocale: "en_US",
  },
  en: {
    title: "Dragly documentation",
    description:
      "Complete Dragly documentation: install, move, drop, sort, handle the keyboard, accessibility, touch and cross-list. From A to Z.",
    ogTitle: "Dragly documentation",
    ogDescription: "Drag and drop in three functions. Complete guide, recipes and API reference.",
    imageAlt:
      "Dragly: drag and drop without the complexity. Three functions, zero runtime dependency.",
    image: "https://fulbert-kfs.github.io/dragly/assets/img/og-image-en.png",
    locale: "en_US",
    alternateLocale: "fr_FR",
  },
};

const TEXT_EN_FR = Object.fromEntries(
  Object.entries(TEXT_FR_EN).map(([fr, en]) => [en, fr])
);
const ATTR_EN_FR = Object.fromEntries(
  Object.entries(ATTR_FR_EN).map(([fr, en]) => [en, fr])
);
const CODE_EN_FR = Object.fromEntries(
  Object.entries(CODE_FR_EN).map(([fr, en]) => [en, fr])
);

const SKIP = "pre, code, script, style, svg, textarea, #theme-toggle, #nav-burger, #lang-toggle, #share-button";
const ATTRS = ["aria-label", "placeholder", "title", "alt"];

const normalize = (text) => text.replace(/\s+/g, " ").trim();

let lang = "fr";

export const getLang = () => lang;

/* Translate a French interface string into the current language. */
export function t(text) {
  if (lang !== "en") return text;
  const key = normalize(text);
  return TEXT_FR_EN[key] ?? ATTR_FR_EN[key] ?? text;
}

function applyTextNodes() {
  const map = lang === "en" ? TEXT_FR_EN : TEXT_EN_FR;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;

  while ((node = walker.nextNode())) {
    if (!node.parentElement || node.parentElement.closest(SKIP)) continue;

    const raw = node.textContent;
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    const core = raw.slice(lead.length, raw.length - trail.length);
    if (!core) continue;

    const next = map[normalize(core)];
    if (next === undefined || next === core) continue;
    node.textContent = lead + next + trail;
  }
}

function applyAttributes() {
  const map = lang === "en" ? ATTR_FR_EN : ATTR_EN_FR;

  for (const el of document.querySelectorAll(ATTRS.map((name) => `[${name}]`).join(","))) {
    if (el.closest("#theme-toggle, #nav-burger, #lang-toggle, #share-button")) continue;

    for (const name of ATTRS) {
      const value = el.getAttribute(name);
      if (!value) continue;

      const next = map[normalize(value)];
      if (next !== undefined && next !== value) el.setAttribute(name, next);
    }
  }
}

function applyCodeComments() {
  const map = lang === "en" ? CODE_FR_EN : CODE_EN_FR;
  if (!Object.keys(map).length) return;

  for (const el of document.querySelectorAll("pre .tok-c, pre .tok-s")) {
    const next = map[normalize(el.textContent)];
    if (next !== undefined) el.textContent = next;
  }
}

function applyMeta() {
  const meta = META[lang];
  document.title = meta.title;

  const set = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  };

  set('meta[name="description"]', meta.description);
  set('meta[property="og:title"]', meta.ogTitle);
  set('meta[property="og:description"]', meta.ogDescription);
  set('meta[property="og:locale"]', meta.locale);
  set('meta[property="og:locale:alternate"]', meta.alternateLocale);
  set('meta[property="og:image"]', meta.image);
  set('meta[property="og:image:alt"]', meta.imageAlt);
  set('meta[name="twitter:title"]', meta.ogTitle);
  set('meta[name="twitter:description"]', meta.ogDescription);
  set('meta[name="twitter:image"]', meta.image);
  set('meta[name="twitter:image:alt"]', meta.imageAlt);
}

function applyButton() {
  const button = byId("lang-toggle");
  if (!button) return;

  button.textContent = lang === "fr" ? "EN" : "FR";
  button.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
}

function applyAll() {
  document.documentElement.lang = lang;
  applyTextNodes();
  applyAttributes();
  applyCodeComments();
  applyMeta();
  applyButton();
}

export function initI18n({ onChange } = {}) {
  lang = readLang();

  byId("lang-toggle")?.addEventListener("click", () => {
    lang = lang === "fr" ? "en" : "fr";
    writeLang(lang);
    applyAll();
    onChange?.(lang);
  });

  applyAll();
}
