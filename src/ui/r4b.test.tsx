// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../app/App';
import { dayWord, demoState, ghostTotals, lightAt, remainingText, subVMs } from '../app/model';
import { RULES } from '../engine/rules';
import { fogStrength } from './FogView';
import { debtVMs } from '../app/model';
import { renderApp, setReducedMotion } from './testUtils';

beforeEach(() => { setReducedMotion(false); });
afterEach(() => cleanup());

describe('R4b text helpers', () => {
  it('says 1 day, ended N days ago, and today', () => {
    expect(dayWord(1)).toBe('1 day');
    expect(dayWord(2)).toBe('2 days');
    expect(remainingText(-2891)).toBe('ended 2891 days ago');
    expect(remainingText(0)).toBe('ends today');
    expect(remainingText(null)).toBe('n/a');
  });
  it('lantern light is 1 at the lamp and 0 at the radius', () => {
    expect(lightAt(0, 100)).toBe(1);
    expect(lightAt(50, 100)).toBe(0.5);
    expect(lightAt(100, 100)).toBe(0);
    expect(lightAt(400, 100)).toBe(0);
  });
  it('ghost headline sums active ghosts per currency, no conversion', () => {
    const totals = ghostTotals(subVMs(demoState()));
    expect(totals).toEqual([{ currency: 'USD', minor: 18600 + 46800 }, { currency: 'INR', minor: 199600 }]);
  });
});

describe('fog strength grows with days past expiry', () => {
  const at = (today: string) => debtVMs(demoState(), today).find((v) => v.debt.id === 'debt-loan')!;
  it('is 0 on solid ground, floors at 0.5 on the first barred day and reaches 1 after 30 days', () => {
    expect(fogStrength(at('2026-12-15'))).toBe(0);
    expect(fogStrength(at('2026-12-16'))).toBeGreaterThanOrEqual(0.5);
    expect(fogStrength(at('2026-12-16'))).toBeLessThan(fogStrength(at('2026-12-31')));
    expect(fogStrength(at('2027-01-20'))).toBe(1);
  });
});

describe('legal item 9: restart warning comes from rule data', () => {
  it('every demo rule carries the warning text', () => {
    for (const r of RULES) expect(r.restartWarning).toMatch(/may restart the clock/);
  });
  it('time-barred Response Card shows it, UNVERIFIED, the unchanged script and the steering sentence', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Debt Fog' }));
    await userEvent.click(screen.getByRole('button', { name: /^Old personal loan/ }));
    await userEvent.click(screen.getByRole('button', { name: /^Reaper at the limitation boundary/ }));
    const card = screen.getByRole('region', { name: /Response Card/ });
    expect(within(card).getByTestId('restart-warning').textContent).toBe(RULES[0]!.restartWarning);
    expect(within(card).getByText('UNVERIFIED')).toBeTruthy();
    expect(card.querySelector('.rc-script')!.textContent).toBe('This debt appears to be time-barred under India: Limitation Act 1963, Art. 19 (money lent).');
    expect(screen.getByText('Appears time-barred: a court case to collect this is likely barred. The debt may still exist.')).toBeTruthy();
    expect(screen.getByText(/courts likely will not hear this case/)).toBeTruthy();
  });
  it('an enforceable debt has no restart warning on its card', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Debt Fog' }));
    await userEvent.click(screen.getByRole('button', { name: /^Card "Gold"/ }));
    expect(screen.queryByTestId('restart-warning')).toBeNull();
  });
});

describe('opening', () => {
  it('shows the line, any key skips it, then the headline holds the real value', () => {
    localStorage.clear();
    render(<App intro />);
    expect(screen.getByText('You are being haunted by money you cannot see.')).toBeTruthy();
    expect(screen.queryByTestId('headline')).toBeNull(); // the graveyard waits for the line
    fireEvent.keyDown(window, { key: 'x' });
    expect(screen.queryByTestId('intro')).toBeNull();
    expect(screen.getByTestId('headline').textContent).toContain('$654 a year in ghosts');
  });
  it('is skipped under reduced motion and has no Replay control', () => {
    setReducedMotion(true);
    localStorage.clear();
    render(<App intro />);
    expect(screen.queryByTestId('intro')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Replay intro' })).toBeNull();
    expect(screen.getByTestId('headline')).toBeTruthy();
  });
  it('Replay intro plays the line again', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Replay intro' }));
    expect(screen.getByTestId('intro')).toBeTruthy();
  });
});

describe('polish', () => {
  it('table prints currency codes and "ended N days ago"', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Table view' }));
    const [, debts] = screen.getAllByRole('table');
    const store = within(debts!).getByText('Old store card').closest('tr') as HTMLElement;
    expect(store.textContent).toMatch(/ended \d+ days ago/);
    expect(store.textContent).toContain('USD');
  });
  it('lantern lights nearby stones more than far ones, within the priority radius', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: /what should i deal with first/i }));
    const light = (n: RegExp) => Number(screen.getByRole('button', { name: n }).style.getPropertyValue('--light'));
    expect(light(/^Netflix,/)).toBe(1);
    expect(light(/^Iron Peak/)).toBeGreaterThanOrEqual(light(/^Amazon Prime/));
    expect(light(/^Amazon Prime/)).toBe(0);
  });
});
