// A/B: desktop intro fps with extra CSS injected, to find which layers cost the frames. Usage: node scripts/measure-ab.mjs [baseUrl]
import { chromium } from '@playwright/test';

const BASE = process.argv[2] ?? 'http://127.0.0.1:4179';
const variants = {
  base: '',
  'no vignette': '.stage::after, .fog-stage::after { display: none !important; }',
  'no scenery': '.scenery { display: none !important; }',
  'no ghosts+motes': '.ghost, .mote { display: none !important; }',
  'no lamp/glow': '.lamp-glow { display: none !important; }',
  'overlay solid bg': '.intro { background: #0B0D12 !important; }',
  'overlay slide up': '@keyframes up { to { transform: translateY(-100%); } } .intro.out { animation: up 900ms ease-in forwards !important; opacity: 1 !important; } .intro { background: #0B0D12 !important; }',
  'no intro overlay fade': '.intro.out { animation: none !important; display: none !important; }',
  'no drop-shadow/filters': '* { filter: none !important; }',
  'no parallax translate': '.tomb, .scenery svg { translate: none !important; transition: none !important; }',
};
const browser = await chromium.launch();
const only = process.env.ONLY?.split(',');
for (const [name, css] of Object.entries(variants)) {
  if (only && !only.includes(name)) continue;
  const res = [];
  for (let run = 0; run < 2; run++) {
    const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
    await page.addInitScript(() => { window.__t = []; const l = (t) => { window.__t.push(t); requestAnimationFrame(l); }; requestAnimationFrame(l); });
    await page.goto(`${BASE}/${process.env.IDLE ? "?nointro" : ""}`);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    if (css) await page.addStyleTag({ content: css });
    await page.waitForTimeout(process.env.IDLE ? 3000 : 0);
    await page.evaluate(() => { window.__t.length = 0; });
    await page.waitForTimeout(process.env.IDLE ? 1500 : 5500);
    const t = await page.evaluate(() => window.__t.slice());
    res.push(+(((t.length - 1) / (t[t.length - 1] - t[0])) * 1000).toFixed(1));
    await page.context().close();
  }
  console.log(name.padEnd(26), res.join('  '));
}
await browser.close();
