// Quick look: node scripts/snap.mjs <baseUrl> <w> <h> <scenario> -> %TEMP%/snap-*.png. One browser, closed at the end. Dev helper for F2.
import { chromium } from '@playwright/test';
const [base, w, h, scn] = [process.argv[2], +process.argv[3], +process.argv[4], process.argv[5] ?? 'gy'];
const out = process.env.TEMP + '/snap-';
const b = await chromium.launch();
const page = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
await page.goto(base + '/?nointro');
await page.evaluate(() => localStorage.clear());
await page.reload();
await page.waitForTimeout(2500);
if (scn === 'gy') await page.screenshot({ path: out + 'gy.png' });
if (scn === 'reveal') { await page.keyboard.press('r'); await page.waitForTimeout(1500); await page.screenshot({ path: out + 'reveal.png' }); }
if (scn === 'fog' || scn === 'cross') {
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: /^Friend loan/ }).click();
  await page.waitForTimeout(500);
  await page.screenshot({ path: out + 'fog-before.png' });
  if (scn === 'cross') {
    await page.getByRole('button', { name: 'Cross the boundary' }).click();
    await page.waitForTimeout(450);
    await page.screenshot({ path: out + 'fog-mid.png' });
    await page.waitForTimeout(3500);
    await page.screenshot({ path: out + 'fog-after.png' });
  }
}
await b.close();
