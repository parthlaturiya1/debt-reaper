import { describe, it, expect } from 'vitest';
import { subscriptionPriority, debtPriority, rankItems, formatMoney, lanternReason } from './priority';
import type { LimitationResult, PriorityItem, Verdict } from './types';
import { sub, debt, usd, inr, CA, ALL, TODAY } from './fixtures';

const res = (verdict: Verdict, daysRemaining: number | null): LimitationResult => ({
  verdict, daysRemaining, expiryDate: null, rule: verdict === 'UNKNOWN' ? null : CA, paymentWarning: false,
});
const S = (o = {}): PriorityItem => { const s = sub(o); return { kind: 'subscription', id: s.id, subscription: s }; };
const D = (o = {}): PriorityItem => { const d = debt(o); return { kind: 'debt', id: d.id, debt: d }; };

describe('formatMoney', () => {
  it.each([[usd(18600), '$186'], [usd(1550), '$15.50'], [usd(0), '$0'], [inr(49900), '₹499'], [{ minor: 1200, currency: 'EUR' }, 'EUR 12']])(
    '%j -> %s', (m, out) => expect(formatMoney(m)).toBe(out));
});

describe('subscriptionPriority', () => {
  it('Netflix = 0.7285', () => expect(subscriptionPriority(sub(), TODAY)).toBeCloseTo(0.7285, 4));
  it('renews in 40 days = 0.242833', () => expect(subscriptionPriority(sub({ nextRenewal: '2027-01-10' }), TODAY)).toBeCloseTo(0.242833, 5));
  it('used today = 0', () => expect(subscriptionPriority(sub({ lastUsed: TODAY }), TODAY)).toBe(0));
  it('norm caps at 1', () => expect(subscriptionPriority(sub({ amount: usd(100000), lastUsed: null, nextRenewal: '2027-06-01' }), TODAY)).toBeCloseTo(365 / 60, 6));
  it('never used counts as 365 days', () => expect(subscriptionPriority(sub({ lastUsed: null, nextRenewal: '2027-06-01' }), TODAY)).toBeCloseTo(0.155 * (365 / 60), 6));
});

describe('debtPriority', () => {
  it('ENFORCEABLE 90 days = 0.75', () => expect(debtPriority(debt(), res('ENFORCEABLE', 90))).toBeCloseTo(0.75, 6));
  it('ENFORCEABLE 12 days = 1.0', () => expect(debtPriority(debt(), res('ENFORCEABLE', 12))).toBeCloseTo(1.0, 6));
  it('TIME_BARRED = 0.15', () => expect(debtPriority(debt(), res('TIME_BARRED', -10))).toBeCloseTo(0.15, 6));
  it('UNKNOWN = 0.30', () => expect(debtPriority(debt(), res('UNKNOWN', null))).toBeCloseTo(0.3, 6));
  it.each([[30, 1.0], [31, 0.75], [90, 0.75], [91, 0.5], [0, 1.0]])('ENFORCEABLE %i days left -> %d', (n, out) =>
    expect(debtPriority(debt(), res('ENFORCEABLE', n))).toBeCloseTo(out, 6));
  it('INR scale: 50,000,000 minor 90 days = 0.75', () =>
    expect(debtPriority(debt({ amount: inr(50000000) }), res('ENFORCEABLE', 90))).toBeCloseTo(0.75, 6));
  it('amount caps at 1', () => expect(debtPriority(debt({ amount: usd(99999999) }), res('ENFORCEABLE', 200))).toBeCloseTo(1, 6));
});

describe('rankItems', () => {
  const items = [S({ id: 'a', lastUsed: TODAY }), S({ id: 'b' }), D({ id: 'c', accrualDate: '2015-01-01' }), D({ id: 'd' })];
  const order = (xs: PriorityItem[]) => rankItems(xs, TODAY, ALL).map((r) => r.item.id);
  it('sorts by score descending', () => {
    const scores = rankItems(items, TODAY, ALL).map((r) => r.score);
    expect([...scores].sort((x, y) => y - x)).toEqual(scores);
  });
  it('Netflix-like sub outranks used-today sub', () => expect(order([S({ id: 'a', lastUsed: TODAY }), S({ id: 'b' })])).toEqual(['b', 'a']));
  it('ties break by id ascending', () => expect(order([S({ id: 'z', lastUsed: TODAY }), S({ id: 'm', lastUsed: TODAY })])).toEqual(['m', 'z']));
  it('input order does not matter', () => expect(order([...items].reverse())).toEqual(order(items)));
  it('appending an item keeps the relative order of the others', () => {
    const extra = S({ id: 'e', amount: usd(5000), lastUsed: '2026-01-01' });
    const after = order([...items, extra]).filter((id) => id !== 'e');
    expect(after).toEqual(order(items));
  });
  it('appending an item does not change the others\' scores', () => {
    const before = rankItems(items, TODAY, ALL);
    const after = rankItems([...items, S({ id: 'e' })], TODAY, ALL);
    for (const r of before) expect(after.find((x) => x.item.id === r.item.id)?.score).toBe(r.score);
  });
  it('empty list -> empty', () => expect(order([])).toEqual([]));
});

describe('lanternReason', () => {
  const r = (i: PriorityItem) => lanternReason(i, TODAY, ALL);
  it('Netflix fixture', () => expect(r(S())).toBe('Unused 94 days, renews in 2 days, $186/yr.'));
  it('renews in 1 day', () => expect(r(S({ nextRenewal: '2026-12-02' }))).toBe('Unused 94 days, renews in 1 day, $186/yr.'));
  it('renews today', () => expect(r(S({ nextRenewal: TODAY }))).toBe('Unused 94 days, renews today, $186/yr.'));
  it('overdue', () => expect(r(S({ nextRenewal: '2026-11-20' }))).toBe('Unused 94 days, renewal overdue, $186/yr.'));
  it('enforceable debt', () => expect(r(D())).toBe('Enforceable. Limitation ends in 90 days. $5000 owed.'));
  it('time-barred debt', () => expect(r(D({ accrualDate: '2015-01-01' }))).toBe('Time-barred: a court case to collect this is likely barred. The debt may still exist.'));
  it('unknown debt', () => expect(r(D({ jurisdiction: 'XX' }))).toBe('No rule loaded for this jurisdiction. This app cannot advise you.'));
  it('never says "not legally required"', () => expect(r(D({ accrualDate: '2015-01-01' }))).not.toMatch(/not legally required/i));
});
