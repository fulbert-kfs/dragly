import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const docs = resolve(root, 'docs');

const STYLE_START = '<!-- docs:styles:start -->';
const STYLE_END = '<!-- docs:styles:end -->';
const SCRIPT_START = '<!-- docs:scripts:start -->';
const SCRIPT_END = '<!-- docs:scripts:end -->';

/* Bundle an entry point and return the minified ES module as text. The
   result is inlined into the HTML so the page has no extra critical hop. */
async function bundle(entryPoint) {
  const result = await build({
    entryPoints: [resolve(docs, entryPoint)],
    bundle: true,
    format: 'esm',
    minify: true,
    legalComments: 'none',
    write: false,
    logLevel: 'silent',
  });

  return result.outputFiles[0].text.trim();
}

async function minifyCss(file) {
  const result = await build({
    entryPoints: [resolve(docs, file)],
    bundle: true,
    minify: true,
    write: false,
    loader: { '.css': 'css' },
    logLevel: 'silent',
  });

  return result.outputFiles[0].text.trim();
}

async function inlineStyles(htmlFile, css) {
  const path = resolve(docs, htmlFile);
  const html = await readFile(path, 'utf8');
  const start = html.indexOf(STYLE_START);
  const end = html.indexOf(STYLE_END);

  if (start === -1 || end === -1 || end < start) {
    throw new Error(`Missing styles markers in docs/${htmlFile}`);
  }

  const before = html.slice(0, start + STYLE_START.length);
  const after = html.slice(end);
  const next = `${before}\n  <style data-inlined="docs">${css}</style>\n  ${after}`;

  await writeFile(path, next);
}

async function inlineScripts(htmlFile, script) {
  const path = resolve(docs, htmlFile);
  const html = await readFile(path, 'utf8');
  const start = html.indexOf(SCRIPT_START);
  const end = html.indexOf(SCRIPT_END);

  if (start === -1 || end === -1 || end < start) {
    throw new Error(`Missing script markers in docs/${htmlFile}`);
  }

  // A literal closing tag inside an inline script would end the element early.
  if (script.includes('</script')) {
    throw new Error(`docs/${htmlFile} bundle contains a closing script tag`);
  }

  const before = html.slice(0, start + SCRIPT_START.length);
  const after = html.slice(end);
  const next = `${before}\n  <script type="module" data-inlined="docs">${script}</script>\n  ${after}`;

  await writeFile(path, next);
}

const guidePages = [
  'guides/index.html',
  'guides/drag-and-drop-vanilla-js.html',
  'guides/accessible-drag-and-drop.html',
  'guides/alternative-sortablejs.html',
  'guides/kanban-javascript.html',
];

const mainScript = await bundle('assets/js/main.js');
const demoScript = await bundle('assets/js/demo.js');
const guideScript = await bundle('assets/js/i18n-guides.js');
const guideCss = await minifyCss('assets/css/guides.css');

await inlineStyles('index.html', await minifyCss('assets/css/styles.css'));
await inlineStyles('demo.html', await minifyCss('assets/css/demo.css'));
await inlineScripts('index.html', mainScript);
await inlineScripts('demo.html', demoScript);

for (const guide of guidePages) {
  await inlineStyles(guide, guideCss);
  await inlineScripts(guide, guideScript);
}
