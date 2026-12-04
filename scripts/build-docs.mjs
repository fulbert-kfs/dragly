import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const docs = resolve(root, 'docs');

const STYLE_START = '<!-- docs:styles:start -->';
const STYLE_END = '<!-- docs:styles:end -->';

async function bundle(entryPoint, outfile) {
  await build({
    entryPoints: [resolve(docs, entryPoint)],
    bundle: true,
    format: 'esm',
    minify: true,
    legalComments: 'none',
    outfile: resolve(docs, outfile),
    logLevel: 'silent',
  });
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

await bundle('assets/js/main.js', 'assets/js/main.min.js');
await bundle('assets/js/demo.js', 'assets/js/demo.min.js');

await inlineStyles('index.html', await minifyCss('assets/css/styles.css'));
await inlineStyles('demo.html', await minifyCss('assets/css/demo.css'));
