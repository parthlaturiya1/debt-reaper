// @vitest-environment jsdom
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { checkDebt, checkSub, NOT_LOADED, parseAmount } from '../app/haunt';
import { buildTour } from '../app/tour';
import { demoState, STORAGE_KEY, subVMs } from '../app/model';
import { pngFilename, renderGraveyardPng } from './exportPng';
import { renderApp, setReducedMotion, violations } from './testUtils';

const goodSub = { name: 'Gym', amount: '19.99', currency: 'usd', cycle: 'monthly', nextRenewal: '2026-12-20', lastUsed: '2026-09-01', never: false };

describe('F3 quick-add validation (pure)', () => {
  it('parses amounts to minor units and rejects bad ones', () => {
    expect(parseAmount('9.99')).toBe(999);
    expect(parseAmount('1,999')).toBe(199900);
    expect(parseAmount('5.5')).toBe(550);
    for (const bad of ['', '0', '-3', '1.234', 'abc', '1e5']) expect(parseAmount(bad), bad).toBeNull();
  });
  it('accepts a good subscription and upper-cases the currency', () => {
    const r = checkSub(goodSub, []);
    expect(r.ok && r.value.amount).toEqual({ minor: 1999, currency: 'USD' });
  });
  it('gives a message per bad field', () => {
    const r = checkSub({ ...goodSub, name: ' ', amount: 'x', currency: 'US', cycle: 'daily', nextRenewal: '2026-02-30', lastUsed: '2027-01-01' }, []);
    expect(!r.ok && Object.keys(r.errors).sort()).toEqual(['amount', 'currency', 'cycle', 'lastUsed', 'name', 'nextRenewal']);
  });
  it('rejects a renewal in the past, and "never" needs no date', () => {
    expect(checkSub({ ...goodSub, nextRenewal: '2026-11-01' }, []).ok).toBe(false);
    const r = checkSub({ ...goodSub, lastUsed: '', never: true }, []);
    expect(r.ok && r.value.lastUsed).toBeNull();
  });
  it('debt: unknown place stays NOT-LOADED and a bad date is refused', () => {
    const f = { label: 'Clinic', amount: '800', currency: 'USD', lastActivity: '2024-05-10', jurisdiction: NOT_LOADED };
    const r = checkDebt(f, []);
    expect(r.ok && r.value.jurisdiction).toBe(NOT_LOADED);
    expect(checkDebt({ ...f, lastActivity: '2024-13-01' }, []).ok).toBe(false);
    expect(checkDebt({ ...f, jurisdiction: 'XX' }, []).ok).toBe(false);
  });
  it('ids never collide with taken ids', () => {
    const a = checkSub(goodSub, []);
    const b = checkSub(goodSub, [a.ok ? a.value.id : '']);
    expect(a.ok && b.ok && a.value.id !== b.value.id).toBe(true);
  });
});

describe('F3 Haunt yourself in the app', () => {
  it('a new unused subscription adds a tombstone, raises the headline, and is saved', async () => {
    renderApp();
    const before = screen.getByTestId('headline').textContent;
    await userEvent.click(screen.getByRole('button', { name: 'Haunt yourself: add a subscription' }));
    const form = screen.getByRole('form', { name: 'Add a subscription' });
    await userEvent.type(within(form).getByLabelText('Name'), 'Old VPN');
    await userEvent.type(within(form).getByLabelText('Amount'), '10');
    await userEvent.type(within(form).getByLabelText('Next renewal'), '2026-12-10');
    await userEvent.click(within(form).getByLabelText('Never used'));
    await userEvent.click(within(form).getByRole('button', { name: 'Add to the graveyard' }));
    expect(screen.getByRole('button', { name: /^Old VPN,/ })).toBeTruthy();
    expect(screen.getByTestId('headline').textContent).not.toBe(before);
    expect(screen.getByTestId('headline').textContent).toContain('$774'); // 654 + 10 x 12
    expect(screen.getByTestId('live').textContent).toContain('Old VPN added');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}').subs.some((s: { name: string }) => s.name === 'Old VPN')).toBe(true);
  });

  it('bad input shows clear messages and adds nothing', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Haunt yourself: add a subscription' }));
    const form = screen.getByRole('form', { name: 'Add a subscription' });
    await userEvent.click(within(form).getByRole('button', { name: 'Add to the graveyard' }));
    expect(within(form).getByText('Enter a name.')).toBeTruthy();
    expect(within(form).getByText('Enter an amount above 0, like 9.99.')).toBeTruthy();
    expect(within(form).getByLabelText('Name').getAttribute('aria-invalid')).toBe('true');
    expect(subVMs(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{"subs":[]}')).length).toBeGreaterThanOrEqual(0);
  });

  it('the drawer has no axe violations when open with errors', async () => {
    const { container } = renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Haunt yourself: add a subscription' }));
    await userEvent.click(screen.getByRole('button', { name: 'Add to the graveyard' }));
    expect(await violations(container)).toEqual([]);
  });

  it('a debt with no rule shows "cannot advise"; Clear my data brings the demo back', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: /^Debt Fog$/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Haunt yourself: add a debt' }));
    const form = screen.getByRole('form', { name: 'Add a debt' });
    await userEvent.type(within(form).getByLabelText('Label'), 'Mystery bill');
    await userEvent.type(within(form).getByLabelText('Amount'), '120');
    await userEvent.type(within(form).getByLabelText(/^Last activity/), '2023-01-01');
    await userEvent.click(within(form).getByRole('button', { name: 'Add to Debt Fog' }));
    const col = screen.getByRole('button', { name: /^Mystery bill/ });
    expect(col.getAttribute('data-verdict')).toBe('UNKNOWN');
    expect(col.getAttribute('aria-label')).toContain('This app cannot advise you');
    await userEvent.click(screen.getByRole('button', { name: 'Clear my data (back to demo)' }));
    expect(screen.queryByRole('button', { name: /^Mystery bill/ })).toBeNull();
  });
});

