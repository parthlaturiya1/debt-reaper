// STUB (R1). Spec: docs/formulas.md sections 2.10, 3.4, 4.
import type { Debt, JurisdictionRule, LimitationResult, Money, PriorityItem, RankedItem, Subscription } from './types';
export function subscriptionPriority(_s: Subscription, _today: string): number { throw new Error('not implemented'); }
export function debtPriority(_d: Debt, _r: LimitationResult): number { throw new Error('not implemented'); }
export function rankItems(_items: PriorityItem[], _today: string, _rules: JurisdictionRule[]): RankedItem[] { throw new Error('not implemented'); }
export function formatMoney(_m: Money): string { throw new Error('not implemented'); }
export function lanternReason(_i: PriorityItem, _today: string, _rules: JurisdictionRule[]): string { throw new Error('not implemented'); }
