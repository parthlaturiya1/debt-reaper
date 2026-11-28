// F7: one Lighthouse run (mobile defaults) on `vite preview`, plus CPU load before/after. Usage: node scripts/f7-lh.mjs <lighthouse.cmd path>
// Writes docs/verification/f7-lighthouse.json. Needs dist/ (npm run build). Stops its own server.
import { chromium } from '@playwright/test';
import { spawn, spawnSync } from 'node:child_process';
import os from 'node:os';

const LH = process.argv[2];
const load = () => { const s = os.cpus().reduce((a, x) => { for (const k in x.times) a.t += x.times[k]; a.i += x.times.idle; return a; }, { t: 0, i: 0 }); return s; };
const busy = async () => { const a = load(); await new Promise((r) => setTimeout(r, 3000)); const b = load(); return Math.round((1 - (b.i - a.i) / (b.t - a.t)) * 100); };
const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4179', '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 3000));
try {
  console.log('cpu busy before %', await busy());
  const env = { ...process.env, CHROME_PATH: process.env.F7_CHROME ?? chromium.executablePath() };
  const r = spawnSync(LH, ['http://127.0.0.1:4179/?nointro', '--output=json', '--output-path=docs/verification/f7-lighthouse.json', '--chrome-flags=--headless --no-sandbox', '--quiet'], { env, stdio: 'inherit', shell: true });
  console.log('lighthouse exit', r.status);
  console.log('cpu busy after %', await busy());
} finally { srv.kill(); }
