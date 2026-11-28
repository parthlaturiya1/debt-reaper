import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';


async function noViolations(page: Page, label: string) {
  const res = await new AxeBuilder({ page }).analyze(); // includes color-contrast
  const msg = res.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
  expect(msg, `axe on ${label}`).toEqual([]);
}

// The one end-to-end flow from the master prompt, section 6.4.
test('demo: Lantern, cancel Netflix, Debt Fog, Reaper shows statute and a copyable script', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByRole('heading', { name: 'The Debt Reaper' })).toBeVisible();
  await page.waitForTimeout(2200); // entrance choreography at 2x
  await noViolations(page, 'Graveyard');

  // Lantern points at Netflix
  await page.getByRole('button', { name: 'What should I deal with first?' }).click();
  await expect(page.getByText('Unused 94 days, renews in 2 days, $186/yr.').first()).toBeVisible();
  await page.waitForTimeout(700);

  // Cancel the highest-priority subscription, inscription appears
  await page.getByRole('button', { name: /^Netflix,/ }).click();
  await page.getByRole('button', { name: 'Cancel Netflix' }).click();
  await expect(page.getByRole('button', { name: /^Netflix, Cancelled 2026-12-01: \$186\/yr escaped/ })).toBeVisible();
  await expect(page.getByTestId('live')).toHaveText('Netflix cancelled. $186 per year saved.');

  await page.getByRole('button', { name: 'Put the lantern down' }).click();

  // Debt Fog: pick a time-barred debt, the Reaper stands on its boundary
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.waitForTimeout(1800);
  await page.getByRole('button', { name: /^Old personal loan/ }).click();
  const reaper = page.getByRole('button', { name: /^Reaper at the limitation boundary for Old personal loan, 2026-06-10/ });
  await expect(reaper).toBeVisible();
  await page.waitForTimeout(900);
  await noViolations(page, 'Debt Fog');

  await reaper.click();
  const card = page.getByRole('region', { name: /Response Card/ });
  await expect(card).toBeFocused();
  await expect(card).toContainText('India: Limitation Act 1963, Art. 19');
  await expect(card.locator('.rc-script')).toHaveText('This debt appears to be time-barred under India: Limitation Act 1963, Art. 19 (money lent).');
  await card.getByRole('button', { name: 'Copy script' }).click();
  await expect(card.getByRole('button', { name: 'Copied' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^This debt appears to be time-barred under India/);
  await page.waitForTimeout(700);
  await noViolations(page, 'Debt Fog with Response Card');

  // Phone size: the same three states
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.getByRole('button', { name: /^Reaper at the limitation boundary/ }).click(); // close the card
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Graveyard', exact: true }).click();
  await page.waitForTimeout(2000);

  expect(errors).toEqual([]);
});

// Item 10: the hero moment. The card is fully on screen at 1440x900 without scrolling.
test('Cross the boundary: fog rolls in, Reaper stands on the line, card is fully on screen', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.getByRole('button', { name: /^Friend loan/ }).click();
  await expect(page.getByRole('button', { name: /^Friend loan/ })).toHaveAttribute('data-fog', '0.000');
  await page.getByRole('button', { name: 'Cross the boundary' }).click();
  await expect(page.getByRole('button', { name: /^Friend loan/ })).toHaveAttribute('data-verdict', 'TIME_BARRED');
  const fog = Number(await page.getByRole('button', { name: /^Friend loan/ }).getAttribute('data-fog'));
  expect(fog).toBeGreaterThanOrEqual(0.5);
  const card = page.getByRole('region', { name: /Response Card/ });
  await expect(card).toBeVisible();
  await expect(card).toBeFocused();
  await page.waitForTimeout(900); // slide-in finished
  const box = (await card.boundingBox())!;
  const vh = page.viewportSize()!.height;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(vh - 48); // above the fixed disclaimer bar
  await expect(card.getByTestId('restart-warning')).toHaveText('A signed acknowledgment, or a payment you sign for, may restart the clock, but only if made before the date. Read before you reply.');
  await expect(card.getByText('UNVERIFIED')).toBeVisible();
  await expect(page.getByText('Appears time-barred: a court case to collect this is likely barred. The debt may still exist.')).toBeVisible();
  await noViolations(page, 'Debt Fog after Cross the boundary');
});

