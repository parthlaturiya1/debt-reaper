// View models and app state. Every number comes from the engines; nothing here re-implements a formula.
import type { Debt, LimitationResult, Subscription } from '../engine/types';
import { DEMO_TODAY } from '../engine/config';
import {
  annualCost, crackCount, daysSinceLastUse, daysUntilRenewal, ghostHeight, ghostOpacity, mossLevel,
} from '../engine/renewal';
import { evaluateDebt } from '../engine/limitation';
import { formatMoney, lanternReason, rankItems } from '../engine/priority';
import { RULES } from '../engine/rules';
import { importCsv } from '../data/csv';
import demoCsv from '../../demo-data.csv?raw';

export const TODAY = DEMO_TODAY;
export const STORAGE_KEY = 'debt-reaper:v1';

export interface Cancelled { at: string; saved: number /* annual minor units */ }
export interface AppState {
  subs: Subscription[];
  debts: Debt[];
  cancelled: Record<string, Cancelled>;
  reminders: string[];
  speed: 1 | 2;
}

export function demoState(): AppState {
  const { subscriptions, debts } = importCsv(demoCsv);
  return { subs: subscriptions, debts, cancelled: {}, reminders: [], speed: 2 };
}

export function loadState(storage: Pick<Storage, 'getItem'> = localStorage): AppState {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return demoState();
    const p = JSON.parse(raw) as Partial<AppState>;
    if (!Array.isArray(p.subs) || !Array.isArray(p.debts)) return demoState();
    return {
      subs: p.subs, debts: p.debts,
      cancelled: p.cancelled && typeof p.cancelled === 'object' ? p.cancelled : {},
      reminders: Array.isArray(p.reminders) ? p.reminders : [],
      speed: p.speed === 1 ? 1 : 2,
    };
  } catch {
    return demoState();
  }
}

export function saveState(s: AppState, storage: Pick<Storage, 'setItem'> = localStorage): void {
  try { storage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* private mode or full: keep running */ }
}

export interface SubVM {
  sub: Subscription;
  daysUntil: number;
  daysUnused: number;
  annual: number;
  annualText: string; // "$186"
  amountText: string; // "$15.50"
  opacity: number;
  height: number;
  cracks: number;
  moss: number;
  priorityRank: number | null; // among active subscriptions
  cancelled: Cancelled | null;
  reminder: boolean;
}

export const CYCLE_WORD = { weekly: 'week', monthly: 'month', quarterly: 'quarter', yearly: 'year' } as const;

export function inscription(c: Cancelled, currency: string): string {
  return `Cancelled ${c.at} -- ${formatMoney({ minor: c.saved, currency })}/yr escaped`;
}

export function announceCancel(vm: SubVM): string {
  return `${vm.sub.name} cancelled. ${vm.annualText} per year saved.`;
}

export function subVMs(state: AppState): SubVM[] {
  const active = state.subs.filter((s) => !state.cancelled[s.id]);
  const ranks = new Map(
    rankItems(active.map((subscription) => ({ kind: 'subscription' as const, id: subscription.id, subscription })), TODAY, RULES)
      .map((r, i) => [r.item.id, i + 1]),
  );
  return state.subs.map((sub) => {
    const annual = annualCost(sub);
    return {
      sub,
      daysUntil: daysUntilRenewal(sub, TODAY),
      daysUnused: daysSinceLastUse(sub, TODAY),
      annual,
      annualText: formatMoney({ minor: annual, currency: sub.amount.currency }),
      amountText: formatMoney(sub.amount),
      opacity: ghostOpacity(sub, TODAY),
      height: ghostHeight(sub, TODAY),
      cracks: crackCount(sub, TODAY),
      moss: mossLevel(sub),
      priorityRank: ranks.get(sub.id) ?? null,
      cancelled: state.cancelled[sub.id] ?? null,
      reminder: state.reminders.includes(sub.id),
    };
  });
}

export interface DebtVM { debt: Debt; result: LimitationResult; amountText: string; reason: string }

export function debtVMs(state: AppState): DebtVM[] {
  return state.debts.map((debt) => ({
    debt,
    result: evaluateDebt(debt, TODAY, RULES),
    amountText: formatMoney(debt.amount),
    reason: lanternReason({ kind: 'debt', id: debt.id, debt }, TODAY, RULES),
  }));
}

export interface LanternPick { id: string; reason: string; score: number }

/** Graveyard lantern: top active subscription (the Graveyard shows subscriptions only). */
export function lanternPick(state: AppState): LanternPick | null {
  const items = state.subs
    .filter((s) => !state.cancelled[s.id])
    .map((subscription) => ({ kind: 'subscription' as const, id: subscription.id, subscription }));
  const top = rankItems(items, TODAY, RULES)[0];
  return top ? { id: top.item.id, score: top.score, reason: lanternReason(top.item, TODAY, RULES) } : null;
}

/** Whole ranked list, subscriptions and debts, for the Table view. */
export function fullRanking(state: AppState) {
  const items = [
    ...state.subs.filter((s) => !state.cancelled[s.id]).map((subscription) => ({ kind: 'subscription' as const, id: subscription.id, subscription })),
    ...state.debts.map((debt) => ({ kind: 'debt' as const, id: debt.id, debt })),
  ];
  return rankItems(items, TODAY, RULES).map((r) => ({
    id: r.item.id,
    kind: r.item.kind,
    name: r.item.kind === 'subscription' ? r.item.subscription.name : r.item.debt.label,
    score: r.score,
    reason: lanternReason(r.item, TODAY, RULES),
  }));
}

/** Axis x in 0..1 on a square-root scale (near dates spread out). Overdue clamps to 0. */
export function axisX(days: number, maxDays: number): number {
  return Math.sqrt(Math.max(0, days) / Math.max(1, maxDays));
}

export interface Placed { vm: SubVM; x: number /* percent */; lane: number }

const X_MIN = 7, X_MAX = 93, MIN_GAP = 9;

/** Place stones on the axis. Same lane means at least MIN_GAP percent apart (greedy, by renewal date). */
export function placeStones(vms: SubVM[]): { placed: Placed[]; maxDays: number } {
  const maxDays = Math.max(30, ...vms.map((v) => v.daysUntil));
  const sorted = [...vms].sort((a, b) => a.daysUntil - b.daysUntil || (a.sub.id < b.sub.id ? -1 : 1));
  const lanes: number[] = [];
  const placed = sorted.map((vm) => {
    const x = X_MIN + (X_MAX - X_MIN) * axisX(vm.daysUntil, maxDays);
    let lane = lanes.findIndex((last) => x - last >= MIN_GAP);
    if (lane === -1) { lane = lanes.length; lanes.push(x); } else lanes[lane] = x;
    return { vm, x, lane };
  });
  return { placed, maxDays };
}
