// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { App } from '../app/App';
import userEvent from '@testing-library/user-event';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { renderApp, setReducedMotion, violations } from './testUtils';

beforeEach(() => { setReducedMotion(false); });
afterEach(() => cleanup());

const tomb = (name: RegExp) => screen.getByRole('button', { name });

describe('accessibility (axe, 0 violations)', () => {
  it('Graveyard view', async () => {
    const { container } = renderApp();
    expect(await violations(container)).toEqual([]);
  });
  it('Graveyard with panel open and lantern on', async () => {
    const { container } = renderApp();
    await userEvent.click(screen.getByRole('button', { name: /what should i deal with first/i }));
    await userEvent.click(tomb(/^Netflix,/));
    expect(await violations(container)).toEqual([]);
  });
  it('Table view', async () => {
    const { container } = renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Table view' }));
    expect(await violations(container)).toEqual([]);
  });
  it('Debt Fog placeholder', async () => {
    const { container } = renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Debt Fog' }));
    expect(await violations(container)).toEqual([]);
  });
});

describe('shell', () => {
  it('shows the disclaimer and a Table view toggle on every view', async () => {
    renderApp();
    for (const v of ['Graveyard', 'Debt Fog', 'Table view']) {
      await userEvent.click(screen.getByRole('button', { name: v }));
      expect(screen.getByText(/demo, not legal advice/i)).toBeTruthy();
      expect(screen.getByRole('button', { name: 'Table view' })).toBeTruthy();
    }
  });

  it('Table view lists 9 subscriptions and 5 debts from the engines', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Table view' }));
    const [subs, debts] = screen.getAllByRole('table');
    expect(within(subs!).getAllByRole('row')).toHaveLength(10);
    expect(within(debts!).getAllByRole('row')).toHaveLength(6);
    expect(within(subs!).getByText('$186')).toBeTruthy();
    // legal-safety: a time-barred debt shows rule label, source note and the exact verdict text
    const store = within(debts!).getByText('Old store card').closest('tr') as HTMLElement;
    expect(within(store).getByText(/Time-barred: a court case to collect this is likely barred/)).toBeTruthy();
    expect(within(store).getByText(/California: Code of Civil Procedure 337/)).toBeTruthy();
    expect(within(store).getByText(/UNVERIFIED/)).toBeTruthy();
    // unknown jurisdiction: cannot advise, no verdict advice
    const med = within(debts!).getByText('Clinic bill').closest('tr') as HTMLElement;
    expect(within(med).getAllByText(/cannot advise you/).length).toBeGreaterThan(0);
    // payment-restart warning on the debt within 30 days
    const loan = within(debts!).getByText('Friend loan (restart by payment)').closest('tr') as HTMLElement;
    expect(within(loan).getByText(/partial payment/i)).toBeTruthy();
  });

  it('persists a cancel across a reload', async () => {
    const { unmount } = renderApp();
    await userEvent.click(screen.getByRole('button', { name: 'Table view' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancel Netflix' }));
    unmount();
    render(<App />); // no localStorage.clear here
    expect(tomb(/^Netflix, Cancelled 2026-12-01 -- \$186\/yr escaped/)).toBeTruthy();
  });

  it('imports a CSV through the file input', async () => {
    renderApp();
    const csv = 'kind,id,name,amount_minor,currency,cycle,next_renewal,last_used,accrual_date,last_payment,last_written_ack,jurisdiction\nsubscription,s1,Zed,1000,USD,monthly,2026-12-10,2026-11-30,,,,\n';
    const file = new File([csv], 'x.csv', { type: 'text/csv' });
    Object.defineProperty(file, 'text', { value: () => Promise.resolve(csv) });
    const input = screen.getByLabelText('Import CSV') as HTMLInputElement;
    fireEvent.change(input, { target: { files: [file] } });
    expect(await screen.findByRole('button', { name: /^Zed,/ })).toBeTruthy();
    expect(screen.queryByRole('button', { name: /^Netflix,/ })).toBeNull();
  });
});

describe('graveyard', () => {
  it('stones are buttons with accessible names and crack counts from the engine', () => {
    renderApp();
    const n = tomb(/^Netflix,/);
    expect(n.tagName).toBe('BUTTON');
    expect(n.getAttribute('aria-label')).toContain('renews in 2 days');
    expect(n.getAttribute('data-cracks')).toBe('5');
    expect(Number(n.getAttribute('data-ghost-opacity'))).toBeCloseTo(0.244754, 3);
    expect(n.querySelectorAll('.cracks path')).toHaveLength(5);
  });

  it('keyboard path: Tab to stone, Enter, Tab to Cancel, Enter, focus returns to inscribed stone', async () => {
    const user = userEvent.setup();
    renderApp();
    const netflix = tomb(/^Netflix,/);
    for (let i = 0; i < 40 && document.activeElement !== netflix; i++) await user.tab();
    expect(document.activeElement).toBe(netflix);
    await user.keyboard('{Enter}');
    await user.tab();
    const cancel = screen.getByRole('button', { name: 'Cancel Netflix' });
    expect(document.activeElement).toBe(cancel);
    await user.keyboard('{Enter}');
    const after = tomb(/^Netflix, Cancelled 2026-12-01 -- \$186\/yr escaped/);
    expect(document.activeElement).toBe(after);
    expect(screen.getByTestId('live').textContent).toBe('Netflix cancelled. $186 per year saved.');
    expect(within(after).getByText('Cancelled 2026-12-01 -- $186/yr escaped')).toBeTruthy();
    expect(screen.queryByRole('complementary')).toBeNull();
  });

  it('lantern dims all but the top item, shows the engine reason, and re-points after a cancel', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: /what should i deal with first/i }));
    // With demo-data.csv the engine ranks Meal kit first (183 days unused, renews in 3 days), not Netflix.
    expect(screen.getAllByText('Unused 183 days, renews in 3 days, $3120/yr.').length).toBeGreaterThan(0);
    expect(tomb(/^Meal kit box,/).className).toContain('lit');
    expect(tomb(/^Spotify,/).className).toContain('dimmed');
    expect(tomb(/^Meal kit box,/).className).not.toContain('dimmed');
    // cancel the top item, lantern moves on
    await user.click(tomb(/^Meal kit box,/));
    await user.click(screen.getByRole('button', { name: 'Cancel Meal kit box' }));
    const lit = document.querySelector('.tomb.lit') as HTMLElement;
    expect(lit).toBeTruthy();
    expect(lit.getAttribute('data-id')).not.toBe('sub-mealkit');
  });

  it('Keep, but remind me marks the stone and announces', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(tomb(/^Netflix,/));
    await user.click(screen.getByRole('button', { name: 'Keep, but remind me' }));
    expect(tomb(/^Netflix,.*reminder set/)).toBeTruthy();
    expect(screen.getByTestId('live').textContent).toMatch(/Netflix kept/);
  });
});

