// Subscription math. Spec: docs/formulas.md section 2. Pure: today is always passed in.
import type { Subscription } from './types';
import { diffDays } from './dates';
import {
  CRACK_MAX, CRACK_WINDOW_DAYS, CYCLE_DAYS, CYCLE_PER_YEAR, GHOST_FULL_DAYS, GHOST_MIN_OPACITY, GHOST_START_DAYS,
  HEIGHT_REF_MINOR, MOSS_REF_MINOR, NEVER_USED_DAYS, refFor,
} from './config';

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

export function annualCost(s: Subscription): number { return s.amount.minor * CYCLE_PER_YEAR[s.cycle]; }

export function daysUntilRenewal(s: Subscription, today: string): number { return diffDays(s.nextRenewal, today); }

export function daysSinceLastUse(s: Subscription, today: string): number {
  if (s.lastUsed === null) return NEVER_USED_DAYS;
  return Math.max(0, diffDays(today, s.lastUsed));
}

export function ghostOpacity(s: Subscription, today: string): number {
  const d = daysSinceLastUse(s, today);
  if (d < GHOST_START_DAYS) return 0;
  if (d >= GHOST_FULL_DAYS) return 1;
  return GHOST_MIN_OPACITY + ((1 - GHOST_MIN_OPACITY) * (d - GHOST_START_DAYS)) / (GHOST_FULL_DAYS - GHOST_START_DAYS);
}

export function proratedPaidThisCycle(s: Subscription, today: string): number {
  const cycleDays = CYCLE_DAYS[s.cycle];
  const elapsed = clamp(cycleDays - daysUntilRenewal(s, today), 0, cycleDays);
  return Math.round((s.amount.minor * elapsed) / cycleDays);
}

export function ghostHeight(s: Subscription, today: string): number {
  return clamp(proratedPaidThisCycle(s, today) / refFor(HEIGHT_REF_MINOR, s.amount.currency), 0, 1);
}

export function crackCount(s: Subscription, today: string): number {
  const d = daysUntilRenewal(s, today);
  if (d > CRACK_WINDOW_DAYS) return 0;
  return clamp(Math.ceil((CRACK_MAX * (CRACK_WINDOW_DAYS - Math.max(d, 0))) / CRACK_WINDOW_DAYS), 0, CRACK_MAX);
}

export function mossLevel(s: Subscription): number {
  return clamp(annualCost(s) / refFor(MOSS_REF_MINOR, s.amount.currency), 0, 1);
}

export function urgencyMultiplier(daysUntil: number): number {
  if (daysUntil < 0) return 1.0;
  if (daysUntil <= 3) return 3.0;
  if (daysUntil <= 7) return 2.0;
  if (daysUntil <= 30) return 1.5;
  return 1.0;
}
