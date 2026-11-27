export type Cycle = 'weekly' | 'monthly' | 'quarterly' | 'yearly';
export type Day = string; // 'YYYY-MM-DD'
export type Tri = boolean | 'varies';

export interface Money { minor: number /* integer */; currency: string }

export interface Subscription {
  id: string;
  name: string;
  amount: Money;
  cycle: Cycle;
  nextRenewal: Day;
  lastUsed: Day | null; // null = never
}

export type Verdict = 'ENFORCEABLE' | 'TIME_BARRED' | 'UNKNOWN';

export interface JurisdictionRule {
  id: string;
  label: string;
  years: number;
  restartByPayment: Tri;
  restartByWrittenAck: Tri;
  restartOnlyBeforeExpiry: Tri;
  ceaseContactApplies: boolean;
  illustrative: boolean;
  sourceNote: string;
  /** Text shown on a time-barred Response Card. Data only; the UI never writes legal wording itself. */
  restartWarning?: string;
  /** One short plain-words line shown under the restart warning. Display text only. */
  restartGloss?: string;
}

export interface Debt {
  id: string;
  label: string;
  amount: Money;
  accrualDate: Day;
  lastPayment: Day | null;
  lastWrittenAck: Day | null;
  jurisdiction: string; // rule id
}

export interface LimitationResult {
  verdict: Verdict;
  expiryDate: Day | null;
  daysRemaining: number | null; // negative if expired
  rule: JurisdictionRule | null;
  paymentWarning: boolean;
}

export type PriorityItem =
  | { kind: 'subscription'; id: string; subscription: Subscription }
  | { kind: 'debt'; id: string; debt: Debt };

export interface RankedItem { item: PriorityItem; score: number }