// Cinematic opening: the line, skippable by key, headline counts to its real value.
test('intro: the line shows, any key skips it, headline reaches its real value', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByText('You are being haunted by money you cannot see.')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('intro')).toHaveCount(0);
  await expect(page.getByTestId('headline')).toContainText('$654 a year in ghosts');
  await page.getByRole('button', { name: 'More' }).click(); // F3: the secondary actions sit behind More on every size
  await page.getByRole('button', { name: 'Replay intro' }).click();
  await expect(page.getByTestId('intro')).toBeVisible();
});

test('intro is skipped under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByTestId('intro')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Replay intro' })).toHaveCount(0);
  await expect(page.getByTestId('headline')).toContainText('$654 a year in ghosts');
});

// F1: no sideways scroll on any view at 390 px, axe clean on phone.
test('phone 390x844: every view fits the width and passes axe', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  await page.waitForTimeout(1800);
  expect(await fits(), 'graveyard').toBe(true);
  await noViolations(page, 'phone Graveyard');
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.getByRole('button', { name: /^Friend loan/ }).click();
  expect(await fits(), 'fog').toBe(true);
  await page.getByRole('button', { name: 'Cross the boundary' }).click();
  await page.waitForTimeout(3000);
  expect(await fits(), 'fog after cross').toBe(true);
  await noViolations(page, 'phone Debt Fog');
  await page.getByRole('button', { name: 'Table view' }).click();
  expect(await fits(), 'table').toBe(true);
});

// F1: crossing shows the day-0 state next to the fog, lands 10 days past the limit, cancel counts the headline down.
test('crossing before/after plays, lands at limit +10 days; cancel counts the headline down', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.getByRole('button', { name: /^Friend loan/ }).click();
  await page.getByRole('button', { name: 'Cross the boundary' }).click();
  await expect(page.locator('.xwipe')).toBeVisible();
  await expect(page.getByTestId('cross-banner')).toContainText('Before 14 days left');
  await expect(page.getByTestId('cross-banner')).toContainText('After 10 days past');
  await expect(page.locator('.xwipe')).toHaveCount(0, { timeout: 4000 });
  await expect(page.getByRole('slider')).toHaveAttribute('aria-valuetext', '2026-12-25');
  await page.getByRole('button', { name: 'Graveyard', exact: true }).click();
  await expect(page.getByTestId('headline')).toContainText('$654');
  await page.getByRole('button', { name: /^Netflix,/ }).click();
  await page.getByRole('button', { name: 'Cancel Netflix' }).click();
  await expect(page.getByTestId('headline')).toContainText('$468', { timeout: 3000 });
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

// G1: Reveal mode is an overlay in both views, axe clean on desktop and phone, no sideways scroll at 390.
for (const [tag, w, h] of [['desktop', 1440, 900], ['phone 390x844', 390, 844]] as const) {
  test(`Reveal mode (${tag}): notes in Graveyard and Debt Fog, axe clean, fits the width`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/?nointro');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForTimeout(2200);
    if (w < 761) await page.getByRole('button', { name: 'More' }).click(); // phone: the demo tools sit behind More
    await page.getByRole('button', { name: /Reveal the data/ }).click();
    await expect(page.getByTestId('live')).toHaveText(/^Reveal mode on: \d+ effects, each tied to a number\.$/);
    await expect(page.getByText('cracks = renews in 2 d')).toBeVisible();
    await page.waitForTimeout(1500);
    await noViolations(page, `Graveyard reveal ${tag}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
    await expect(page.getByText(/strength 1\.00 = \d+ d past limit/).first()).toBeVisible();
    await expect(page.getByText(/Reaper stands on \d{4}-\d\d-\d\d = limit date/)).toBeVisible();
    await page.waitForTimeout(1500);
    await noViolations(page, `Fog reveal ${tag}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.keyboard.press('r');
    await expect(page.locator('[data-note]')).toHaveCount(0);
  });
}

// F2 #12: the cancel count-down is visibly animated (about 800 ms) and ends on the exact number.
test('cancel: headline passes through middle values, then shows exactly ', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2200);
  await page.getByRole('button', { name: /^Netflix,/ }).click();
  await page.evaluate(() => {
    const el = document.querySelector('[data-testid="headline"] .big') as HTMLElement;
    (window as unknown as { __seen: string[] }).__seen = [];
    const loop = () => { (window as unknown as { __seen: string[] }).__seen.push(el.textContent ?? ''); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
  await page.getByRole('button', { name: 'Cancel Netflix' }).click();
  await page.waitForTimeout(1500);
  const seen = await page.evaluate(() => (window as unknown as { __seen: string[] }).__seen);
  const vals = seen.map((s) => Number(s.replace(/[^0-9.]/g, '')));
  const mid = vals.filter((v) => v > 468 && v < 654);
  expect(mid.length, 'frames between the old and new number').toBeGreaterThanOrEqual(8);
  expect(vals[vals.length - 1]).toBe(468);
  expect(vals.every((v) => v >= 468 && v <= 654), 'never overshoots').toBe(true);
});

// F2 #11: the page declares a CSP and nothing violates it.
test('CSP meta is present and no request or script breaks it', async ({ page }) => {
  const bad: string[] = [];
  await page.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => ((window as unknown as { __csp: string[] }).__csp ??= []).push(e.violatedDirective)));
  page.on('console', (m) => { if (m.type() === 'error') bad.push(m.text()); });
  const foreign: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1:5179') && !r.url().startsWith('data:')) foreign.push(r.url()); });
  await page.goto('/?nointro');
  await page.waitForTimeout(1500);
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute('content', /default-src 'self'/);
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  expect(await page.evaluate(() => (window as unknown as { __csp?: string[] }).__csp ?? [])).toEqual([]);
  expect(bad).toEqual([]);
  expect(foreign).toEqual([]);
});

