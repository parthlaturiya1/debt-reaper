// "Haunt yourself": validation of the quick-add forms. Pure. Values go to the engines unchanged; no formula lives here.
import type { Cycle, Debt, Subscription } from '../engine/types';
import { parseDay } from '../engine/dates';
import { RULES } from '../engine/rules';
import { TODAY } from './model';

export const NOT_LOADED = 'NOT-LOADED'; // a jurisdiction id with no rule: the engine answers UNKNOWN, the UI says "cannot advise"
export const CYCLES: readonly Cycle[] = ['weekly', 'monthly', 'quarterly', 'yearly'];
export const JURISDICTION_CHOICES = [
  ...RULES.map((r) => ({ id: r.id, label: r.label })),
  { id: NOT_LOADED, label: 'Another place (no rule loaded: the app cannot advise)' },
];
const MAX_NAME = 60;
const MAX_MAJOR = 1_000_000_000;

export type Errors = Record<string, string>;
export type Check<T> = { ok: true; value: T } | { ok: false; errors: Errors };

/** "9.99" or "1,999" to minor units. shortcut: always 2 decimals (no JPY or KWD rules); upgrade when a currency table exists. */
export function parseAmount(text: string): number | null {
  const t = text.trim().replace(/,/g, '');
  const m = /^(\d{1,12})(?:\.(\d{1,2}))?$/.exec(t);
  if (!m) return null;
  const major = Number(m[1]);
  if (major >= MAX_MAJOR) return null;
  const minor = major * 100 + Number((m[2] ?? '').padEnd(2, '0') || 0);
  return minor > 0 ? minor : null;
}

function realDay(v: string): boolean {
  try { parseDay(v); return true; } catch { return false; }
}

function common(f: { amount: string; currency: string }, e: Errors): { minor: number; currency: string } | null {
  const minor = parseAmount(f.amount);
  if (minor === null) e.amount = 'Enter an amount above 0, like 9.99.';
  const currency = f.currency.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(currency)) e.currency = 'Use a 3-letter currency code, like USD or INR.';
  return minor !== null && !e.currency ? { minor, currency } : null;
}

let counter = 0;
export function newId(prefix: string, taken: string[]): string {
  let id: string;
  do { id = `${prefix}-${Date.now().toString(36)}${(counter++).toString(36)}`; } while (taken.includes(id));
  return id;
}

export interface SubForm { name: string; amount: string; currency: string; cycle: string; nextRenewal: string; lastUsed: string; never: boolean }
export interface DebtForm { label: string; amount: string; currency: string; lastActivity: string; jurisdiction: string }

export function checkSub(f: SubForm, taken: string[], today: string = TODAY): Check<Subscription> {
  const e: Errors = {};
  const name = f.name.trim();
  if (!name) e.name = 'Enter a name.';
  else if (name.length > MAX_NAME) e.name = `Keep the name under ${MAX_NAME} letters.`;
  const money = common(f, e);
  if (!CYCLES.includes(f.cycle as Cycle)) e.cycle = 'Pick weekly, monthly, quarterly or yearly.';
  if (!realDay(f.nextRenewal)) e.nextRenewal = 'Pick the next renewal date.';
  else if (f.nextRenewal < today) e.nextRenewal = `The next renewal must be ${today} or later.`;
  let lastUsed: string | null = null;
  if (!f.never) {
    if (!realDay(f.lastUsed)) e.lastUsed = 'Pick the day you last used it, or tick "Never used".';
    else if (f.lastUsed > today) e.lastUsed = `Last used cannot be after ${today}.`;
    else lastUsed = f.lastUsed;
  }
  if (Object.keys(e).length || !money) return { ok: false, errors: e };
  return { ok: true, value: { id: newId('me-sub', taken), name, amount: money, cycle: f.cycle as Cycle, nextRenewal: f.nextRenewal, lastUsed } };
}

export function checkDebt(f: DebtForm, taken: string[], today: string = TODAY): Check<Debt> {
  const e: Errors = {};
  const label = f.label.trim();
  if (!label) e.label = 'Enter a label.';
  else if (label.length > MAX_NAME) e.label = `Keep the label under ${MAX_NAME} letters.`;
  const money = common(f, e);
  if (!realDay(f.lastActivity)) e.lastActivity = 'Pick the day of the last payment or the day it started.';
  else if (f.lastActivity > today) e.lastActivity = `The last activity cannot be after ${today}.`;
  if (!JURISDICTION_CHOICES.some((j) => j.id === f.jurisdiction)) e.jurisdiction = 'Pick a place.';
  if (Object.keys(e).length || !money) return { ok: false, errors: e };
  return {
    ok: true,
    value: { id: newId('me-debt', taken), label, amount: money, accrualDate: f.lastActivity, lastPayment: null, lastWrittenAck: null, jurisdiction: f.jurisdiction },
  };
}
