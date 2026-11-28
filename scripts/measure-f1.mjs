// F1 frame-rate check: intro, cancel (headline count-down + burial), cross (before/after wipe + fog). Usage: node scripts/measure-f1.mjs [baseUrl]
// Needs `vite preview` running. Headless Chromium, software rendering: numbers are a floor, not a GPU result.
import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import os from 'node:os';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4179';
const probe = () => {
  window.__t = [];
  const loop = (t) => { window.__t.push(t); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
};
const stats = async (page, label, ms) => {
  const t = await page.evaluate(() => window.__t.slice());
  void ms;
  const d = t.slice(1).map((x, i) => x - t[i]).sort((a, b) => a - b);
  const span = t[t.length - 1] - t[0];
  return { label, frames: t.length, seconds: +(span / 1000).toFixed(2), fps: +(((t.length - 1) / span) * 1000).toFixed(1), p95FrameMs: +(d[Math.floor(d.length * 0.95)] ?? 0).toFixed(1), worstFrameMs: +(d[d.length - 1] ?? 0).toFixed(1) };
};
const window_ = async (page, label, ms, act) => {
  await page.evaluate(() => { window.__t.length = 0; });
  if (act) await act();
  await page.waitForTimeout(ms);
  return stats(page, label, ms);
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
  out.push({ view: tag, ...(await window_(page, 'intro (line, rise, count-up)', 5500)) });
  await page.waitForTimeout(2500);
  out.push({ view: tag, ...(await window_(page, 'cancel (headline count-down, burial)', 2500, async () => {
    await page.getByRole('button', { name: /^Netflix,/ }).click();
    await page.getByRole('button', { name: 'Cancel Netflix' }).click();
  })) });
  out.push({ view: tag, ...(await window_(page, 'reveal on (graveyard)', 3000, () => page.getByRole('button', { name: /Reveal the data/ }).click())) });
  await page.getByRole('button', { name: /Reveal the data/ }).click();
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.getByRole('button', { name: /^Friend loan/ }).click();
  await page.waitForTimeout(1200);
  out.push({ view: tag, ...(await window_(page, 'cross (before/after wipe, fog roll, card)', 3500, () => page.getByRole('button', { name: 'Cross the boundary' }).click())) });
  out.push({ view: tag, ...(await window_(page, 'reveal on (fog)', 3000, () => page.getByRole('button', { name: /Reveal the data/ }).click())) });
  await ctx.close();
}
await browser.close();
const load = os.loadavg();
const res = { cpus: os.cpus().length, cpu: os.cpus()[0]?.model, freeMemGB: +(os.freemem() / 2 ** 30).toFixed(1), results: out };
writeFileSync('docs/verification/g1-fps.json', JSON.stringify(res, null, 2));
console.log(JSON.stringify(res, null, 2), load);
