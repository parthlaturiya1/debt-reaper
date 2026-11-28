import { expect, test } from '@playwright/test';

// F8: the open More menu never covers the Lantern button; an outside click closes it.
for (const [w, h] of [[1440, 900], [1366, 768], [390, 844]] as const) {
  test('F8 More menu does not cover the Lantern button (' + w + ')', async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/?nointro');
    const more = page.getByRole('button', { name: 'More' });
    await more.click();
    const menu = await page.locator('#demo-tools').boundingBox();
    const lantern = await page.getByRole('button', { name: 'What should I deal with first?' }).boundingBox();
    expect(menu && lantern).toBeTruthy();
    const overlap = !(menu!.x + menu!.width <= lantern!.x || lantern!.x + lantern!.width <= menu!.x || menu!.y + menu!.height <= lantern!.y || lantern!.y + lantern!.height <= menu!.y);
    expect(overlap).toBe(false);
    await page.mouse.click(w / 2, h - 5);
    await expect(more).toHaveAttribute('aria-expanded', 'false');
  });
}

