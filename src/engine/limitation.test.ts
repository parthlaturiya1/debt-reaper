import { describe, it, expect } from 'vitest';
import { evaluateDebt, verdictLabel, reaperScript } from './limitation';
import { RULES } from './rules';
import { debt, IN, CA, TX, ALL, TODAY } from './fixtures';

const ev = (d = debt(), today = TODAY, rules = ALL) => evaluateDebt(d, today, rules);

describe('evaluateDebt: expiry and boundary', () => {
  it('CA 4y from accrual: expiry 2027-03-01, ENFORCEABLE, 90 days', () => {
    const r = ev();
    expect(r.expiryDate).toBe('2027-03-01');
    expect(r.verdict).toBe('ENFORCEABLE');
    expect(r.daysRemaining).toBe(90);
    expect(r.rule?.id).toBe('US-CA-CCP337');
  });
  it('expiry day itself is ENFORCEABLE, 0 days', () => {
    const r = ev(debt({ accrualDate: '2022-12-01' }));
    expect(r.expiryDate).toBe('2026-12-01');
    expect(r.verdict).toBe('ENFORCEABLE');
    expect(r.daysRemaining).toBe(0);
  });
  it('day after expiry is TIME_BARRED, -1 days', () => {
    const r = ev(debt({ accrualDate: '2022-12-01' }), '2026-12-02');
    expect(r.verdict).toBe('TIME_BARRED');
    expect(r.daysRemaining).toBe(-1);
  });
  it('day before expiry is ENFORCEABLE, 1 day', () => {
    const r = ev(debt({ accrualDate: '2022-12-01' }), '2026-11-30');
    expect([r.verdict, r.daysRemaining]).toEqual(['ENFORCEABLE', 1]);
  });
  it('leap accrual: Feb 29 + 3y = Feb 28 (IN)', () => {
    expect(ev(debt({ accrualDate: '2024-02-29', jurisdiction: IN.id })).expiryDate).toBe('2027-02-28');
  });
  it('old debt is TIME_BARRED with negative days', () => {
    const r = ev(debt({ accrualDate: '2015-01-01' }));
    expect(r.verdict).toBe('TIME_BARRED');
    expect(r.daysRemaining).toBeLessThan(0);
  });
  it('TX 4 years', () => expect(ev(debt({ accrualDate: '2022-06-01', jurisdiction: TX.id })).expiryDate).toBe('2026-06-01'));
  it('daysRemaining sign matches verdict across a sweep', () => {
    for (let i = -5; i <= 5; i++) {
      const t = new Date(Date.UTC(2026, 11, 1 + i)).toISOString().slice(0, 10);
      const r = ev(debt({ accrualDate: '2022-12-01' }), t);
      expect(r.verdict === 'TIME_BARRED').toBe((r.daysRemaining as number) < 0);
    }
  });
});

describe('evaluateDebt: restart events', () => {
  it('IN payment before expiry restarts: expiry 2026-06-10, TIME_BARRED, -174', () => {
    const r = ev(debt({ accrualDate: '2022-01-15', lastPayment: '2023-06-10', jurisdiction: IN.id }));
    expect([r.expiryDate, r.verdict, r.daysRemaining]).toEqual(['2026-06-10', 'TIME_BARRED', -174]);
  });
  it('IN payment after expiry is ignored: expiry 2025-01-15, -685', () => {
    const r = ev(debt({ accrualDate: '2022-01-15', lastPayment: '2025-03-01', jurisdiction: IN.id }));
    expect([r.expiryDate, r.daysRemaining]).toEqual(['2025-01-15', -685]);
  });
  it('IN written ack after expiry is ignored', () => {
    expect(ev(debt({ accrualDate: '2022-01-15', lastWrittenAck: '2025-06-01', jurisdiction: IN.id })).expiryDate).toBe('2025-01-15');
  });
  it('CA payment is ignored (restartByPayment false)', () => {
    expect(ev(debt({ lastPayment: '2025-11-01' })).expiryDate).toBe('2027-03-01');
  });
  it('CA written ack after expiry still revives (onlyBeforeExpiry false)', () => {
    const r = ev(debt({ accrualDate: '2020-01-01', lastWrittenAck: '2025-06-01' }));
    expect([r.expiryDate, r.verdict]).toEqual(['2029-06-01', 'ENFORCEABLE']);
  });
  it('event before accrual is ignored', () => {
    expect(ev(debt({ lastWrittenAck: '2022-01-01' })).expiryDate).toBe('2027-03-01');
  });
  it('event after today is ignored', () => {
    expect(ev(debt({ accrualDate: '2020-01-01', lastWrittenAck: '2026-12-15' })).verdict).toBe('TIME_BARRED');
  });
  it("TX payment 'varies' counts (errs toward enforceable)", () => {
    expect(ev(debt({ accrualDate: '2020-01-01', lastPayment: '2025-01-01', jurisdiction: TX.id })).expiryDate).toBe('2029-01-01');
  });
  it('chain: later valid event wins over earlier one', () => {
    const r = ev(debt({ accrualDate: '2022-01-15', lastPayment: '2023-06-10', lastWrittenAck: '2024-01-10', jurisdiction: IN.id }));
    expect(r.expiryDate).toBe('2027-01-10');
  });
});

