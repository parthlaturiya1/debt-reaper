import { describe, expect, it } from 'vitest';
import { evaluateDebtTool, listRulesTool, rankPrioritiesTool, subscriptionCostsTool } from '../../scripts/mcp/tools';

describe('evaluate_debt', () => {
  const friend = { accrualDate: '2023-12-15', jurisdiction: 'IN-1963-ART19' };
  it('Friend loan is time-barred on 2026-12-25', () => {
    const r = evaluateDebtTool({ ...friend, today: '2026-12-25' }) as any;
    expect(r.verdict).toBe('TIME_BARRED');
    expect(r.expiryDate).toBe('2026-12-15');
    expect(r.daysRemaining).toBe(-10);
    expect(r.rule.sourceNote).toContain('Art. 19');
  });
  it('same debt is enforceable before expiry, with payment warning', () => {
    const r = evaluateDebtTool({ ...friend, today: '2026-12-01' }) as any;
    expect(r.verdict).toBe('ENFORCEABLE');
    expect(r.daysRemaining).toBe(14);
    expect(r.paymentWarning).toBe(true);
  });
  it('unknown jurisdiction says UNKNOWN and cannot advise', () => {
    const r = evaluateDebtTool({ accrualDate: '2024-05-10', jurisdiction: 'US-NY-UNLOADED' }) as any;
    expect(r.verdict).toBe('UNKNOWN');
    expect(r.cannotAdvise).toBe(true);
    expect(r.message).toContain('US-NY-UNLOADED');
    expect(r.message).toContain('IN-1963-ART19');
  });
  it('rejects bad dates and bad money', () => {
    expect(() => evaluateDebtTool({ ...friend, accrualDate: '2023-02-30' })).toThrow(/real YYYY-MM-DD/);
    expect(() => evaluateDebtTool({ ...friend, amount: { minor: 1.5, currency: 'usd' } })).toThrow();
  });
});

describe('subscription_costs', () => {
  it('matches the Netflix demo numbers', () => {
    const r = subscriptionCostsTool({
      amount: { minor: 1550, currency: 'USD' }, cycle: 'monthly', nextRenewal: '2026-12-03', lastUsed: '2026-08-29', today: '2026-12-01',
    });
    expect(r.annualCost).toEqual({ minor: 18600, currency: 'USD' });
    expect(r.daysUntilRenewal).toBe(2);
    expect(r.ghostOpacity).toBeGreaterThan(0);
  });
  it('rejects an unknown cycle', () => {
    expect(() => subscriptionCostsTool({ amount: { minor: 1, currency: 'USD' }, cycle: 'daily' as any, nextRenewal: '2026-12-03' })).toThrow();
  });
});

describe('rank_priorities', () => {
  it('ranks demo-data.csv with Netflix first', () => {
    const r = rankPrioritiesTool({});
    expect(r.source).toBe('demo-data.csv');
    expect(r.ranked).toHaveLength(14);
    expect(r.ranked[0]).toMatchObject({ rank: 1, id: 'sub-netflix', reason: 'Unused 94 days, renews in 2 days, $186/yr.' });
  });
  it('ranks given items and rejects duplicate ids', () => {
    const debts = [{ id: 'a', accrualDate: '2023-12-15', jurisdiction: 'IN-1963-ART19', amount: { minor: 100000, currency: 'INR' } }];
    expect(rankPrioritiesTool({ debts, today: '2026-12-25' }).ranked[0]?.reason).toContain('Time-barred');
    expect(() => rankPrioritiesTool({ debts: [...debts, ...debts] })).toThrow(/duplicate id/);
  });
});

describe('list_rules', () => {
  it('lists the 3 rules from the engine', () => {
    expect(listRulesTool().rules.map((r) => r.id)).toEqual(['IN-1963-ART19', 'US-CA-CCP337', 'US-TX-CPRC16004']);
  });
});
