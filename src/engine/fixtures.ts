import type { Cycle, Debt, JurisdictionRule, Subscription } from './types';
import { RULES } from './rules';

export const TODAY = '2026-12-01';
export const usd = (minor: number) => ({ minor, currency: 'USD' });
export const inr = (minor: number) => ({ minor, currency: 'INR' });

export const sub = (o: Partial<Subscription> = {}): Subscription => ({
  id: 's1', name: 'Netflix', amount: usd(1550), cycle: 'monthly',
  nextRenewal: '2026-12-03', lastUsed: '2026-08-29', ...o,
});
export const withAmount = (minor: number, cycle: Cycle = 'monthly') => sub({ amount: usd(minor), cycle });

export const debt = (o: Partial<Debt> = {}): Debt => ({
  id: 'd1', label: 'Card', amount: usd(500000), accrualDate: '2023-03-01',
  lastPayment: null, lastWrittenAck: null, jurisdiction: 'US-CA-CCP337', ...o,
});
export const IN = RULES.find((r) => r.id === 'IN-1963-ART19') as JurisdictionRule;
export const CA = RULES.find((r) => r.id === 'US-CA-CCP337') as JurisdictionRule;
export const TX = RULES.find((r) => r.id === 'US-TX-CPRC16004') as JurisdictionRule;
export const ALL = RULES;