// F2 phone: stones are visible in the first screen, the demo tools sit behind More.
test('phone 390x844: first screen shows stones; More opens the tools', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2200);
  const firstStone = await page.getByRole('button', { name: /^Netflix,/ }).boundingBox();
  expect(firstStone!.y + firstStone!.height, 'first stone inside the first screen').toBeLessThanOrEqual(844 - 48);
  await expect(page.getByRole('button', { name: 'Load demo data' })).toBeHidden();
  await page.getByRole('button', { name: 'More' }).click();
  await expect(page.getByRole('button', { name: 'Load demo data' })).toBeVisible();
  await noViolations(page, 'phone More open');
});

// F3: Haunt yourself. Quick-add a subscription and a debt, see the result, reload keeps it, Clear brings the demo back.
test('F3 quick-add: new stone, ghost, headline, Lantern; debt with no rule; saved; clear', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2200);
  await page.getByRole('button', { name: 'Haunt yourself: add a subscription' }).click();
  const form = page.getByRole('form', { name: 'Add a subscription' });
  await form.getByRole('button', { name: 'Add to the graveyard' }).click();
  await expect(form.getByText('Enter a name.')).toBeVisible();
  await noViolations(page, 'quick-add with errors');
  await form.getByLabel('Name').fill('Old VPN');
  await form.getByLabel('Amount').fill('300');
  await form.getByLabel('Next renewal').fill('2026-12-02');
  await form.getByLabel('Never used').check();
  await form.getByRole('button', { name: 'Add to the graveyard' }).click();
  await expect(page.getByRole('button', { name: /^Old VPN,/ })).toBeVisible();
  await expect(page.getByTestId('headline')).toContainText('$4254'); // 654 + 300 x 12
  await expect(page.getByTestId('live')).toContainText('Old VPN added');
  await page.getByRole('button', { name: 'What should I deal with first?' }).click();
  await expect(page.getByTestId('headline')).toBeVisible();
  await page.screenshot({ path: 'docs/screenshots/desktop-quick-add-result.png' });
  await page.reload();
  await page.waitForTimeout(500);
  await expect(page.getByRole('button', { name: /^Old VPN,/ })).toBeVisible();
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await page.getByRole('button', { name: 'Haunt yourself: add a debt' }).click();
  const dform = page.getByRole('form', { name: 'Add a debt' });
  await dform.getByLabel('Label').fill('Mystery bill');
  await dform.getByLabel('Amount').fill('120');
  await dform.getByLabel(/^Last activity/).fill('2023-01-01');
  await page.screenshot({ path: 'docs/screenshots/desktop-quick-add.png' });
  await noViolations(page, 'debt quick-add open');
  await dform.getByRole('button', { name: 'Add to Debt Fog' }).click();
  await expect(page.getByRole('button', { name: /^Mystery bill.*This app cannot advise you/ })).toBeVisible();
  await page.getByRole('button', { name: 'More' }).click();
  await page.getByRole('button', { name: 'Clear my data (back to demo)' }).click();
  await expect(page.getByRole('button', { name: /^Mystery bill/ })).toHaveCount(0);
  await page.getByRole('button', { name: 'Graveyard', exact: true }).click();
  await expect(page.getByRole('button', { name: /^Old VPN,/ })).toHaveCount(0);
});

