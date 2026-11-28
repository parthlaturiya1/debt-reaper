// F4 frame-rate check: the whole Judge tour (about 27 s) per size, plus the quick-add rise. Usage: node scripts/measure-f4.mjs [baseUrl]
// Needs `vite preview` running. Headless Chromium, software rendering: numbers are a floor, not a GPU result.
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import os from 'node:os';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4179';
const probe = () => { window.__t = []; const loop = (t) => { window.__t.push(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); };
const stats = async (page, label) => {
  const t = await page.evaluate(() => window.__t.slice());
  const d = t.slice(1).map((x, i) => x - t[i]).sort((a, b) => a - b);
  const span = t[t.length - 1] - t[0];
  return { label, frames: t.length, seconds: +(span / 1000).toFixed(2), fps: +(((t.length - 1) / span) * 1000).toFixed(1), p95FrameMs: +(d[Math.floor(d.length * 0.95)] ?? 0).toFixed(1), worstFrameMs: +(d[d.length - 1] ?? 0).toFixed(1) };
};
const cpuBusy = () => { const c = os.cpus().reduce((a, x) => { for (const k in x.times) a.t += x.times[k]; a.i += x.times.idle; return a; }, { t: 0, i: 0 }); return c; };
const before = cpuBusy();
const browser = await chromium.launch();
const out = [];
for (const [tag, w, h] of [['desktop 1440x900', 1440, 900], ['phone 390x844', 390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  await page.addInitScript(probe);
  await page.goto(`${BASE}/?nointro`);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2500);
  await page.evaluate(() => { window.__t.length = 0; });
  await page.getByRole('button', { name: 'Haunt yourself: add a subscription' }).click();
  const f = page.getByRole('form', { name: 'Add a subscription' });
  await f.getByLabel('Name').fill('Old VPN'); await f.getByLabel('Amount').fill('10'); await f.getByLabel('Next renewal').fill('2026-12-10'); await f.getByLabel('Never used').check();
  await f.getByRole('button', { name: 'Add to the graveyard' }).click();
  await page.waitForTimeout(2500);
  out.push({ view: tag, ...(await stats(page, 'quick-add (stone rises, headline counts)')) });
  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('button', { name: 'Clear my data (back to demo)' }).click();
  await page.waitForTimeout(800);
  await page.evaluate(() => { window.__t.length = 0; });
  await page.getByRole('button', { name: 'Take the 30-second tour' }).click();
  await page.getByTestId('tour-end').waitFor({ timeout: 40000 });
  out.push({ view: tag, ...(await stats(page, 'whole tour (to the end card)')) });
  await ctx.close();
}
await browser.close();
const after = cpuBusy();
const res = { cpus: os.cpus().length, cpu: os.cpus()[0]?.model, freeMemGB: +(os.freemem() / 2 ** 30).toFixed(1), machineCpuBusyDuringRunPct: +(100 * (1 - (after.i - before.i) / (after.t - before.t))).toFixed(0), results: out };
writeFileSync('docs/verification/f4-fps.json', JSON.stringify(res, null, 2));
console.log(JSON.stringify(res, null, 2));

