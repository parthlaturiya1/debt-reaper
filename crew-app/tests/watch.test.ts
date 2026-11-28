import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DEBT_WARN_DAYS, NOT_LEGAL_ADVICE, RENEWAL_WARN_DAYS, buildReport, renderText } from '../src/watch';
import { resolveCsv } from '../src/io';

const HEAD = 'kind,id,name,amount_minor,currency,cycle,next_renewal,last_used,accrual_date,last_payment,last_written_ack,jurisdiction\n';
const sub = (id: string, renewal: string) => `subscription,${id},${id},1000,USD,monthly,${renewal},2026-01-01,,,,\n`;
const debt = (id: string, accrual: string, rule = 'US-CA-CCP337') => `debt,${id},${id},100000,USD,,,,${accrual},,,${rule}\n`;
const TODAY = '2026-12-01';

describe('alerts', () => {
  it('warns on a renewal 3 days away but not 4, and not one already past', () => {
    const r = buildReport(HEAD + sub('a', '2026-12-04') + sub('b', '2026-12-05') + sub('c', '2026-11-30'), TODAY);
    expect(RENEWAL_WARN_DAYS).toBe(3);
    expect(r.alerts.map((a) => a.id)).toEqual(['a']);
    expect(r.alerts[0]).toMatchObject({ kind: 'renewal_soon', days: 3 });
  });
  it('warns on a limitation ending in 30 days but not 31', () => {
    // CCP337 is 4 years: accrual 2022-12-31 ends 2026-12-31 (30 days); 2023-01-01 ends 2027-01-01 (31 days).
    const r = buildReport(HEAD + debt('d30', '2022-12-31') + debt('d31', '2023-01-01'), TODAY);
    expect(DEBT_WARN_DAYS).toBe(30);
    expect(r.alerts.map((a) => a.id)).toEqual(['d30']);
    expect(r.alerts[0]).toMatchObject({ kind: 'limitation_ending', days: 30, date: '2026-12-31' });
  });
  it('does not warn for time-barred or unknown-rule debts', () => {
    const r = buildReport(HEAD + debt('old', '2015-01-01') + debt('odd', '2026-01-01', 'XX-NOPE'), TODAY);
    expect(r.alerts).toEqual([]);
    expect(r.ranked.find((x) => x.id === 'odd')?.verdict).toBe('UNKNOWN');
  });
  it('orders alerts by days left, soonest first', () => {
    const r = buildReport(HEAD + debt('late', '2022-12-31') + sub('soon', '2026-12-02'), TODAY);
    expect(r.alerts.map((a) => a.id)).toEqual(['soon', 'late']);
  });
});

describe('report', () => {
  it('keeps currencies apart and always carries the disclaimer', () => {
    const r = buildReport(HEAD + sub('u', '2027-06-01') + 'subscription,i,i,100,INR,yearly,2027-06-01,2026-01-01,,,,\n', TODAY);
    expect(r.annualSubscriptionMinor).toEqual({ USD: 12000, INR: 100 });
    expect(r.disclaimer).toBe(NOT_LEGAL_ADVICE);
    expect(renderText(r)).toContain('Not legal advice');
  });
  it('reports bad CSV rows instead of throwing', () => {
    const r = buildReport(HEAD + 'subscription,x,x,notanumber,USD,monthly,2026-12-02,,,,,\n', TODAY);
    expect(r.errors.length).toBeGreaterThan(0);
    expect(r.ranked).toEqual([]);
  });
  it('ranks the same as the MCP rank_priorities over demo-data.csv', () => {
    const r = buildReport(readFileSync('demo-data.csv', 'utf8'), TODAY);
    expect(r.ranked.map((x) => x.rank)).toEqual(r.ranked.map((_, i) => i + 1));
    expect(r.ranked[0]?.id).toBe('sub-netflix');
    expect(r.alerts.map((a) => a.id)).toEqual(['sub-netflix', 'debt-loan']);
  });
});

describe('local only', () => {
  it('refuses a non-csv path', () => { expect(() => resolveCsv('secrets.txt')).toThrow(/csv/); });
  it('imports no network module', () => {
    for (const dir of ['src', 'scripts', 'mcp']) {
      for (const f of readdirSync(`crew-app/${dir}`).filter((n) => /\.(ts|mjs|py)$/.test(n))) {
        expect(readFileSync(`crew-app/${dir}/${f}`, 'utf8'), f).not.toMatch(/\bfetch\(|node:https?|node:net|XMLHttpRequest|WebSocket/);
      }
    }
  });
});
