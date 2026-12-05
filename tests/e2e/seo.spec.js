import { test, expect } from '@playwright/test';

const DOCS_URL = 'https://fulbert-kfs.github.io/dragly/';
const DEMO_URL = 'https://fulbert-kfs.github.io/dragly/demo.html';
const IMAGE_URL = 'https://fulbert-kfs.github.io/dragly/assets/img/og-image.png';
const IMAGE_EN_URL = 'https://fulbert-kfs.github.io/dragly/assets/img/og-image-en.png';

test.describe('SEO metadata', () => {
  test('documents canonical, social, icon and structured metadata', async ({ page }) => {
    const response = await page.goto('/docs/index.html');
    expect(response.status()).toBe(200);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', DOCS_URL);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', DOCS_URL);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', IMAGE_URL);
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', IMAGE_URL);
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', './site.webmanifest');
    await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute('href', './assets/icons/favicon.svg');

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(jsonLd);
    expect(data['@graph'].some((node) => node['@type'] === 'SoftwareApplication')).toBe(true);
    expect(data['@graph'].some((node) => node['@type'] === 'WebPage')).toBe(true);
  });

  test('updates social metadata with the docs language', async ({ page }) => {
    await page.goto('/docs/index.html');
    await page.getByRole('button', { name: 'Switch to English' }).click();

    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Dragly documentation');
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', 'Dragly documentation');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', IMAGE_EN_URL);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', IMAGE_EN_URL);
  });

  test('keeps the 404 fallback out of search results', async ({ page }) => {
    await page.goto('/docs/404.html');

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('h1')).toHaveText("Cette page n'existe pas.");
    await expect(page.getByRole('link', { name: 'Retour à la documentation' })).toHaveAttribute('href', './');
  });

  test('exposes demo metadata and follows its language', async ({ page }) => {
    await page.goto('/docs/demo.html');

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', DEMO_URL);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', DEMO_URL);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'fr_FR');

    await page.getByRole('button', { name: 'Switch to English' }).click();

    await expect(page).toHaveTitle('Interactive demo · Dragly documentation');
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Interactive demo · Dragly');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', IMAGE_EN_URL);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', IMAGE_EN_URL);
  });
});
