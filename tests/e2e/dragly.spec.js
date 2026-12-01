import { test, expect } from '@playwright/test';

async function drag(page, from, to, steps = 25) {
  await from.scrollIntoViewIfNeeded();
  await to.scrollIntoViewIfNeeded();
  const a = await from.boundingBox();
  const b = await to.boundingBox();
  if (!a || !b) throw new Error('missing box');
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps });
  await page.mouse.up();
}

test.describe('dragly demo', () => {
  test('drags freely', async ({ page }) => {
    await page.goto('/demo/index.html');
    const box = page.locator('#free');
    await box.scrollIntoViewIfNeeded();
    const before = await box.boundingBox();
    const area = page.locator('#free-area');
    const a = await area.boundingBox();
    await page.mouse.move(before.x + before.width / 2, before.y + before.height / 2);
    await page.mouse.down();
    await page.mouse.move(a.x + a.width * 0.7, a.y + a.height * 0.55, { steps: 25 });
    await page.mouse.up();
    const after = await box.boundingBox();
    expect(Math.round(after.x) !== Math.round(before.x) || Math.round(after.y) !== Math.round(before.y)).toBeTruthy();
  });

  test('drops into zone and captures', async ({ page }) => {
    await page.goto('/demo/index.html');
    const item = page.locator('#trash-item');
    const zone = page.locator('#bin');
    await drag(page, item, zone, 30);
    await expect(item).toHaveText('Déposé ✓');
    await expect(zone.locator('#trash-item')).toHaveCount(1);
  });

  test('sorts list with pointer', async ({ page }) => {
    await page.goto('/demo/index.html');
    const items = page.locator('#list li');
    const first = items.nth(0);
    const last = items.nth(3);
    await first.scrollIntoViewIfNeeded();
    const b1 = await first.boundingBox();
    const b2 = await last.boundingBox();
    await page.mouse.move(b1.x + b1.width / 2, b1.y + b1.height / 2);
    await page.mouse.down();
    await page.mouse.move(b2.x + b2.width / 2, b2.y + b2.height + 14, { steps: 30 });
    await page.mouse.up();
    await expect(items.nth(3)).toContainText('Concevoir');
  });
});
