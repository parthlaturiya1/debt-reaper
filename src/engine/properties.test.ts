import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { annualCost, ghostOpacity } from './renewal';
import { evaluateDebt } from './limitation';
import { rankItems } from './priority';
import type { Cycle, PriorityItem } from './types';
import { sub, debt, ALL, TODAY } from './fixtures';

const cycle = fc.constantFrom<Cycle>('weekly', 'monthly', 'quarterly', 'yearly');
const minor = fc.integer({ min: 0, max: 1_000_000 });
const dayStr = (n: number) => new Date(Date.UTC(2015, 0, 1) + n * 86400000).toISOString().slice(0, 10);
const dayArb = fc.integer({ min: 0, max: 4000 }).map(dayStr);
const ruleId = fc.constantFrom(...ALL.map((r) => r.id));
const withAmt = (m: number, c: Cycle) => sub({ amount: { minor: m, currency: 'USD' }, cycle: c });

describe('properties', () => {
  it('annualization is linear in amount and monotonic', () => {
    fc.assert(fc.property(minor, minor, cycle, (a, b, c) => {
      expect(annualCost(withAmt(a + b, c))).toBe(annualCost(withAmt(a, c)) + annualCost(withAmt(b, c)));
      expect(annualCost(withAmt(a + b, c))).toBeGreaterThanOrEqual(annualCost(withAmt(a, c)));
    }));
  });
  it('sum of annualCost is order independent', () => {
    fc.assert(fc.property(fc.array(fc.tuple(minor, cycle), { maxLength: 12 }), (xs) => {
      const total = (l: typeof xs) => l.reduce((t, [m, c]) => t + annualCost(withAmt(m, c)), 0);
      expect(total([...xs].reverse())).toBe(total(xs));
    }));
  });
  it('ghost opacity is monotonic in days since last use (strict between 60 and 365)', () => {
    fc.assert(fc.property(fc.integer({ min: 0, max: 800 }), fc.integer({ min: 0, max: 800 }), (a, b) => {
      const [lo, hi] = a <= b ? [a, b] : [b, a];
      const at = (d: number) => ghostOpacity(sub({ lastUsed: dayStr(4000 - d) }), dayStr(4000));
      expect(at(hi)).toBeGreaterThanOrEqual(at(lo));
      if (lo >= 60 && hi < 365 && hi > lo) expect(at(hi)).toBeGreaterThan(at(lo));
    }));
  });
  it('later activity never makes a debt more time-barred', () => {
    fc.assert(fc.property(dayArb, dayArb, ruleId, fc.boolean(), (accrual, event, id, asPayment) => {
      const base = debt({ accrualDate: accrual, jurisdiction: id });
      const withEvent = debt({ accrualDate: accrual, jurisdiction: id, ...(asPayment ? { lastPayment: event } : { lastWrittenAck: event }) });
      const a = evaluateDebt(base, TODAY, ALL);
      const b = evaluateDebt(withEvent, TODAY, ALL);
      expect(b.daysRemaining as number).toBeGreaterThanOrEqual(a.daysRemaining as number);
      const c = evaluateDebt(debt({ accrualDate: accrual, jurisdiction: id }), TODAY, ALL);
      const later = evaluateDebt(debt({ accrualDate: dayStr(4001 + 1), jurisdiction: id }), TODAY, ALL);
      expect(later.daysRemaining as number).toBeGreaterThanOrEqual(c.daysRemaining as number);
    }));
  });
  it('priority is a total order that is stable under append', () => {
    const item = fc.record({ id: fc.string({ minLength: 1, maxLength: 4 }), m: minor, used: dayArb }).map(({ id, m, used }): PriorityItem => {
      const s = sub({ id, amount: { minor: m, currency: 'USD' }, lastUsed: used });
      return { kind: 'subscription', id, subscription: s };
    });
    fc.assert(fc.property(fc.uniqueArray(item, { selector: (i) => i.id, maxLength: 8 }), item, (xs, extra) => {
      fc.pre(!xs.some((x) => x.id === extra.id));
      const ids = (l: PriorityItem[]) => rankItems(l, TODAY, ALL).map((r) => r.item.id);
      const before = ids(xs);
      const after = ids([...xs, extra]).filter((i) => i !== extra.id);
      expect(after).toEqual(before);
    }));
  });
  it('JSON round trip preserves engine outputs', () => {
    fc.assert(fc.property(dayArb, dayArb, ruleId, minor, cycle, (accrual, used, id, m, c) => {
      const d = debt({ accrualDate: accrual, jurisdiction: id });
      const s = sub({ amount: { minor: m, currency: 'USD' }, cycle: c, lastUsed: used });
      const rt = <T,>(x: T): T => JSON.parse(JSON.stringify(x));
      expect(evaluateDebt(rt(d), TODAY, rt(ALL))).toEqual(evaluateDebt(d, TODAY, ALL));
      expect(annualCost(rt(s))).toBe(annualCost(s));
      expect(ghostOpacity(rt(s), TODAY)).toBe(ghostOpacity(s, TODAY));
    }));
  });
});
