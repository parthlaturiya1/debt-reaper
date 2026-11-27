// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../app/App';
import { CRACKS } from './Tombstone';
import { RULES } from '../engine/rules';
import { cancelledStatus } from '../app/model';

// Text box on a stone, in viewBox units (104 x 128). Face is inset 16px of 140px => about 12 units each side; text starts near y 33.
const TEXT = { x0: 12, x1: 92, y0: 33, y1: 106 };

describe('F1', () => {
  it('tombstone cracks never cross the name and cost text', () => {
    for (const d of CRACKS) {
      const pts = [...d.matchAll(/[ML](\d+) (\d+)/g)].map((m) => [Number(m[1]), Number(m[2])] as const);
      for (const [x, y] of pts) {
        const inside = x > TEXT.x0 && x < TEXT.x1 && y > TEXT.y0 && y < TEXT.y1;
        expect(inside, `${d} point ${x},${y}`).toBe(false);
      }
    }
  });

  it('every rule has a plain-words restart gloss in rule data', () => {
    for (const r of RULES) expect(r.restartGloss).toMatch(/clock again/);
  });

  it('table status has no double dash', () => {
    expect(cancelledStatus({ at: '2026-12-01', saved: 18600 }, 'USD')).toBe('Cancelled 2026-12-01: $186/yr escaped');
  });

  it('cancel counts the headline down by that item yearly cost, lantern stays on and moves on', async () => {
    localStorage.clear();
    render(<App />);
    const head = screen.getByTestId('headline');
    expect(head.textContent).toContain('$654');
    await userEvent.click(screen.getByRole('button', { name: 'What should I deal with first?' }));
    await userEvent.click(screen.getByRole('button', { name: /^Netflix,/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancel Netflix' }));
    await new Promise((r) => setTimeout(r, 1200)); // count-down runs 800 ms
    expect(head.textContent).toContain('$468');
    expect(within(head).queryByText(/\$654/)).toBeNull();
    expect(screen.getByRole('button', { name: 'Put the lantern down' })).toBeTruthy(); // lantern still on
  });
});