describe('reduced motion', () => {
  it('turns motion off but still renders every data value', () => {
    setReducedMotion(true);
    renderApp();
    expect(document.querySelector('.app')?.getAttribute('data-motion')).toBe('reduce');
    const n = tomb(/^Netflix,/);
    const ghost = n.querySelector('.ghost') as HTMLElement;
    expect(ghost).toBeTruthy();
    expect(ghost.style.getPropertyValue('--lift') || n.style.getPropertyValue('--lift')).toMatch(/px$/);
    expect(n.style.getPropertyValue('--op')).toBe('0.245');
    expect(n.getAttribute('data-cracks')).toBe('5');
    expect(screen.getByText('unused 94d')).toBeTruthy();
  });

  it('the stylesheet freezes every animation under reduce', () => {
    const css = readFileSync('src/ui/styles/app.css', 'utf8');
    expect(css).toMatch(/\[data-motion="reduce"\][^{]*\{[^}]*animation: none !important/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)[\s\S]*animation: none !important/);
  });
});

describe('architecture', () => {
  const walk = (d: string): string[] => readdirSync(d).flatMap((n: string) => {
    const p = join(d, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
  it('UI and app import nothing from src/engine/internal', () => {
    const files = [...walk('src/ui'), ...walk('src/app')].filter((f) => /\.(tsx?|css)$/.test(f) && !f.endsWith('.test.tsx'));
    for (const f of files) expect(readFileSync(f, 'utf8'), f).not.toMatch(/engine\/internal/);
  });
  it('animates only transform, opacity and stroke-dashoffset', () => {
    const css = readFileSync('src/ui/styles/app.css', 'utf8');
    const frames = css.match(/@keyframes[^{]+\{([\s\S]*?)\n\}/g) ?? [];
    for (const f of frames) expect(f).not.toMatch(/\b(width|height|top|left|right|bottom|margin|padding)\s*:/);
  });
});
