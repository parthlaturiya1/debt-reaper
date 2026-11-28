// Measure real frame rate in Chromium with a requestAnimationFrame counter. Usage: node scripts/measure.mjs [baseUrl]
// Needs `vite preview` running. Prints JSON. Headless Chromium uses software rendering, so numbers are a floor, not a GPU result.
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4179';

const probe = () => {
  window.__t = [];
  const loop = (t) => { window.__t.push(t); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
};
const stats = async (page, label, ms) => {
  await page.evaluate(() => { window.__t.length = 0; });
  await page.waitForTimeout(ms);
  const t = await page.evaluate(() => window.__t.slice());
  const d = t.slice(1).map((x, i) => x - t[i]).sort((a, b) => a - b);
  const span = t[t.length - 1] - t[0];
  const fps = ((t.length - 1) / span) * 1000;
  const p95 = d[Math.floor(d.length * 0.95)] ?? 0;
  const worst = d[d.length - 1] ?? 0;
  return { label, frames: t.length, seconds: +(span / 1000).toFixed(2), fps: +fps.toFixed(1), p95FrameMs: +p95.toFixed(1), worstFrameMs: +worst.toFixed(1) };
};

const browser = await chromium.launch();
const out = [];
for (const [tag, w, h] of [['desktop 1440x900', 1440, 900], ['phone 390x844', 390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.addInitScript(probe);
  await page.goto(`${BASE}/`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  out.push({ view: tag, ...(await stats(page, 'intro (line, rise, count-up)', 5500)) });
  await page.waitForTimeout(3000);
  out.push({ view: tag, ...(await stats(page, 'ghost drift (graveyard idle)', 4000)) });
  await page.getByRole('button', { name: 'What should I deal with first?' }).click();
  out.push({ view: tag, ...(await stats(page, 'lantern on (glow pulse, light)', 3000)) });
  await page.getByRole('button', { name: 'Put the lantern down' }).click();
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.getByRole('button', { name: /^Friend loan/ }).click();
  await page.waitForTimeout(1200);
  await page.evaluate(() => { window.__t.length = 0; });
  await page.getByRole('button', { name: 'Cross the boundary' }).click();
  out.push({ view: tag, ...(await stats(page, 'cross the boundary (fog roll, sweep, card)', 3500)) });
  out.push({ view: tag, ...(await stats(page, 'debt fog idle (fog flow)', 4000)) });
  await ctx.close();
}
await browser.close();
writeFileSync('docs/verification/r4b-fps.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
