// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RULES } from '../engine/rules';
import { PROOF } from '../app/proof';
import { twoLines } from './exportPng';
import { layoutStage } from './layout';
import { renderApp } from './testUtils';

const ctx = { measureText: (t: string) => ({ width: t.length * 7 }) } as unknown as CanvasRenderingContext2D;

describe('F4 rule text (from legal-and-powers.md A3)', () => {
  const by = (id: string) => RULES.find((r) => r.id === id)!;
  it('India: part payment counts only with a signed acknowledgment', () => {
    expect(by('IN-1963-ART19').sourceNote).toMatch(/only if the payer writes or signs an acknowledgment/);
  });
  it('California cites CCP 360 and 360.5', () => {
    expect(by('US-CA-CCP337').sourceNote).toMatch(/CCP 360 .*CCP 360\.5/);
  });
  it('Texas: debt buyers cannot revive by payment, Fin. Code 392.307(c)-(d)', () => {
    expect(by('US-TX-CPRC16004').sourceNote).toMatch(/392\.307\(c\)-\(d\)/);
    expect(by('US-TX-CPRC16004').restartGloss).toMatch(/debt buyer/);
  });
  it('every rule keeps UNVERIFIED and a warning that says it may restart the clock', () => {
    for (const r of RULES) { expect(r.sourceNote).toMatch(/UNVERIFIED/); expect(r.restartWarning).toMatch(/may restart the clock/); }
  });
});

describe('F4 export names and tour proof', () => {
  it('a long name wraps to two lines before it is cut', () => {
    expect(twoLines(ctx, 'iCloud 200 GB', 90)).toEqual(['iCloud 200', 'GB']);
    expect(twoLines(ctx, 'Adobe Creative Cloud All Apps Plan', 90).length).toBe(2);
    expect(twoLines(ctx, 'Netflix', 90)).toEqual(['Netflix']);
  });
  it('proof facts are real text, not placeholders', () => {
    expect(PROOF.length).toBe(3);
    for (const p of PROOF) expect(p).not.toMatch(/PROOF_/);
  });
});

describe('F4 layout: a ghost keeps its own stone x', () => {
  it('lifting a ghost never changes any x', () => {
    const items = [
      { id: 'a', x: 40, lane: 0, height: 0.5, ghost: true },
      { id: 'b', x: 42, lane: 1, height: 0.2, ghost: false },
      { id: 'c', x: 80, lane: 0, height: 0.9, ghost: true },
    ];
    const r = layoutStage(items, 1400, 528, false);
    expect(Object.keys(r.gup).sort()).toEqual(['a', 'c']);
    expect(r.gup.a).toBeGreaterThan(0); // clears stone b above it; x stays the stone x (a number of px up only)
  });
});

describe('F4 More menu', () => {
  it('closes after an action and on Esc', async () => {
    renderApp();
    const u = userEvent.setup();
    const more = screen.getByRole('button', { name: 'More' });
    await u.click(more);
    expect(more.textContent).toBe('Less');
    await u.click(screen.getByRole('button', { name: 'Load demo data' }));
    expect(more.textContent).toBe('More');
    await u.click(more);
    await act(async () => { await u.keyboard('{Escape}'); });
    expect(more.textContent).toBe('More');
  });
});
