// Dev-only MCP tool handlers. Read-only, no network, no writes. All logic comes from src/engine; nothing is copied here.
import { readFileSync } from 'node:fs';
import { z } from 'zod';
import { DEMO_TODAY } from '../../src/engine/config';
import { parseDay } from '../../src/engine/dates';
import { evaluateDebt, verdictLabel, reaperScript } from '../../src/engine/limitation';
import { lanternReason, rankItems } from '../../src/engine/priority';
import { annualCost, daysUntilRenewal, ghostOpacity } from '../../src/engine/renewal';
import { RULES } from '../../src/engine/rules';
import type { Debt, PriorityItem, Subscription } from '../../src/engine/types';
import { importCsv } from '../../src/data/csv';

const day = z.string().refine((s) => { try { parseDay(s); return true; } catch { return false; } }, 'must be a real YYYY-MM-DD day');
const money = z.object({ minor: z.number().int().nonnegative(), currency: z.string().regex(/^[A-Z]{3}$/, '3 uppercase letters, e.g. USD') });
const today = day.optional().describe(`YYYY-MM-DD. Defaults to the demo date ${DEMO_TODAY}. The engines never read the clock.`);

export const debtShape = {
  id: z.string().min(1).default('debt'),
  label: z.string().default('debt'),
  amount: money.default({ minor: 0, currency: 'USD' }),
  accrualDate: day.describe('Day the debt began (clock start)'),
  lastPayment: day.nullable().default(null),
  lastWrittenAck: day.nullable().default(null),
  jurisdiction: z.string().min(1).describe('Rule id, see list_rules'),
  today,
};
export const subShape = {
  id: z.string().min(1).default('sub'),
  name: z.string().default('subscription'),
  amount: money,
  cycle: z.enum(['weekly', 'monthly', 'quarterly', 'yearly']),
  nextRenewal: day,
  lastUsed: day.nullable().default(null).describe('null = never used'),
  today,
};
const subItem = z.object(subShape).omit({ today: true });
const debtItem = z.object(debtShape).omit({ today: true });
export const rankShape = {
  today,
  subscriptions: z.array(subItem).optional(),
  debts: z.array(debtItem).optional(),
};

export function evaluateDebtTool(raw: z.input<z.ZodObject<typeof debtShape>>) {
  const a = z.object(debtShape).parse(raw);
  const { today: t, ...rest } = a;
  const now = t ?? DEMO_TODAY;
  const debt: Debt = rest;
  const r = evaluateDebt(debt, now, RULES);
  if (r.verdict === 'UNKNOWN') {
    return {
      today: now, verdict: 'UNKNOWN', cannotAdvise: true,
      message: `${verdictLabel(r)} Unknown jurisdiction "${a.jurisdiction}". Known rule ids: ${RULES.map((x) => x.id).join(', ')}.`,
    };
  }
  return {
    today: now, verdict: r.verdict, expiryDate: r.expiryDate, daysRemaining: r.daysRemaining,
    paymentWarning: r.paymentWarning, label: verdictLabel(r), reaperScript: reaperScript(r),
    rule: { id: r.rule!.id, label: r.rule!.label, years: r.rule!.years, illustrative: r.rule!.illustrative, sourceNote: r.rule!.sourceNote },
  };
}

export function subscriptionCostsTool(raw: z.input<z.ZodObject<typeof subShape>>) {
  const { today: t, ...s } = z.object(subShape).parse(raw);
  const now = t ?? DEMO_TODAY;
  const sub: Subscription = { id: s.id, name: s.name, amount: s.amount, cycle: s.cycle, nextRenewal: s.nextRenewal, lastUsed: s.lastUsed };
  return {
    today: now, annualCost: { minor: annualCost(sub), currency: sub.amount.currency },
    daysUntilRenewal: daysUntilRenewal(sub, now), ghostOpacity: ghostOpacity(sub, now),
  };
}

export function rankPrioritiesTool(raw: z.input<z.ZodObject<typeof rankShape>>) {
  const a = z.object(rankShape).parse(raw);
  const now = a.today ?? DEMO_TODAY;
  let subs: Subscription[]; let debts: Debt[]; let source: string;
  if (a.subscriptions || a.debts) {
    source = 'given items';
    subs = (a.subscriptions ?? []).map((s) => ({ id: s.id, name: s.name, amount: s.amount, cycle: s.cycle, nextRenewal: s.nextRenewal, lastUsed: s.lastUsed }));
    debts = (a.debts ?? []).map((d) => d);
  } else {
    source = 'demo-data.csv';
    const imp = importCsv(readFileSync(new URL('../../demo-data.csv', import.meta.url), 'utf8'));
    if (imp.errors.length) throw new Error(`demo-data.csv has errors: ${imp.errors.map((e) => `line ${e.line}: ${e.message}`).join('; ')}`);
    subs = imp.subscriptions; debts = imp.debts;
  }
  const ids = [...subs.map((s) => s.id), ...debts.map((d) => d.id)];
  const dup = ids.find((id, i) => ids.indexOf(id) !== i);
  if (dup) throw new Error(`duplicate id "${dup}": give every item a unique id`);
  const items: PriorityItem[] = [
    ...subs.map((subscription) => ({ kind: 'subscription' as const, id: subscription.id, subscription })),
    ...debts.map((debt) => ({ kind: 'debt' as const, id: debt.id, debt })),
  ];
  return {
    today: now, source,
    ranked: rankItems(items, now, RULES).map((r, i) => ({
      rank: i + 1, kind: r.item.kind, id: r.item.id, score: r.score, reason: lanternReason(r.item, now, RULES),
    })),
  };
}

export function listRulesTool() {
  return {
    note: 'Illustrative demo rules, not legal advice. UNVERIFIED parts are marked in sourceNote.',
    rules: RULES.map((r) => ({ ...r })),
  };
}
