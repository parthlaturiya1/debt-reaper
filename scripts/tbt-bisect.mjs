import { chromium } from '@playwright/test';
const variants = { reduced: '', baseline: '', all: '*,*::before,*::after{animation:none!important;transition:none!important}', cracks: '.cracks path{animation:none!important}', ghosts: '.ghost,.ghost-body,.mote{animation:none!important}', tombin: '.tomb{animation:none!important}', blur: '.stage::after{display:none}.scenery{display:none}' };
const b = await chromium.launch();
for (const [name, css] of Object.entries(variants)) {
  const res = [];
  for (let i = 0; i < 2; i++) {
    const ctx = await b.newContext({ reducedMotion: process.env.RM === '1' ? 'reduce' : 'no-preference', viewport: { width: 412, height: 823 } });
    const p = await ctx.newPage();
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await p.addInitScript((c) => { window.__lt = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt += Math.max(0, e.duration - 50); }).observe({ type: 'longtask', buffered: true }); document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = c; document.head.appendChild(s); }); }, css);
    await p.goto('http://127.0.0.1:4179/?nointro');
    await p.waitForTimeout(5000);
    res.push(Math.round(await p.evaluate(() => window.__lt)));
    await ctx.close();
  }
  console.log(name, res.join(' '));
}
await b.close();

