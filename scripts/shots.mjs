// Take the R4b screenshots from a running preview/dev server. Usage: node scripts/shots.mjs [baseUrl]
// Writes docs/screenshots/{desktop,phone}-*.png. One browser, closed at the end.
import { chromium } from '@playwright/test';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4179';
const OUT = 'docs/screenshots';
const sizes = [['desktop', 1440, 900], ['phone', 390, 844]];

const browser = await chromium.launch();
for (const [tag, width, height] of sizes) {
  const ctx = await browser.newContext({ viewport: { width, height }, permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  const shot = (name) => page.screenshot({ path: `${OUT}/${tag}-${name}.png` });
  await page.goto(`${BASE}/`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(1500); // the intro line is fully visible
  await shot('intro-line');
  await page.waitForTimeout(7000);
  await shot('graveyard');
  await page.getByRole('button', { name: 'What should I deal with first?' }).click();
  await page.waitForTimeout(900);
  await shot('lantern');
  await page.getByRole('button', { name: /^Netflix,/ }).click();
  await page.getByRole('button', { name: 'Cancel Netflix' }).click();
  await page.getByRole('button', { name: 'Put the lantern down' }).click();
  await page.waitForTimeout(2200);
  await shot('cancelled');
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: /^Friend loan/ }).click();
  await page.waitForTimeout(600);
  await shot('debt-fog-before'); await shot('debt-fog');
  if (tag === 'phone') await page.getByRole('button', { name: 'More' }).click(); // phone: tools sit behind More
  await page.getByRole('button', { name: /Reveal the data/ }).click();
  if (tag === 'phone') await page.getByRole('button', { name: 'Less' }).click();
  await page.waitForTimeout(1500);
  await shot('reveal-fog');
  await page.getByRole('button', { name: 'Graveyard', exact: true }).click();
  await page.waitForTimeout(1500);
  await shot('reveal-graveyard');
  await page.keyboard.press('r'); // Reveal off (the button sits behind More on a phone)
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: /^Friend loan/ }).click();
  await page.getByRole('button', { name: 'Cross the boundary' }).click();
  await page.waitForTimeout(500);
  await shot('debt-fog-crossing');
  await page.waitForTimeout(2600);
  await shot('debt-fog-after');
  await shot('response-card');
  await page.getByRole('button', { name: 'Table view' }).click();
  await page.waitForTimeout(500);
  await shot('table');
  await ctx.close();
}
await browser.close();
console.log('done');


