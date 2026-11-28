// Debt Reaper Crew: the only new logic. Pure: reads nothing, never the clock, no network.
// Everything numeric comes from the existing tools (scripts/mcp/tools.ts), which call src/engine.
import { importCsv } from '../../src/data/csv';
import { evaluateDebtTool, rankPrioritiesTool, subscriptionCostsTool } from '../../scripts/mcp/tools';

export const DEBT_WARN_DAYS = 30;
export const RENEWAL_WARN_DAYS = 3;
export const NOT_LEGAL_ADVICE =
  'Not legal advice. Illustrative rules, some UNVERIFIED. Check with a qualified person before you act.';

export type AlertKind = 'limitation_ending' | 'renewal_soon';
export interface Alert { kind: AlertKind; id: string; name: string; days: number; date: string; text: string }
export interface Row {
  rank: number; kind: 'subscription' | 'debt'; id: string; name: string; score: number; reason: string;
  amount: { minor: number; currency: string };
  verdict?: string; daysRemaining?: number | null; expiryDate?: string | null; paymentWarning?: boolean;
  annualMinor?: number; daysUntilRenewal?: number;
}
export interface Report {
  today: string; source: string; disclaimer: string; errors: string[];
  counts: { subscriptions: number; debts: number; alerts: number };
  annualSubscriptionMinor: Record<string, number>; // per currency, never summed across currencies
  alerts: Alert[]; ranked: Row[];
}

const plural = (n: number) => (n === 1 ? '1 day' : `${n} days`);

export function buildReport(csvText: string, today: string, source = 'local csv'): Report {
  const imp = importCsv(csvText);
  const errors = imp.errors.map((e) => `line ${e.line}: ${e.message}`);
  const names = new Map<string, string>([
    ...imp.subscriptions.map((s) => [s.id, s.name] as [string, string]),
    ...imp.debts.map((d) => [d.id, d.label] as [string, string]),
  ]);
  const ranking = rankPrioritiesTool({ today, subscriptions: imp.subscriptions, debts: imp.debts });
  const alerts: Alert[] = [];
  const annual: Record<string, number> = {};
  const byId = new Map<string, Row>();

  for (const s of imp.subscriptions) {
    const c = subscriptionCostsTool({ ...s, today });
    annual[c.annualCost.currency] = (annual[c.annualCost.currency] ?? 0) + c.annualCost.minor;
    byId.set(s.id, {
      rank: 0, kind: 'subscription', id: s.id, name: s.name, score: 0, reason: '', amount: s.amount,
      annualMinor: c.annualCost.minor, daysUntilRenewal: c.daysUntilRenewal,
    });
    if (c.daysUntilRenewal >= 0 && c.daysUntilRenewal <= RENEWAL_WARN_DAYS) {
      alerts.push({
        kind: 'renewal_soon', id: s.id, name: s.name, days: c.daysUntilRenewal, date: s.nextRenewal,
        text: `${s.name} renews ${c.daysUntilRenewal === 0 ? 'today' : `in ${plural(c.daysUntilRenewal)}`}.`,
      });
    }
  }
  for (const d of imp.debts) {
    const v = evaluateDebtTool({ ...d, today });
    const days = 'daysRemaining' in v ? v.daysRemaining : null;
    byId.set(d.id, {
      rank: 0, kind: 'debt', id: d.id, name: d.label, score: 0, reason: '', amount: d.amount,
      verdict: v.verdict, daysRemaining: days ?? null, expiryDate: 'expiryDate' in v ? v.expiryDate : null,
      paymentWarning: 'paymentWarning' in v ? v.paymentWarning : false,
    });
    if (v.verdict === 'ENFORCEABLE' && days !== null && days !== undefined && days >= 0 && days <= DEBT_WARN_DAYS) {
      alerts.push({
        kind: 'limitation_ending', id: d.id, name: d.label, days, date: String(v.expiryDate),
        text: `${d.label}: limitation ends ${days === 0 ? 'today' : `in ${plural(days)}`} (${v.expiryDate}). `
          + 'Check whether paying or signing anything restarts the clock before you do either.',
      });
    }
  }
  alerts.sort((a, b) => a.days - b.days || (a.id < b.id ? -1 : 1));

  const ranked = ranking.ranked.map((r) => {
    const row = byId.get(r.id) as Row;
    return { ...row, rank: r.rank, score: r.score, reason: r.reason, name: names.get(r.id) ?? r.id };
  });
  return {
    today, source, disclaimer: NOT_LEGAL_ADVICE, errors,
    counts: { subscriptions: imp.subscriptions.length, debts: imp.debts.length, alerts: alerts.length },
    annualSubscriptionMinor: annual, alerts, ranked,
  };
}

export function renderText(r: Report): string {
  const money = (m: { minor: number; currency: string }) => `${(m.minor / 100).toFixed(2)} ${m.currency}`;
  const lines = [`Debt Reaper weekly watch, ${r.today} (${r.source})`, r.disclaimer, ''];
  if (r.errors.length) lines.push(`CSV problems: ${r.errors.join('; ')}`, '');
  lines.push(r.alerts.length ? 'ALERTS' : 'No alerts.');
  for (const a of r.alerts) lines.push(`  ! ${a.text}`);
  lines.push('', 'DEAL WITH FIRST');
  for (const x of r.ranked.slice(0, 5)) lines.push(`  ${x.rank}. ${x.name} (${money(x.amount)}) score ${x.score.toFixed(2)}. ${x.reason}`);
  lines.push('', 'SUBSCRIPTIONS PER YEAR: ' + Object.entries(r.annualSubscriptionMinor).map(([c, m]) => `${(m / 100).toFixed(2)} ${c}`).join(', '));
  return lines.join('\n');
}
