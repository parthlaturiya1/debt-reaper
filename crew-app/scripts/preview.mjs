// Draws dashboard/view.html over a real report in Chromium (stubbing the Kiro Crew frame) and saves PNGs.
// Run from the repo root: node crew-app/scripts/preview.mjs   (needs the report JSON from reaper-watch --format json)
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';

const json = execFileSync(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['tsx', 'crew-app/scripts/reaper-watch.ts', '--csv', 'demo-data.csv', '--today', '2026-12-01', '--format', 'json'], { shell: process.platform === 'win32', encoding: 'utf8' });
const view = readFileSync('crew-app/dashboard/view.html', 'utf8');
const page = `<!doctype html><body style="margin:0;background:#0d0a14"><script>window.kirocrew={written_at:{reaper_report:'2026-12-01'},subscribe:function(n,cb){cb(${json},n,{missing:false})}}</script>${view}</body>`;
mkdirSync('crew-app/docs', { recursive: true });
const b = await chromium.launch();
for (const [w, h] of [[1280, 800], [320, 700]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.setContent(page);
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  await p.screenshot({ path: `crew-app/docs/page-${w}.png`, fullPage: true });
  console.log(w, 'script errors:', errs.length, 'horizontal overflow:', overflow);
}
await b.close();