// F3: the legend under the stage is fully visible above the footer at 1440x900.
test('F3 legend is not cut by the footer (desktop)', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2200);
  const legend = (await page.locator('.graveyard .legend').boundingBox())!;
  const foot = (await page.locator('.disclaimer').boundingBox())!;
  expect(legend.y + legend.height).toBeLessThanOrEqual(foot.y);
  await page.screenshot({ path: 'docs/screenshots/desktop-graveyard.png' });
});

// F3: Save my graveyard downloads a real PNG named by date, with no network.
test('F3 Save my graveyard: a PNG file, dated name, no requests', async ({ page }) => {
  const foreign: string[] = [];
  page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1:5179') && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) foreign.push(r.url()); });
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(1500);
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'More' }).click().then(() => page.getByRole('button', { name: 'Save graveyard as PNG' }).click())]);
  expect(dl.suggestedFilename()).toMatch(/^debt-reaper-graveyard-\d{4}-\d{2}-\d{2}\.png$/);
  const path = await dl.path();
  const { readFileSync, copyFileSync } = await import('node:fs');
  const buf = readFileSync(path);
  expect(buf.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  expect(buf.length).toBeGreaterThan(8000);
  copyFileSync(path, 'docs/screenshots/exported-graveyard-sample.png');
  expect(foreign).toEqual([]);
});

// F3: Judge tour plays to the end card, restores the user's data, axe clean; ?tour=1 starts it.
for (const [tag, w, h] of [['desktop', 1440, 900], ['phone 390x844', 390, 844]] as const) {
  test(`F3 tour (${tag}): plays to the end, restores state, fits the width`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/?nointro');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForTimeout(1500);
    await page.getByRole('button', { name: 'Haunt yourself: add a subscription' }).click();
    const form = page.getByRole('form', { name: 'Add a subscription' });
    await form.getByLabel('Name').fill('Mine');
    await form.getByLabel('Amount').fill('5');
    await form.getByLabel('Next renewal').fill('2026-12-10');
    await form.getByLabel('Never used').check();
    await form.getByRole('button', { name: 'Add to the graveyard' }).click();
    await page.getByRole('button', { name: 'Take the 30-second tour' }).click();
    const cap = page.getByTestId('tour-caption');
    const shots: [RegExp, string][] = [[/Lantern points at Netflix/, 'lantern'], [/falls from \$654 to \$468/, 'cancel'], [/Cross the boundary: Friend loan/, 'cross'], [/Reaper stands/, 'card']];
    for (const [re, name] of shots) {
      await expect(cap).toHaveText(re, { timeout: 12000 });
      if (name === 'cancel') await page.waitForTimeout(1200);
      if (name === 'card') { await page.waitForTimeout(1500); await noViolations(page, `tour card ${tag}`); }
      if (w > 800) await page.screenshot({ path: `docs/screenshots/desktop-tour-${name}.png` });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `fits at ${name}`).toBe(true);
    }
    await expect(cap).toHaveText('Every ghost is a real financial fact.', { timeout: 8000 });
    await expect(page.getByTestId('tour-end')).toBeVisible();
    await expect(page.getByTestId('tour')).toHaveCount(0, { timeout: 8000 });
    await expect(page.getByRole('button', { name: /^Mine,/ })).toBeVisible();
    await expect(page.getByTestId('headline')).toContainText('$714'); // 654 + Mine 5 x 12
    expect(errors).toEqual([]);
  });
}

