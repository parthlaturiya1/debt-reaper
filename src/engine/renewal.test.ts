import { describe, it, expect } from 'vitest';
import { annualCost, daysUntilRenewal, daysSinceLastUse, ghostOpacity, proratedPaidThisCycle, ghostHeight, crackCount, mossLevel, urgencyMultiplier } from './renewal';
import { sub, withAmount, usd, inr, TODAY } from './fixtures';

describe('annualCost', () => {
  it.each([['weekly', 52000], ['monthly', 12000], ['quarterly', 4000], ['yearly', 1000]] as const)(
    '%s 1000 -> %i', (c, out) => expect(annualCost(withAmount(1000, c))).toBe(out));
  it('Netflix monthly 1550 -> 18600', () => expect(annualCost(sub())).toBe(18600));
  it('zero stays zero', () => expect(annualCost(withAmount(0))).toBe(0));
  it('works for INR', () => expect(annualCost(sub({ amount: inr(49900) }))).toBe(598800));
});

describe('daysUntilRenewal', () => {
  it('2 days', () => expect(daysUntilRenewal(sub(), TODAY)).toBe(2));
  it('0 on the day', () => expect(daysUntilRenewal(sub({ nextRenewal: TODAY }), TODAY)).toBe(0));
  it('negative when overdue', () => expect(daysUntilRenewal(sub({ nextRenewal: '2026-11-27' }), TODAY)).toBe(-4));
  it('never negative for a future renewal across a month end', () =>
    expect(daysUntilRenewal(sub({ nextRenewal: '2027-02-28' }), '2027-01-31')).toBe(28));
});

describe('daysSinceLastUse', () => {
  it('94 days', () => expect(daysSinceLastUse(sub(), TODAY)).toBe(94));
  it('null -> 365', () => expect(daysSinceLastUse(sub({ lastUsed: null }), TODAY)).toBe(365));
  it('future -> 0', () => expect(daysSinceLastUse(sub({ lastUsed: '2026-12-09' }), TODAY)).toBe(0));
  it('used today -> 0', () => expect(daysSinceLastUse(sub({ lastUsed: TODAY }), TODAY)).toBe(0));
});

describe('ghostOpacity', () => {
  const at = (d: number) => {
    const t = Date.UTC(2026, 11, 1) - d * 86400000;
    return sub({ lastUsed: new Date(t).toISOString().slice(0, 10) });
  };
  it('0 at 59 days', () => expect(ghostOpacity(at(59), TODAY)).toBe(0));
  it('0.15 at 60 days', () => expect(ghostOpacity(at(60), TODAY)).toBeCloseTo(0.15, 6));
  it('94 days -> 0.244754', () => expect(ghostOpacity(sub(), TODAY)).toBeCloseTo(0.244754098, 6));
  it('213 days -> 0.576393', () => expect(ghostOpacity(at(213), TODAY)).toBeCloseTo(0.576393, 5));
  it('364 days -> 0.997213', () => expect(ghostOpacity(at(364), TODAY)).toBeCloseTo(0.997213, 5));
  it('1 at 365 days', () => expect(ghostOpacity(at(365), TODAY)).toBe(1));
  it('1 beyond 365', () => expect(ghostOpacity(at(900), TODAY)).toBe(1));
  it('never used -> 1', () => expect(ghostOpacity(sub({ lastUsed: null }), TODAY)).toBe(1));
});

describe('proratedPaidThisCycle', () => {
  it('renews in 2 days: 1447', () => expect(proratedPaidThisCycle(sub(), TODAY)).toBe(1447));
  it('renews in 30 days: 0', () => expect(proratedPaidThisCycle(sub({ nextRenewal: '2026-12-31' }), TODAY)).toBe(0));
  it('overdue: full amount', () => expect(proratedPaidThisCycle(sub({ nextRenewal: '2026-11-20' }), TODAY)).toBe(1550));
  it('weekly 700 renews in 3 days: 400', () =>
    expect(proratedPaidThisCycle(sub({ amount: usd(700), cycle: 'weekly', nextRenewal: '2026-12-04' }), TODAY)).toBe(400));
});

describe('ghostHeight', () => {
  it('1447 / 5000 = 0.2894', () => expect(ghostHeight(sub(), TODAY)).toBeCloseTo(0.2894, 6));
  it('clamps to 1', () => expect(ghostHeight(sub({ amount: usd(60000), nextRenewal: '2026-12-02' }), TODAY)).toBe(1));
  it('0 at cycle start', () => expect(ghostHeight(sub({ nextRenewal: '2026-12-31' }), TODAY)).toBe(0));
});

describe('crackCount', () => {
  it.each([[2, 5], [15, 3], [29, 1], [30, 0], [31, 0], [-4, 5], [0, 5]])('%i days -> %i cracks', (d, n) => {
    const t = Date.UTC(2026, 11, 1) + d * 86400000;
    expect(crackCount(sub({ nextRenewal: new Date(t).toISOString().slice(0, 10) }), TODAY)).toBe(n);
  });
});

describe('mossLevel', () => {
  it('18600 -> 0.155', () => expect(mossLevel(sub())).toBeCloseTo(0.155, 6));
  it('120000 -> 1', () => expect(mossLevel(sub({ amount: usd(10000) }))).toBe(1));
  it('clamps above', () => expect(mossLevel(sub({ amount: usd(50000) }))).toBe(1));
  it('0 -> 0', () => expect(mossLevel(sub({ amount: usd(0) }))).toBe(0));
});

describe('urgencyMultiplier', () => {
  it.each([[-1, 1], [0, 3], [3, 3], [4, 2], [7, 2], [8, 1.5], [30, 1.5], [31, 1]])('%i days -> %d', (d, m) =>
    expect(urgencyMultiplier(d)).toBe(m));
});
