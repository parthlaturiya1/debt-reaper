// F4 screenshots: phone tour end card, quick-add, saved picture, Debt Fog with 7 debts; and the 1200x630 share image. Usage: node scripts/shots-f4.mjs [baseUrl]
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';
const BASE = process.argv[2] ?? 'http://127.0.0.1:4179';
const OUT = 'docs/screenshots';
const browser = await chromium.launch();
{ // share image: the graveyard poster at 1200x630
  const ctx = await browser.newContext({ viewport: { width: 1500, height: 788 }, deviceScaleFactor: 0.8 });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/?nointro`); await page.evaluate(() => localStorage.clear()); await page.reload();
  await page.waitForTimeout(4500);
  await page.screenshot({ path: 'public/og-image.png' });
  await ctx.close();
}
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
await page.goto(`${BASE}/?nointro`); await page.evaluate(() => localStorage.clear()); await page.reload();
await page.waitForTimeout(2500);
await page.getByRole('button', { name: 'Haunt yourself: add a subscription' }).click();
const f = page.getByRole('form', { name: 'Add a subscription' });
await f.getByLabel('Name').fill('Old VPN'); await f.getByLabel('Amount').fill('10'); await f.getByLabel('Next renewal').fill('2026-12-10'); await f.getByLabel('Never used').check();
await page.screenshot({ path: `${OUT}/phone-quick-add.png` });
await f.getByRole('button', { name: 'Add to the graveyard' }).click();
await page.waitForTimeout(2500);
await page.screenshot({ path: `${OUT}/phone-quick-add-result.png` });
await page.getByRole('button', { name: 'More' }).click();
await page.getByRole('button', { name: 'Clear my data (back to demo)' }).click();
await page.getByRole('button', { name: 'Take the 30-second tour' }).click();
await page.waitForTimeout(9000); await page.screenshot({ path: `${OUT}/phone-tour-cancel.png` });
await page.getByTestId('tour-end').waitFor({ timeout: 40000 }); await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/phone-tour-end.png` });
await ctx.close();
await browser.close();
console.log('done');