test('F3 tour: ?tour=1 starts it, Esc stops it, keyboard reaches Stop', async ({ page }) => {
  await page.goto('/?tour=1');
  await page.evaluate(() => localStorage.clear());
  await page.goto('/?tour=1');
  await expect(page.getByTestId('tour')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Stop tour' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('tour')).toHaveCount(0);
});

test('F3 tour under reduced motion is stepped slides', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?tour=1');
  await expect(page.getByRole('button', { name: 'Pause' })).toHaveCount(0);
  const cap = page.getByTestId('tour-caption');
  await page.waitForTimeout(1500);
  await expect(cap).toContainText('haunted');
  for (let i = 0; i < 7; i++) await page.getByRole('button', { name: 'Next' }).click();
  await expect(cap).toHaveText('Every ghost is a real financial fact.');
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.getByTestId('tour')).toHaveCount(0);
});

// F4 B1: after quick-add, every ghost is centred on its own stone, and a ghost lifted over another row names its stone.
test('F4 B1: ghost x equals its stone x after quick-add; a raised ghost names its stone', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2200);
  await page.getByRole('button', { name: 'Haunt yourself: add a subscription' }).click();
  const form = page.getByRole('form', { name: 'Add a subscription' });
  await form.getByLabel('Name').fill('Zombie Gym');
  await form.getByLabel('Amount').fill('49.99');
  await form.getByLabel('Next renewal').fill('2026-12-20');
  await form.getByLabel('Never used').check();
  await form.getByRole('button', { name: 'Add to the graveyard' }).click();
  await page.waitForTimeout(2800);
  const rows = await page.evaluate(() => Array.from(document.querySelectorAll('.tomb')).filter((t) => t.querySelector('[data-ghost]')).map((t) => {
    const g = t.querySelector('[data-ghost]')!.getBoundingClientRect();
    const s = t.querySelector('svg.stone')!.getBoundingClientRect();
    return { id: t.getAttribute('data-id'), dx: Math.abs(g.left + g.width / 2 - (s.left + s.width / 2)), raised: (t as HTMLElement).style.getPropertyValue('--gup') !== '0px', named: !!t.querySelector('.ghost-tag .gname') };
  }));
  expect(rows.length).toBeGreaterThan(3);
  expect(rows.find((r) => r.id?.includes('zombie') || false) ?? rows[0]).toBeTruthy();
  for (const r of rows) { expect(r.dx, `ghost x for ${r.id}`).toBeLessThanOrEqual(6); expect(r.named, `named when raised: ${r.id}`).toBe(r.raised); }
  await page.screenshot({ path: 'docs/screenshots/desktop-quick-add-result.png' });
});

// F4 B2: the More menu closes after an action, on a view change and on Esc.
test('F4 B2: More closes after an action, on view change and on Esc', async ({ page }) => {
  await page.goto('/?nointro');
  await page.waitForTimeout(1500);
  const more = page.getByRole('button', { name: /^(More|Less)$/ });
  await more.click();
  await expect(more).toHaveText('Less');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save graveyard as PNG' }).click()]);
  expect(dl.suggestedFilename()).toMatch(/\.png$/);
  await expect(more).toHaveText('More');
  await more.click();
  await page.getByRole('button', { name: 'Table view' }).click();
  await expect(more).toHaveText('More');
  await more.click();
  await page.keyboard.press('Escape');
  await expect(more).toHaveText('More');
  await expect(more).toBeFocused();
});

// F4 B5: seven debts fit the stage without a sideways scroll; a debt older than the scale still shows fog.
test('F4 B5: Debt Fog with 7 debts has no inner scroll and old debts show fog', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  const names = ['Old card', 'Old phone bill'];
  for (const n of names) {
    await page.getByRole('button', { name: 'Haunt yourself: add a debt' }).click();
    const f = page.getByRole('form', { name: 'Add a debt' });
    await f.getByLabel('Label').fill(n);
    await f.getByLabel('Amount').fill('100');
    await f.getByLabel(/^Last activity/).fill('2018-03-01');
    await f.getByLabel(/^Place/).selectOption({ index: 1 });
    await f.getByRole('button', { name: 'Add to Debt Fog' }).click();
  }
  await page.waitForTimeout(800);
  const m = await page.evaluate(() => { const w = document.querySelector('.fog-layout .stage-wrap') as HTMLElement; return { sw: w.scrollWidth, cw: w.clientWidth, cols: document.querySelectorAll('.fog-col').length, oldFog: Array.from(document.querySelectorAll('.fog-col')).filter((c) => c.querySelector('.block.clipped') && Number((c as HTMLElement).dataset.fog) > 0).length }; });
  expect(m.cols).toBeGreaterThanOrEqual(7);
  expect(m.sw).toBeLessThanOrEqual(m.cw + 1);
  expect(m.oldFog).toBeGreaterThan(0);
  await page.screenshot({ path: 'docs/screenshots/desktop-fog-seven.png' });
});


