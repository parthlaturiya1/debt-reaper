// F5 screenshots: saved PNG (also copied to public/og-image.png), tour end card, Debt Fog with folded source, phone card. Usage: node scripts/shots-f5.mjs [baseUrl]
import { chromium } from '@playwright/test';
import { copyFileSync } from 'node:fs';
const BASE = process.argv[2] ?? 'http://127.0.0.1:4179';
const OUT = 'docs/screenshots';
const browser = await chromium.launch();
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/?nointro`); await page.evaluate(() => localStorage.clear()); await page.reload();
  await page.waitForTimeout(3000);
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'More' }).click().then(() => page.getByRole('button', { name: 'Save graveyard as PNG' }).click())]);
  copyFileSync(await dl.path(), `${OUT}/exported-graveyard-sample.png`);
  copyFileSync(await dl.path(), 'public/og-image.png'); // the share image is the clean saved poster (1200x675), not a cropped screenshot
  await page.screenshot({ path: `${OUT}/desktop-graveyard.png` });
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/desktop-debt-fog.png` });
  await page.goto(`${BASE}/?tour=1`);
  await page.getByTestId('tour-end').waitFor({ timeout: 40000 }); await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/desktop-tour-end.png` });
  await ctx.close();
}
await browser.close();
console.log('done');
