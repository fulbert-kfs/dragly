import { test, expect } from '@playwright/test';

test.describe('docs language', () => {
  test('translates the documentation and remembers the choice', async ({ page }) => {
    await page.goto('/docs/index.html');

    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('h1')).toContainText('Le drag and drop');
    await expect(page.locator('.nav-links a').first()).toHaveText('Démarrage');

    await page.getByRole('button', { name: 'Switch to English' }).click();

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1')).toContainText('Drag and drop');
    await expect(page.locator('.nav-links a').first()).toHaveText('Getting started');
    await expect(page).toHaveTitle('Dragly documentation');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('button', { name: 'Passer en français' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('h1')).toContainText('Le drag and drop');
  });

  test('keeps the language switch and demo link on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/docs/index.html');

    await expect(page.locator('#lang-toggle')).toBeVisible();
    await page.locator('#nav-burger').click();
    await expect(page.locator('.nav-demo-mobile')).toBeVisible();
    await expect(page.locator('#lang-toggle')).toBeVisible();
  });
});
