import { test, expect } from '@playwright/test';

test('cross-list sort', async ({ page }) => {
  await page.goto('/tests/e2e/sortable-advanced.html');
  const a1 = page.locator('#a1');
  const b = page.locator('#b');
  await a1.dragTo(b);
  await expect(page.locator('#b #a1')).toHaveCount(1);
});

test('grid sort reorder', async ({ page }) => {
  await page.goto('/tests/e2e/sortable-advanced.html');
  const g1 = page.locator('#g1');
  const g6 = page.locator('#g6');
  await g1.dragTo(g6);
  const ids = await page.locator('#grid .item').evaluateAll(els => els.map(e => e.id));
  expect(ids.indexOf('g1')).toBeGreaterThan(ids.indexOf('g2'));
});