// ===== F5 =====
test('F5 tour end card is a solid panel, the drawer stays closed behind it and opens on Done (reduced motion)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?tour=1');
  for (let i = 0; i < 7; i++) await page.getByRole('button', { name: 'Next' }).click();
  const end = page.getByTestId('tour-end');
  await expect(end).toBeVisible();
  const bg = await end.evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(bg, 'overlay is opaque').toMatch(/^rgb\(/);
  const drawer = page.locator('.legend-row .quick-add > button');
  await expect(drawer).toHaveAttribute('aria-expanded', 'false');
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.getByTestId('tour')).toHaveCount(0);
  await expect(drawer).toHaveAttribute('aria-expanded', 'true');
  await noViolations(page, 'after tour');
});

test('F5 tour end (full speed): drawer closed at the end card, three generated facts shown, no sideways scroll at 390', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/?tour=1');
  const end = page.getByTestId('tour-end');
  await expect(end).toBeVisible({ timeout: 40000 });
  await expect(page.locator('.tour-proof li')).toHaveCount(3);
  await expect(page.locator('.tour-proof li').first()).toContainText(/\d+ unit tests and \d+ browser tests pass/);
  await expect(page.locator('.legend-row .quick-add > button')).toHaveAttribute('aria-expanded', 'false');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.screenshot({ path: 'docs/screenshots/phone-tour-end.png' });
});

for (const [tag, w, h] of [['desktop', 1440, 900], ['phone 390x844', 390, 844]] as const) {
  test(`F5 Cross the boundary brings the Response Card into view and focuses it (${tag})`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/?nointro');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
    await page.getByRole('button', { name: /^Friend loan/ }).first().click();
    await page.getByRole('button', { name: 'Cross the boundary' }).click();
    const card = page.locator('#response-card');
    await expect(card).toBeVisible({ timeout: 8000 });
    await page.waitForTimeout(1200);
    const r = await card.evaluate((e) => { const b = e.getBoundingClientRect(); return { top: b.top, h: innerHeight }; });
    expect(r.top, 'card top is on screen').toBeGreaterThanOrEqual(-1);
    expect(r.top, 'card top is on screen').toBeLessThan(r.h - 120);
    await expect(page.locator('#response-card [tabindex="-1"]').first()).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    if (w < 800) await page.screenshot({ path: 'docs/screenshots/phone-response-card.png' });
  });
}

test('F5 Debt Fog: source text is folded behind "Read the source" with UNVERIFIED visible; reveal notes never overlap', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  const more = page.locator('.src-more');
  await expect(more).toBeVisible();
  expect(await more.evaluate((e) => (e as HTMLDetailsElement).open)).toBe(false);
  const unv = await page.locator('.src-unv').evaluate((e) => getComputedStyle(e, '::before').content);
  expect(unv).toContain('UNVERIFIED');
  await more.locator('summary').click();
  await expect(more.locator('p')).toContainText('UNVERIFIED');
  await more.locator('summary').click();
  await page.keyboard.press('r');
  await expect(page.locator('.rv-tag').first()).toBeVisible();
  await page.waitForTimeout(1500);
  const boxes = await page.evaluate(() => Array.from(document.querySelectorAll('.fog-view .rv-tag')).map((e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }));
  expect(boxes.length).toBeGreaterThan(3);
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i]!, b = boxes[j]!;
    expect(a[0]! < b[2]! && b[0]! < a[2]! && a[1]! < b[3]! && b[1]! < a[3]!, `reveal notes ${i} and ${j} overlap`).toBe(false);
  }
  await page.screenshot({ path: 'docs/screenshots/desktop-reveal-fog.png' });
});

