/* Render the French and English social preview images from one template.
   Run with `npm run build:og` after editing scripts/og-image.html. */
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = pathToFileURL(resolve(root, 'scripts/og-image.html')).href;
const output = resolve(root, 'docs/assets/img');

const images = [
  ['fr', 'og-image.png'],
  ['en', 'og-image-en.png'],
];

await mkdir(output, { recursive: true });
const browser = await chromium.launch();

try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });

  for (const [lang, file] of images) {
    await page.goto(`${source}?lang=${lang}`);
    await page.screenshot({ path: resolve(output, file) });
    console.log(`wrote docs/assets/img/${file}`);
  }
} finally {
  await browser.close();
}
