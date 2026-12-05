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
