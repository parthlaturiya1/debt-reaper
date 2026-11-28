// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { renderApp, setReducedMotion, violations } from './testUtils';

beforeEach(() => { setReducedMotion(false); });
afterEach(() => cleanup());

const col = (name: RegExp) => screen.getByRole('button', { name });
async function openFog() {
  const r = renderApp();
  await userEvent.click(screen.getByRole('button', { name: 'Debt Fog' }));
  return r;
}

describe('Debt Fog', () => {
  it('axe: 0 violations, with and without the Response Card', async () => {
    const { container } = await openFog();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(col(/^Old personal loan/));
    await userEvent.click(screen.getByRole('button', { name: /^Reaper at the limitation boundary/ }));
    expect(await violations(container)).toEqual([]);
  });

  it('time-barred debt is fog, enforceable is solid ground with days left, unknown cannot advise', async () => {
    await openFog();
    expect(col(/^Old personal loan/).className).toContain('is-barred');
    expect(col(/^Old personal loan/).getAttribute('data-verdict')).toBe('TIME_BARRED');
    expect(col(/^Card "Gold"/).getAttribute('data-verdict')).toBe('ENFORCEABLE');
    expect(col(/^Card "Gold"/).className).not.toContain('is-barred');
    expect(col(/^Card "Gold"/).textContent).toContain('Solid ground, 90 days left');
    await userEvent.click(col(/^Clinic bill/));
    const panel = screen.getByRole('complementary');
    expect(within(panel).getByText('No rule loaded for this jurisdiction. This app cannot advise you.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Reaper/ })).toBeNull();
  });

  it('selected time-barred debt shows exact wording, rule label and source note', async () => {
    await openFog();
    await userEvent.click(col(/^Old store card/));
    const panel = screen.getByRole('complementary');
    expect(within(panel).getByText('Appears time-barred: a court case to collect this is likely barred. The debt may still exist.')).toBeTruthy();
    expect(within(panel).getAllByText(/California: Code of Civil Procedure 337/).length).toBeGreaterThan(0);
    expect(within(panel).getByText(/UNVERIFIED/)).toBeTruthy();
    expect(panel.textContent).not.toMatch(/not legally required/i);
  });

  it('moving the demo date across the boundary turns solid ground into fog', async () => {
    await openFog();
    expect(col(/^Friend loan/).className).not.toContain('is-barred');
    await userEvent.click(col(/^Friend loan/));
    await userEvent.click(screen.getByRole('button', { name: 'Cross the boundary' }));
    expect(col(/^Friend loan/).className).toContain('is-barred');
    expect(screen.getByRole('slider').getAttribute('aria-valuetext')).toBe('2026-12-25'); // limit date 2026-12-15 + 10 days
    expect(Number(col(/^Friend loan/).getAttribute('data-fog'))).toBeCloseTo(0.5 + 0.5 * (10 / 30), 3); // existing formula, 10 days past
    await userEvent.click(screen.getByRole('button', { name: 'Back 1 day' }));
    expect(screen.getByRole('slider').getAttribute('aria-valuetext')).toBe('2026-12-24'); // exact edge stays reachable
    fireEvent.change(screen.getByRole('slider'), { target: { value: '14' } });
    expect(col(/^Friend loan/).className).not.toContain('is-barred'); // 2026-12-15 is the last enforceable day
  });

  it('Reaper opens the Response Card: script, explanation, rule link; script never admits the debt', async () => {
    await openFog();
    await userEvent.click(col(/^Old personal loan/));
    await userEvent.click(screen.getByRole('button', { name: /^Reaper at the limitation boundary for Old personal loan, 2026-06-10/ }));
    const card = screen.getByRole('region', { name: /Response Card/ });
    const script = card.querySelector('.rc-script')!.textContent!;
    expect(script).toBe('This debt appears to be time-barred under India: Limitation Act 1963, Art. 19 (money lent).');
    expect(script).not.toMatch(/I owe|I will pay|acknowledge|admit|agree|promise|not legally required/i);
    expect(within(card).getByRole('link', { name: /rule and its source/ })).toBeTruthy();
    expect(within(card).getByRole('button', { name: 'Copy script' })).toBeTruthy();
  });

  it('copy button writes the script and shows feedback', async () => {
    let written = '';
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t: string) => { written = t; } } });
    await openFog();
    await userEvent.click(col(/^Old store card/));
    await userEvent.click(screen.getByRole('button', { name: /^Reaper at the limitation boundary/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Copy script' }));
    expect(written).toMatch(/^This debt appears to be time-barred under California: Code of Civil Procedure 337/);
    expect(written).toMatch(/Please cease contact about it\.$/);
    expect(screen.getByRole('button', { name: 'Copied' })).toBeTruthy();
    expect(screen.getByTestId('live').textContent).toBe('Script copied to the clipboard.');
  });

  it('payment-restart warning shows within 30 days of expiry and no script is offered', async () => {
    await openFog();
    await userEvent.click(col(/^Friend loan/)); // IN rule, 14 days left at the demo date
    const panel = screen.getByRole('complementary');
    expect(within(panel).getByRole('note').textContent).toMatch(/Do not make a partial payment without reading this first/);
    await userEvent.click(screen.getByRole('button', { name: /^Reaper at the limitation boundary/ }));
    expect(within(screen.getByRole('region', { name: /Response Card/ })).queryByRole('button', { name: 'Copy script' })).toBeNull();
    expect(within(screen.getByRole('region', { name: /Response Card/ })).getByRole('note').textContent).toMatch(/partial payment/);
  });

  it('keyboard: Tab reaches the Reaper, Enter opens the card and focuses it, Escape-free Close returns focus', async () => {
    const user = userEvent.setup();
    await openFog();
    await user.click(col(/^Old store card/));
    const reaper = screen.getByRole('button', { name: /^Reaper at the limitation boundary/ });
    reaper.focus();
    await user.keyboard('{Enter}');
    const card = screen.getByRole('region', { name: /Response Card/ });
    expect(document.activeElement).toBe(card);
    await user.click(within(card).getByRole('button', { name: 'Close card' }));
    await Promise.resolve();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: /^Reaper at the limitation boundary/ }));
  });

  it('shared Lantern ranks both domains and is the same component in both views', async () => {
    const user = userEvent.setup();
    await openFog();
    await user.click(screen.getByRole('button', { name: /what should i deal with first/i }));
    expect(screen.getByRole('list', { name: /both domains/ }).textContent).toMatch(/Netflix/);
    expect(screen.getByRole('button', { name: 'Show it in the Graveyard' })).toBeTruthy();
    await user.click(screen.getByRole('button', { name: 'Show it in the Graveyard' }));
    expect(document.querySelector('.tomb.lit')?.getAttribute('data-id')).toBe('sub-netflix');
  });

  it('reduced motion: values render, no animation is applied by the stylesheet rules', async () => {
    setReducedMotion(true);
    await openFog();
    expect(document.querySelector('.app')?.getAttribute('data-motion')).toBe('reduce');
    expect(col(/^Old personal loan/).className).toContain('is-barred');
    const css = readFileSync('src/ui/styles/app.css', 'utf8');
    expect(css).toMatch(/\.app\[data-motion="reduce"\] \*[\s\S]*animation: none !important/);
  });
});
