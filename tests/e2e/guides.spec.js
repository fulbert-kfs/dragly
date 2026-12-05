import { test, expect } from '@playwright/test';

const GUIDES = [
  ['index.html', 'Guides Dragly'],
  ['drag-and-drop-vanilla-js.html', 'Drag and drop en JavaScript vanilla'],
  ['accessible-drag-and-drop.html', 'Rendre le drag and drop accessible au clavier'],
  ['alternative-sortablejs.html', 'Alternative à SortableJS'],
  ['kanban-javascript.html', 'Créer un kanban en JavaScript'],
];

const BASE = 'https://fulbert-kfs.github.io/dragly/guides/';

test.describe('guide pages', () => {
  for (const [file, title] of GUIDES) {
    test(`${file} renders without a network or console error`, async ({ page }) => {
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('requestfailed', (request) => errors.push(`${request.url()} failed`));

      const response = await page.goto(`/docs/guides/${file}`);
      expect(response.status()).toBe(200);

      await expect(page).toHaveTitle(new RegExp(title));
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        file === 'index.html' ? BASE : `${BASE}${file}`,
      );

      const styles = await page.locator('style[data-inlined="docs"]').count();
      expect(styles).toBe(1);
      expect(await page.locator('link[rel="stylesheet"]').count()).toBe(0);

      expect(errors).toEqual([]);
    });
  }

  test('the hub links to every guide and back to the docs', async ({ page }) => {
    await page.goto('/docs/guides/index.html');

    const links = page.locator('.guide-card');
    await expect(links).toHaveCount(4);

    const hrefs = await links.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')));
    for (const [file] of GUIDES.slice(1)) {
      expect(hrefs).toContain(`./${file}`);
    }
  });

  for (const [file] of GUIDES) {
    test(`${file} switches between French and English`, async ({ page }) => {
      await page.goto(`/docs/guides/${file}`);

      const originalTitle = await page.title();
      const originalHeading = await page.locator('h1').innerText();
      const github = page.locator('.nav-actions a[aria-label]');

      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
      await expect(page.locator('#lang-toggle')).toHaveText('EN');
      await expect(github).toHaveAttribute('aria-label', 'Voir le dépôt GitHub');

      await page.locator('#lang-toggle').click();

      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('#lang-toggle')).toHaveText('FR');
      await expect(github).toHaveAttribute('aria-label', 'View GitHub repository');
      expect(await page.title()).not.toBe(originalTitle);
      expect(await page.locator('h1').innerText()).not.toBe(originalHeading);

      await page.locator('#lang-toggle').click();

      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
      await expect(page.locator('#lang-toggle')).toHaveText('EN');
      await expect(github).toHaveAttribute('aria-label', 'Voir le dépôt GitHub');
      await expect(page).toHaveTitle(originalTitle);
      await expect(page.locator('h1')).toHaveText(originalHeading);
    });
  }

  test('colours guide code and translates its comments and labels', async ({ page }) => {
    await page.goto('/docs/guides/kanban-javascript.html');

    const code = page.locator('.guide pre > code').first();
    const tag = code.locator('.tok-tag').first();

    await expect(tag).toBeVisible();
    await expect(tag).toHaveCSS('color', 'rgb(125, 211, 252)');
    await expect(code).toContainText('À faire');
    await expect(code).toContainText('Maquetter la page');

    await page.locator('#lang-toggle').click();

    await expect(code).toContainText('To do');
    await expect(code).toContainText('Mock up the page');
    await expect(code.locator('.tok-tag').first()).toBeVisible();

    await page.locator('#lang-toggle').click();

    await expect(code).toContainText('À faire');
    await expect(code).toContainText('Maquetter la page');
  });

  test('remembers the chosen language across guides', async ({ page }) => {
    await page.goto('/docs/guides/kanban-javascript.html');
    await page.locator('#lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.goto('/docs/guides/index.html');

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#lang-toggle')).toHaveText('FR');
    await expect(page).toHaveTitle(/Dragly guides/);
    await expect(page.locator('.guide-card h2').first()).toHaveText('Vanilla JavaScript drag and drop');
  });

  test('uses the English social image when the guide is in English', async ({ page }) => {
    await page.goto('/docs/guides/kanban-javascript.html');

    const image = page.locator('meta[property="og:image"]');
    await expect(image).toHaveAttribute('content', /\/og-image\.png$/);

    await page.locator('#lang-toggle').click();

    await expect(image).toHaveAttribute('content', /\/og-image-en\.png$/);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', /\/og-image-en\.png$/);

    await page.locator('#lang-toggle').click();

    await expect(image).toHaveAttribute('content', /\/og-image\.png$/);
  });

  test('publishes llms.txt and a sitemap with the guides', async ({ request }) => {
    const llms = await request.get('/docs/llms.txt');
    expect(llms.status()).toBe(200);
    expect(await llms.text()).toContain('dragify');

    const sitemap = await request.get('/docs/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const xml = await sitemap.text();
    for (const [file] of GUIDES) {
      const url = file === 'index.html' ? BASE : `${BASE}${file}`;
      expect(xml).toContain(url);
    }
  });
});
