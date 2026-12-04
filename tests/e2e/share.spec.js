import { test, expect } from '@playwright/test';

const CANONICAL = 'https://fulbert-kfs.github.io/dragly/';

test.describe('share button', () => {
  test.beforeEach(async ({ context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    // Force the copy-link fallback so the test is deterministic on desktop.
    await context.addInitScript(() => {
      Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
    });
  });

  test('copies the canonical link and follows the language', async ({ page }) => {
    await page.goto('/docs/index.html');

    const button = page.locator('#share-button');
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute('aria-label', 'Partager cette page');

    await button.click();
    await expect(page.locator('#share-status')).toHaveText('Lien copié');
    await expect(button).toHaveAttribute('aria-label', 'Lien copié');
    await expect(button).toHaveClass(/is-copied/);

    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toBe(CANONICAL);

    await expect(button).not.toHaveClass(/is-copied/, { timeout: 4000 });
    await page.getByRole('button', { name: 'Switch to English' }).click();
    await expect(button).toHaveAttribute('aria-label', 'Share this page');
    await expect(page.locator('#share-status')).toHaveText('');
  });
});
