// F7 probe: adds a stone (Gym Pass, never used) and reports ghost-tag boxes that cover a neighbour's numbers; shots into %TEMP%\f7.
// Usage: node scripts/f7-probe.mjs   (starts its own vite on 5188 and stops it at the end)
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const OUT = join(tmpdir(), 'f7'); mkdirSync(OUT, { recursive: true });
const BASE = 'http://127.0.0.1:5188';
const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5188', '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 4000));
const browser = await chromium.launch();
try {
  for (const [tag, w, h] of [['d1440', 1440, 900], ['d1366', 1366, 768], ['p390', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(`${BASE}/?nointro`); await page.evaluate(() => localStorage.clear()); await page.reload();
    await page.waitForTimeout(3000);
    await page.screenshot({ path: join(OUT, `${tag}-base.png`) });
    if (tag === 'p390') await page.getByRole('button', { name: 'More' }).click().catch(() => {});
    await page.getByRole('button', { name: 'Haunt yourself: add a subscription' }).click();
    const form = page.getByRole('form', { name: 'Add a subscription' });
    await form.getByLabel('Name').fill('Gym Pass'); await form.getByLabel('Amount').fill('20');
    await form.getByLabel('Next renewal').fill('2026-12-03'); await form.getByLabel('Never used').check();
    await form.getByRole('button', { name: 'Add to the graveyard' }).click();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: join(OUT, `${tag}-add.png`) });
    const r = await page.evaluate(() => {
      const b = (e) => e.getBoundingClientRect();
      const tags = [...document.querySelectorAll('.ghost-tag')].map((e) => ({ id: e.closest('.tomb').dataset.id, r: b(e), name: e.querySelector('.gname')?.dataset.n ?? null, fs: getComputedStyle(e.querySelector('.gname') ?? e).fontSize }));
      const metas = [...document.querySelectorAll('.t-meta,.t-name')].map((e) => ({ id: e.closest('.tomb').dataset.id, r: b(e), t: e.textContent }));
      const hits = [];
      for (const t of tags) for (const m of metas) if (m.id !== t.id && t.r.left < m.r.right && m.r.left < t.r.right && t.r.top < m.r.bottom && m.r.top < t.r.bottom) hits.push(`${t.id} tag over ${m.id} "${m.t}"`);
      return { tags: tags.map((t) => `${t.id}:${t.name}:${t.fs}`), hits };
    });
    console.log(tag, JSON.stringify(r));
    if (tag !== 'p390') {
      await page.keyboard.press('r'); await page.waitForTimeout(2200); await page.screenshot({ path: join(OUT, `${tag}-reveal.png`), fullPage: true }); console.log(tag, 'reveal notes', await page.locator('[data-note]').count(), 'tombs', await page.locator('.tomb').count()); await page.keyboard.press('r');
    }
    await page.getByRole('button', { name: 'Debt Fog', exact: true }).click(); await page.waitForTimeout(1800);
    await page.screenshot({ path: join(OUT, `${tag}-fog.png`), fullPage: true });
    console.log(tag, 'fog', JSON.stringify(await page.evaluate(() => ({ scrollY, docH: document.documentElement.scrollHeight, stageTop: document.querySelector('.fog-stage, .stage')?.getBoundingClientRect().top }))));
    await page.close();
  }
} finally { await browser.close(); srv.kill(); }
console.log('shots in', OUT);
