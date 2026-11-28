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
  await expect(card.getByTestId('restart-warning')).toHaveText('A payment or a written acknowledgment may restart the clock in some places. Read before you reply.');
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
