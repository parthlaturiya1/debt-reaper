import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { importCsv } from './csv';
import { DEMO_TODAY } from '../engine/config';
import { RULES } from '../engine/rules';
import { lanternReason, rankItems } from '../engine/priority';
import type { PriorityItem } from '../engine/types';

const { subscriptions, debts } = importCsv(readFileSync('demo-data.csv', 'utf8'));
const items = (skip: string[] = []): PriorityItem[] => [
  ...subscriptions.filter((s) => !skip.includes(s.id)).map((subscription) => ({ kind: 'subscription' as const, id: subscription.id, subscription })),
  ...debts.map((debt) => ({ kind: 'debt' as const, id: debt.id, debt })),
];

describe('demo data tells the demo story (R3 finding 1)', () => {
  it('keeps 9 subscriptions and 5 debts', () => {
    expect(subscriptions).toHaveLength(9);
    expect(debts).toHaveLength(5);
  });

  it('ranks Netflix first across both domains at DEMO_TODAY', () => {
    const ranked = rankItems(items(), DEMO_TODAY, RULES);
    expect(ranked[0]?.item.id).toBe('sub-netflix');
    expect(lanternReason(ranked[0]!.item, DEMO_TODAY, RULES)).toBe('Unused 94 days, renews in 2 days, $186/yr.');
  });

  it('after Netflix is cancelled the next pick is the unused Meal kit box', () => {
    const ranked = rankItems(items(['sub-netflix']), DEMO_TODAY, RULES);
    expect(ranked[0]?.item.id).toBe('sub-mealkit');
    expect(lanternReason(ranked[0]!.item, DEMO_TODAY, RULES)).toBe('Unused 100 days, renews in 35 days, $468/yr.');
  });
});
