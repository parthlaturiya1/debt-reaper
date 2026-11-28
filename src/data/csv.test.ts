import { describe, it, expect } from 'vitest';
import { parseCsv, importCsv, exportCsv, toCsv, CSV_HEADER } from './csv';
import demoCsv from '../../demo-data.csv?raw';
import { evaluateDebt } from '../engine/limitation';
import { annualCost, daysSinceLastUse, daysUntilRenewal } from '../engine/renewal';
import { rankItems } from '../engine/priority';
import { RULES } from '../engine/rules';
import { DEMO_TODAY } from '../engine/config';

const HEAD = CSV_HEADER.join(',');

describe('parseCsv', () => {
  it('splits plain rows, \\n and \\r\\n', () => {
    expect(parseCsv('a,b\r\nc,d\n').map((r) => r.fields)).toEqual([['a', 'b'], ['c', 'd']]);
  });
  it('handles quoted comma, doubled quote and line break', () => {
    expect(parseCsv('"x, y","say ""hi""","l1\nl2"\n')[0]?.fields).toEqual(['x, y', 'say "hi"', 'l1\nl2']);
  });
  it('skips blank lines and keeps real line numbers', () => {
    expect(parseCsv('a\n\n"b\nc"\n\nd\n').map((r) => [r.line, r.fields[0]])).toEqual([[1, 'a'], [3, 'b\nc'], [6, 'd']]);
  });
  it('keeps empty fields', () => expect(parseCsv('a,,c,\n')[0]?.fields).toEqual(['a', '', 'c', '']));
  it('last row without newline', () => expect(parseCsv('a,b')[0]?.fields).toEqual(['a', 'b']));
  it('throws on an unterminated quote', () => expect(() => parseCsv('"abc')).toThrow(/Unterminated/));
  it('toCsv quotes only when needed', () => expect(toCsv([['a', 'b,c', 'd"e']])).toBe('a,"b,c","d""e"\n'));
});

describe('importCsv validation', () => {
  const row = (s: string) => importCsv(`${HEAD}\n${s}\n`);
  it('reports bad rows with line numbers and keeps good ones', () => {
    const r = importCsv(`${HEAD}\nsubscription,a,A,100,USD,monthly,2026-12-03,,,,,\nsubscription,b,B,-5,USD,monthly,2026-12-03,,,,,\nsubscription,c,C,100,usd,monthly,2026-12-03,,,,,\nsubscription,d,D,100,USD,daily,2026-12-03,,,,,\nsubscription,e,E,100,USD,monthly,2026-02-30,,,,,\nsubscription,f,F,1.5,USD,monthly,2026-12-03,,,,,\nthing,g,G,1,USD,,,,,,,\n`);
    expect(r.subscriptions.map((s) => s.id)).toEqual(['a']);
    expect(r.errors.map((e) => e.line)).toEqual([3, 4, 5, 6, 7, 8]);
  });
  it('rejects a duplicate id', () => {
    const r = importCsv(`${HEAD}\nsubscription,a,A,1,USD,monthly,2026-12-03,,,,,\nsubscription,a,A2,1,USD,monthly,2026-12-03,,,,,\n`);
    expect([r.subscriptions.length, r.errors[0]?.line]).toEqual([1, 3]);
  });
  it('unknown jurisdiction is accepted', () => expect(row('debt,d,D,1,USD,,,,2020-01-01,,,ZZ').debts[0]?.jurisdiction).toBe('ZZ'));
  it('empty last_used means never used', () => expect(row('subscription,a,A,1,USD,weekly,2026-12-03,,,,,').subscriptions[0]?.lastUsed).toBeNull());
  it('ignores unknown columns', () => {
    const r = importCsv('kind,id,name,amount_minor,currency,cycle,next_renewal,extra\nsubscription,a,A,1,USD,weekly,2026-12-03,zzz\n');
    expect(r.errors).toEqual([]);
    expect(r.subscriptions.length).toBe(1);
  });
  it('missing header columns -> one error', () => expect(importCsv('foo,bar\n1,2\n').errors.length).toBe(1));
  it('empty file -> error', () => expect(importCsv('').errors.length).toBe(1));
});

describe('demo-data.csv', () => {
  const data = importCsv(demoCsv);
  const results = Object.fromEntries(data.debts.map((d) => [d.id, evaluateDebt(d, DEMO_TODAY, RULES)]));

  it('loads 9 subscriptions and 5 debts with no errors', () => {
    expect(data.errors).toEqual([]);
    expect([data.subscriptions.length, data.debts.length]).toEqual([9, 5]);
  });
  it('round-trips through exportCsv', () => {
    expect(importCsv(exportCsv(data.subscriptions, data.debts))).toEqual(data);
  });
  it('Netflix: unused 94 days, renews in 2, $186/yr', () => {
    const n = data.subscriptions.find((s) => s.id === 'sub-netflix');
    expect(n).toBeDefined();
    if (!n) return;
    expect([daysSinceLastUse(n, DEMO_TODAY), daysUntilRenewal(n, DEMO_TODAY), annualCost(n)]).toEqual([94, 2, 18600]);
  });
  it('debts cover ENFORCEABLE, TIME_BARRED and UNKNOWN', () => {
    const verdicts = new Set(Object.values(results).map((r) => r.verdict));
    expect([...verdicts].sort()).toEqual(['ENFORCEABLE', 'TIME_BARRED', 'UNKNOWN']);
    expect(results['debt-card']?.verdict).toBe('ENFORCEABLE');
    expect(results['debt-store']?.verdict).toBe('TIME_BARRED');
    expect(results['debt-medical']?.verdict).toBe('UNKNOWN');
  });
  it('one debt is within 30 days of expiry with a payment warning (restart by payment)', () => {
    const r = results['debt-loan'];
    expect([r?.verdict, r?.daysRemaining, r?.paymentWarning, r?.rule?.restartByPayment]).toEqual(['ENFORCEABLE', 14, true, true]);
  });
  it('payment before expiry restarts India debt, which is still time-barred', () => {
    expect([results['debt-old-loan']?.verdict, results['debt-old-loan']?.expiryDate]).toEqual(['TIME_BARRED', '2026-06-10']);
  });
  it('ranks all 14 items, sorted by score', () => {
    const items = [
      ...data.subscriptions.map((s) => ({ kind: 'subscription' as const, id: s.id, subscription: s })),
      ...data.debts.map((d) => ({ kind: 'debt' as const, id: d.id, debt: d })),
    ];
    const ranked = rankItems(items, DEMO_TODAY, RULES);
    expect(ranked.length).toBe(14);
    expect(ranked[0]?.score).toBeGreaterThanOrEqual(ranked[1]?.score ?? 0);
  });
});
