// STUB (R1). Spec: docs/formulas.md section 3.
import type { Debt, JurisdictionRule, LimitationResult } from './types';
export function evaluateDebt(_d: Debt, _today: string, _rules: JurisdictionRule[]): LimitationResult { throw new Error('not implemented'); }
export function verdictLabel(_r: LimitationResult): string { throw new Error('not implemented'); }
export function reaperScript(_r: LimitationResult): string | null { throw new Error('not implemented'); }
