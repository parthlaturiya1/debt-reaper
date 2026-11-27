// Limitation (time-bar) engine. Spec: docs/formulas.md section 3. Not legal advice; rules are illustrative.
import type { Debt, JurisdictionRule, LimitationResult } from './types';
import { addYears, diffDays } from './dates';
import { PAYMENT_WARNING_DAYS } from './config';

const counts = (flag: boolean | 'varies') => flag === true || flag === 'varies';

export function evaluateDebt(d: Debt, today: string, rules: JurisdictionRule[]): LimitationResult {
  const rule = rules.find((r) => r.id === d.jurisdiction) ?? null;
  if (!rule) return { verdict: 'UNKNOWN', expiryDate: null, daysRemaining: null, rule: null, paymentWarning: false };

  const events: string[] = [];
  if (d.lastPayment && counts(rule.restartByPayment)) events.push(d.lastPayment);
  if (d.lastWrittenAck && counts(rule.restartByWrittenAck)) events.push(d.lastWrittenAck);
  // ISO day strings sort chronologically. Oldest first.
  events.sort();

  let expiry = addYears(d.accrualDate, rule.years);
  for (const e of events) {
    if (e < d.accrualDate || e > today) continue;
    if (counts(rule.restartOnlyBeforeExpiry) && e > expiry) continue;
    expiry = addYears(e, rule.years);
  }

  const daysRemaining = diffDays(expiry, today);
  const paymentWarning = daysRemaining > 0 && daysRemaining <= PAYMENT_WARNING_DAYS && rule.restartByPayment !== false;
  return {
    verdict: daysRemaining < 0 ? 'TIME_BARRED' : 'ENFORCEABLE',
    expiryDate: expiry,
    daysRemaining,
    rule,
    paymentWarning,
  };
}

const BARRED_TEXT = 'Time-barred: a court case to collect this is likely barred. The debt may still exist.';

export function verdictLabel(r: LimitationResult): string {
  if (r.verdict === 'TIME_BARRED') return BARRED_TEXT;
  if (r.verdict === 'UNKNOWN') return 'No rule loaded for this jurisdiction -- this app cannot advise you.';
  const n = r.daysRemaining as number;
  return `Enforceable. Limitation ends ${n === 0 ? 'today' : n === 1 ? 'in 1 day' : `in ${n} days`}.`;
}

export function reaperScript(r: LimitationResult): string | null {
  if (r.verdict !== 'TIME_BARRED' || !r.rule) return null;
  return `This debt appears to be time-barred under ${r.rule.label}.${r.rule.ceaseContactApplies ? ' Please cease contact about it.' : ''}`;
}
