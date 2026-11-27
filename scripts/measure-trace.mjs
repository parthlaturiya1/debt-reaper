// Chrome performance trace of a window on the desktop graveyard; prints time per event name (ms). Usage: node scripts/measure-trace.mjs [baseUrl] [idle|intro|fog]
// Needs `vite preview` running.
import { chromium } from '@playwright/test';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4179';
const mode = process.argv[3] ?? 'idle';
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await page.goto(`${BASE}/${mode === 'intro' ? '' : '?nointro'}`);
await page.evaluate(() => localStorage.clear());
await page.reload();
if (mode === 'fog') { await page.getByRole('button', { name: 'Debt Fog', exact: true }).click(); }
await page.waitForTimeout(mode === 'intro' ? 2400 : 3500);
await browser.startTracing(page, { categories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'cc', 'gpu', 'viz'] });
await page.waitForTimeout(4000);
const buf = await browser.stopTracing();
await browser.close();
const ev = JSON.parse(buf.toString()).traceEvents.filter((e) => e.ph === 'X' && e.dur);
const sum = new Map();
for (const e of ev) { const s = sum.get(e.name) ?? { ms: 0, n: 0 }; s.ms += e.dur / 1000; s.n++; sum.set(e.name, s); }
const top = [...sum].sort((a, b) => b[1].ms - a[1].ms).slice(0, 22).map(([k, v]) => `${k.padEnd(34)} ${v.ms.toFixed(0).padStart(6)} ms  x${v.n}`);
console.log(`mode ${mode}, 4 s window\n` + top.join('\n'));
const long = ev.filter((e) => ['RunTask', 'Layout', 'UpdateLayoutTree', 'Paint', 'RasterTask', 'Commit'].includes(e.name) && e.dur > 8000).map((e) => `${e.name} ${(e.dur / 1000).toFixed(1)}ms`).slice(0, 12);
console.log('long (>8 ms):', long.join(', ') || 'none');