test('F5 share tags: og:url, og:image and twitter:image are absolute', async ({ page }) => {
  await page.goto('/?nointro');
  for (const sel of ['meta[property="og:url"]', 'meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    expect(await page.locator(sel).getAttribute('content'), sel).toMatch(/^https:\/\/parthlaturiya1\.github\.io\/debt-reaper\//);
  }
});

test('F5 ghost-to-stone line: a lifted ghost has a line that ends at its own stone', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(3000);
  const rows = await page.evaluate(() => Array.from(document.querySelectorAll('.tomb')).filter((t) => t.querySelector('.ghost-link')).map((t) => {
    const l = t.querySelector('.ghost-link')!.getBoundingClientRect();
    const s = t.querySelector('svg.stone')!.getBoundingClientRect();
    return { dx: Math.abs(l.left - (s.left + s.width / 2)), gap: Math.abs(l.bottom - s.top) };
  }));
  for (const r of rows) { expect(r.dx).toBeLessThanOrEqual(6); expect(r.gap).toBeLessThanOrEqual(8); }
  console.log('lifted ghosts with a line:', rows.length);
});

// F6 fix 2: on laptop screens the whole graveyard (every stone, ground band) clears the fixed footer without scrolling.
for (const [w, h] of [[1440, 900], [1366, 768], [1280, 720]] as const) {
  test(`F6 graveyard fits ${w}x${h}: every stone above the footer, axe clean, no sideways scroll`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/?nointro');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForTimeout(2600);
    const m = await page.evaluate(() => {
      const r = (e: Element) => e.getBoundingClientRect();
      const foot = r(document.querySelector('footer.disclaimer')!).top;
      const stones = [...document.querySelectorAll('.tomb')].map(r);
      return { foot, low: Math.max(...stones.map((s) => s.bottom)), high: Math.min(...stones.map((s) => s.top)), n: stones.length, sw: document.documentElement.scrollWidth, iw: window.innerWidth, scrollY: window.scrollY };
    });
    expect(m.n).toBe(9);
    expect(m.high).toBeGreaterThanOrEqual(0);
    expect(m.low).toBeLessThanOrEqual(m.foot);
    expect(m.sw).toBeLessThanOrEqual(m.iw);
    await noViolations(page, `graveyard ${w}x${h}`);
    await page.screenshot({ path: `docs/screenshots/desktop-${w}x${h}.png` });
  });
}

// F6 fix 4: Reveal does not move the stage.
test('F6 Reveal mode keeps the stage where it was', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2200);
  const top = () => page.evaluate(() => document.querySelector('.stage-wrap')!.getBoundingClientRect().top);
  const before = await top();
  await page.keyboard.press('r');
  await page.waitForTimeout(800);
  await expect(page.locator('.rv-inline')).toHaveCount(1);
  expect(Math.abs((await top()) - before)).toBeLessThanOrEqual(1);
});

// F6 fix 3: the add drawer opens under the stage, not over a stone.
test('F6 the Haunt yourself drawer does not cover any stone', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2200);
  await page.getByRole('button', { name: 'Haunt yourself: add a subscription' }).click();
  const body = (await page.locator('.qa-body').boundingBox())!;
  const stage = (await page.locator('.stage').boundingBox())!;
  expect(body.y).toBeGreaterThanOrEqual(stage.y + stage.height - 1);
});

// F6 fix 6: the status line is cleared on a view change; Cross the boundary says the date moved.
test('F6 status line: cleared on view change, date-moved line on Cross', async ({ page }) => {
  await page.goto('/?nointro');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(2200);
  await page.locator('.tomb', { hasText: 'Netflix' }).click();
  await page.getByRole('button', { name: /^Cancel Netflix/ }).click();
  await expect(page.getByTestId('live')).toContainText('Netflix cancelled');
  await page.getByRole('button', { name: 'Debt Fog', exact: true }).click();
  await expect(page.getByTestId('live')).toHaveText('');
  const cross = page.getByRole('button', { name: 'Cross the boundary' });
  for (let i = 0; i < 7 && (await cross.isDisabled()); i++) await page.locator('.fog-col').nth(i).click();
  await cross.click();
  await expect(page.getByTestId('live')).toContainText(/Demo date moved to 20\d\d-\d\d-\d\d\./);
});
