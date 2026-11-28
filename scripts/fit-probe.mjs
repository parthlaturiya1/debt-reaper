// F6 probe: is the whole graveyard (every stone and the ground band) above the fixed footer at a laptop size?
// Usage: node scripts/fit-probe.mjs [baseUrl]   (needs a dev or preview server)
import { chromium } from '@playwright/test';
const BASE = process.argv[2] ?? 'http://127.0.0.1:5188';
const browser = await chromium.launch();
for (const [w, h] of [[1440, 900], [1366, 768], [1280, 720]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.goto(`${BASE}/?nointro`); await page.evaluate(() => localStorage.clear()); await page.reload();
  await page.waitForTimeout(3500);
  const r = await page.evaluate(() => {
    const b = (el) => el.getBoundingClientRect();
    const foot = b(document.querySelector('footer.disclaimer'));
    const stones = [...document.querySelectorAll('.tomb')].map((e) => b(e));
    const st = b(document.querySelector('.stage'));
    return { footTop: foot.top, stageTop: st.top, stageBottom: st.bottom, lowestStone: Math.max(...stones.map((s) => s.bottom)), highestStone: Math.min(...stones.map((s) => s.top)), scrollY: scrollY, docH: document.documentElement.scrollHeight, stageH: st.height };
  });
  console.log(w, h, JSON.stringify(r));
  await page.close();
}
await browser.close();
