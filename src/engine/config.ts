import type { Cycle } from './types';

export const DEMO_TODAY = '2026-12-01';
export const CYCLE_PER_YEAR: Record<Cycle, number> = { weekly: 52, monthly: 12, quarterly: 4, yearly: 1 };
export const CYCLE_DAYS: Record<Cycle, number> = { weekly: 7, monthly: 30, quarterly: 91, yearly: 365 };
export const GHOST_START_DAYS = 60;
export const GHOST_FULL_DAYS = 365;
export const GHOST_MIN_OPACITY = 0.15;
export const NEVER_USED_DAYS = 365;
export const CRACK_WINDOW_DAYS = 30;
export const CRACK_MAX = 5;
export const USE_DAYS_CAP = 365;
export const PAYMENT_WARNING_DAYS = 30;
export const RISK_WEIGHT = { ENFORCEABLE: 1.0, UNKNOWN: 0.6, TIME_BARRED: 0.3 } as const;

const ref = (usd: number, inr: number): Record<string, number> => ({ USD: usd, INR: inr, default: usd });
export const HEIGHT_REF_MINOR = ref(5000, 500000);
export const MOSS_REF_MINOR = ref(120000, 12000000);
export const SUB_ANNUAL_REF_MINOR = MOSS_REF_MINOR;
export const DEBT_REF_MINOR = ref(1000000, 100000000);
export const refFor = (table: Record<string, number>, currency: string): number =>
  table[currency] ?? (table.default as number);