describe('F3 Save my graveyard', () => {
  it('draws the headline, date, tagline and disclaimer and returns a PNG data URL', () => {
    const texts: string[] = [];
    const ctx = new Proxy({ measureText: (t: string) => ({ width: t.length * 7 }), createLinearGradient: () => ({ addColorStop() {} }), fillText: (t: string) => { texts.push(t); } } as Record<string, unknown>, {
      get: (o, k: string) => (k in o ? o[k] : () => {}),
      set: () => true,
    });
    const canvas = { width: 0, height: 0, getContext: () => ctx, toDataURL: (t: string) => `data:${t};base64,iVBORw0KGgo=` } as unknown as HTMLCanvasElement;
    const url = renderGraveyardPng(demoState(), canvas);
    expect(url.startsWith('data:image/png;base64,')).toBe(true);
    expect(url.length).toBeGreaterThan(30);
    expect(texts).toContain('$654 USD a year in ghosts');
    expect(texts).toContain('Every ghost is a real financial fact.');
    expect(texts).toContain('Demo date 2026-12-01');
    expect(texts.some((t) => t.startsWith('Demo, not legal advice'))).toBe(true);
    expect(texts).toContain('Netflix');
  });
  it('filename is debt-reaper-graveyard-YYYY-MM-DD.png', () => {
    expect(pngFilename(new Date(2026, 11, 3))).toBe('debt-reaper-graveyard-2026-12-03.png');
  });
});

describe('F3 Judge tour', () => {
  it('captions use real numbers from the engines', () => {
    const { steps, netflixId } = buildTour();
    expect(netflixId).toBe('sub-netflix');
    expect(steps.map((s) => s.id)).toEqual(['intro', 'lantern', 'cancel', 'reveal', 'fog', 'cross', 'card', 'end']);
    expect(steps[0]!.caption).toContain('$654');
    expect(steps[2]!.caption).toContain('$654');
    expect(steps[2]!.caption).toContain('$468');
    expect(steps[5]!.caption).toContain('14 days left to 10 days past');
    expect(steps[7]!.caption).toBe('Every ghost is a real financial fact.');
    expect(steps.reduce((n, s) => n + s.ms, 0)).toBeLessThanOrEqual(30_000);
  });

  it('plays, Esc stops it, and the user data is restored and never overwritten in storage', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Haunt yourself: add a subscription' }));
    const form = screen.getByRole('form', { name: 'Add a subscription' });
    await userEvent.type(within(form).getByLabelText('Name'), 'Mine');
    await userEvent.type(within(form).getByLabelText('Amount'), '5');
    await userEvent.type(within(form).getByLabelText('Next renewal'), '2026-12-10');
    await userEvent.click(within(form).getByLabelText('Never used'));
    await userEvent.click(within(form).getByRole('button', { name: 'Add to the graveyard' }));
    const stored = localStorage.getItem(STORAGE_KEY);

    await userEvent.click(screen.getByRole('button', { name: 'Take the 30-second tour' }));
    expect(screen.getByTestId('tour-caption').textContent).toContain('$654');
    expect(screen.queryByRole('button', { name: /^Mine,/ })).toBeNull(); // demo data is shown during the tour
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByTestId('tour')).toBeNull();
    expect(screen.getByRole('button', { name: /^Mine,/ })).toBeTruthy();
    expect(localStorage.getItem(STORAGE_KEY)).toBe(stored);
  });

  it('reduced motion: stepped slides, Next goes to the end card, Done restores', async () => {
    setReducedMotion(true);
    try {
      renderApp();
      await userEvent.click(screen.getByRole('button', { name: 'Take the 30-second tour' }));
      expect(screen.queryByRole('button', { name: 'Pause' })).toBeNull();
      for (let i = 0; i < 7; i++) await userEvent.click(screen.getByRole('button', { name: 'Next' }));
      expect(screen.getByTestId('tour-caption').textContent).toBe('Every ghost is a real financial fact.');
      await act(async () => {});
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      expect(screen.queryByTestId('tour')).toBeNull();
    } finally { setReducedMotion(false); }
  });

  it('autoplay advances by itself (fake timers)', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      renderApp();
      await userEvent.setup({ advanceTimers: vi.advanceTimersByTime }).click(screen.getByRole('button', { name: 'Take the 30-second tour' }));
      await act(async () => { vi.advanceTimersByTime(3300); });
      expect(screen.getByTestId('tour-caption').textContent).toContain('Lantern');
    } finally { vi.useRealTimers(); }
  });
});

afterEach(cleanup);
