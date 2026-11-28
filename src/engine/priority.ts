// Lantern priority. Spec: docs/formulas.md sections 2.10, 3.4, 4. Fixed reference constants: one item never changes another's score.
import type { Debt, JurisdictionRule, LimitationResult, Money, PriorityItem, RankedItem, Subscription } from './types';
import { annualCost, daysSinceLastUse, daysUntilRenewal, urgencyMultiplier } from './renewal';
import { evaluateDebt, verdictLabel } from './limitation';
import { DEBT_REF_MINOR, RISK_WEIGHT, SUB_ANNUAL_REF_MINOR, USE_DAYS_CAP, refFor } from './config';

export function subscriptionPriority(s: Subscription, today: string): number {
  const norm = Math.min(1, annualCost(s) / refFor(SUB_ANNUAL_REF_MINOR, s.amount.currency));
  const useFactor = Math.min(daysSinceLastUse(s, today), USE_DAYS_CAP) / 60;
  return norm * useFactor * urgencyMultiplier(daysUntilRenewal(s, today));
}

export function debtPriority(d: Debt, r: LimitationResult): number {
  const norm = Math.min(1, d.amount.minor / refFor(DEBT_REF_MINOR, d.amount.currency));
  let prox = 1.0;
  if (r.verdict === 'ENFORCEABLE' && r.daysRemaining !== null) {
    prox = r.daysRemaining <= 30 ? 2.0 : r.daysRemaining <= 90 ? 1.5 : 1.0;
  }
  return norm * RISK_WEIGHT[r.verdict] * prox;
}

function scoreOf(i: PriorityItem, today: string, rules: JurisdictionRule[]): number {
  return i.kind === 'subscription'
    ? subscriptionPriority(i.subscription, today)
    : debtPriority(i.debt, evaluateDebt(i.debt, today, rules));
}

const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0); // UTF-16 code unit order

export function rankItems(items: PriorityItem[], today: string, rules: JurisdictionRule[]): RankedItem[] {
  return items
    .map((item) => ({ item, score: scoreOf(item, today, rules) }))
    .sort((a, b) =>
      b.score - a.score ||
      cmp(a.item.id, b.item.id) ||
      (a.item.kind === b.item.kind ? 0 : a.item.kind === 'subscription' ? -1 : 1));
}

export function formatMoney(m: Money): string {
  const whole = m.minor % 100 === 0;
  const num = whole ? String(m.minor / 100) : (m.minor / 100).toFixed(2);
  if (m.currency === 'USD') return `$${num}`;
  if (m.currency === 'INR') return `\u20B9${num}`;
  return `${m.currency} ${num}`;
}

const inDays = (n: number) => (n === 1 ? '1 day' : `${n} days`);

export function lanternReason(i: PriorityItem, today: string, rules: JurisdictionRule[]): string {
  if (i.kind === 'subscription') {
    const s = i.subscription;
    const n = daysUntilRenewal(s, today);
    const when = n < 0 ? 'renewal overdue' : n === 0 ? 'renews today' : `renews in ${inDays(n)}`;
    return `Unused ${daysSinceLastUse(s, today)} days, ${when}, ${formatMoney({ minor: annualCost(s), currency: s.amount.currency })}/yr.`;
  }
  const r = evaluateDebt(i.debt, today, rules);
  if (r.verdict === 'ENFORCEABLE') {
    const n = r.daysRemaining as number;
    return `Enforceable. Limitation ends ${n === 0 ? 'today' : `in ${inDays(n)}`}. ${formatMoney(i.debt.amount)} owed.`;
  }
  if (r.verdict === 'TIME_BARRED') return verdictLabel(r);
  return 'No rule loaded for this jurisdiction. This app cannot advise you.';
}