describe('evaluateDebt: UNKNOWN', () => {
  it('unknown jurisdiction -> UNKNOWN, null rule/expiry/days, no warning', () => {
    const r = ev(debt({ jurisdiction: 'XX-NOPE' }));
    expect(r).toEqual({ verdict: 'UNKNOWN', expiryDate: null, daysRemaining: null, rule: null, paymentWarning: false });
  });
  it('empty rule list -> UNKNOWN', () => expect(ev(debt(), TODAY, []).verdict).toBe('UNKNOWN'));
  it('never ENFORCEABLE for an unknown jurisdiction, even for a recent debt', () => {
    expect(ev(debt({ accrualDate: '2026-11-30', jurisdiction: 'ZZ' })).verdict).not.toBe('ENFORCEABLE');
  });
});

describe('paymentWarning', () => {
  it('IN, 14 days left -> true', () => expect(ev(debt({ accrualDate: '2023-12-15', jurisdiction: IN.id })).paymentWarning).toBe(true));
  it('IN, 30 days left -> true', () => expect(ev(debt({ accrualDate: '2023-12-31', jurisdiction: IN.id })).paymentWarning).toBe(true));
  it('IN, 31 days left -> false', () => expect(ev(debt({ accrualDate: '2024-01-01', jurisdiction: IN.id })).paymentWarning).toBe(false));
  it('IN, 0 days left -> false', () => expect(ev(debt({ accrualDate: '2023-12-01', jurisdiction: IN.id })).paymentWarning).toBe(false));
  it('IN, expired -> false', () => expect(ev(debt({ accrualDate: '2023-11-01', jurisdiction: IN.id })).paymentWarning).toBe(false));
  it('CA (payment false), in window -> false', () => expect(ev(debt({ accrualDate: '2022-12-15' })).paymentWarning).toBe(false));
  it("TX ('varies'), in window -> true", () => expect(ev(debt({ accrualDate: '2022-12-15', jurisdiction: TX.id })).paymentWarning).toBe(true));
});

describe('wording and script', () => {
  const barred = () => ev(debt({ accrualDate: '2015-01-01' }));
  const barredIN = () => ev(debt({ accrualDate: '2015-01-01', jurisdiction: IN.id }));
  const FORBIDDEN = /I owe|I will pay|acknowledge|admit|agree|promise|not legally required|do not have to pay/i;

  it('TIME_BARRED label is the approved sentence', () => {
    expect(verdictLabel(barred())).toBe('Time-barred: a court case to collect this is likely barred. The debt may still exist.');
  });
  it('UNKNOWN label says the app cannot advise', () => {
    expect(verdictLabel(ev(debt({ jurisdiction: 'XX' })))).toBe('No rule loaded for this jurisdiction -- this app cannot advise you.');
  });
  it('no label ever says "not legally required"', () => {
    for (const r of [barred(), ev(), ev(debt({ jurisdiction: 'XX' }))]) expect(verdictLabel(r)).not.toMatch(/not legally required|do not have to pay/i);
  });
  it('ENFORCEABLE label does not say time-barred', () => expect(verdictLabel(ev())).not.toMatch(/^Time-barred/));
  it('script names the rule label (IN)', () => {
    expect(reaperScript(barredIN())).toBe('This debt appears to be time-barred under India: Limitation Act 1963, Art. 19 (money lent).');
  });
  it('IN script has no cease-contact line', () => expect(reaperScript(barredIN())).not.toMatch(/cease/i));
  it('CA script has the cease-contact line', () => expect(reaperScript(barred())).toMatch(/Please cease contact about it\.$/));
  it('scripts never admit the debt or promise payment', () => {
    for (const r of [barred(), barredIN()]) expect(reaperScript(r)).not.toMatch(FORBIDDEN);
  });
  it('script is null when ENFORCEABLE', () => expect(reaperScript(ev())).toBeNull());
  it('script is null when UNKNOWN', () => expect(reaperScript(ev(debt({ jurisdiction: 'XX' })))).toBeNull());
});

describe('rule set (data)', () => {
  it('has IN, CA, TX with the cited years', () => {
    expect(RULES.map((r) => [r.id, r.years])).toEqual([['IN-1963-ART19', 3], ['US-CA-CCP337', 4], ['US-TX-CPRC16004', 4]]);
  });
  it('every rule has a sourceNote and is illustrative', () => {
    for (const r of RULES) { expect(r.sourceNote.length).toBeGreaterThan(40); expect(r.illustrative).toBe(true); }
  });
  it('ids are unique', () => expect(new Set(RULES.map((r) => r.id)).size).toBe(RULES.length));
  it('unverified details are marked UNVERIFIED', () => {
    for (const r of RULES) expect(r.sourceNote).toMatch(/UNVERIFIED/);
  });
  it('India rule: restart only before expiry; CA payment does not restart', () => {
    expect(IN.restartOnlyBeforeExpiry).toBe(true);
    expect(CA.restartByPayment).toBe(false);
  });
});
