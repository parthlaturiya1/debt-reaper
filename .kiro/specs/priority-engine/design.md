# Design: priority engine

Requirements: `requirements.md` (R-PRI-1..10). Formulas: `docs/formulas.md` sections 2.7, 2.10, 3.4 and 4.

## Overview

The priority engine gives every item, subscription or debt, one comparable score and a one-sentence reason. The Lantern in the UI lights the top item. Scores use fixed reference constants, so adding an item never changes another item's score or the order of the others.

## Architecture

```mermaid
flowchart LR
  S[Subscription] --> SP[subscriptionPriority]
  D[Debt] --> EV[evaluateDebt] --> DP[debtPriority]
  SP --> RK[rankItems]
  DP --> RK
  RK --> LR[lanternReason]
  RK --> UI[Lantern.tsx, model.fullRanking]
```

| File | Job |
|---|---|
| `src/engine/priority.ts` | `subscriptionPriority`, `debtPriority`, `rankItems`, `formatMoney`, `lanternReason`. |
| `src/engine/renewal.ts` | `annualCost`, `daysSinceLastUse`, `daysUntilRenewal`, `urgencyMultiplier`. |
| `src/engine/limitation.ts` | `evaluateDebt`, `verdictLabel`. |
| `src/engine/config.ts` | `SUB_ANNUAL_REF_MINOR`, `DEBT_REF_MINOR`, `RISK_WEIGHT`, `USE_DAYS_CAP`, `refFor`. |

## Data model

```ts
type PriorityItem =
  | { kind: 'subscription'; id: string; subscription: Subscription }
  | { kind: 'debt'; id: string; debt: Debt };
interface RankedItem { item: PriorityItem; score: number }
```

## Formulas

| Score | Formula | Requirement |
|---|---|---|
| Subscription | `min(1, annual / SUB_ANNUAL_REF) * min(daysUnused, 365) / 60 * urgency` | R-PRI-1, 2 |
| Debt | `min(1, amount / DEBT_REF) * risk * proximity` | R-PRI-3, 4 |

- Urgency: 3.0 for 0..3 days, 2.0 for 4..7, 1.5 for 8..30, else 1.0 (overdue also 1.0).
- Risk: `ENFORCEABLE` 1.0, `UNKNOWN` 0.6, `TIME_BARRED` 0.3.
- Proximity: enforceable with 0..30 days left 2.0, 31..90 days 1.5, else 1.0. Always 1.0 for `TIME_BARRED` and `UNKNOWN`.
- Reference amounts are per currency with a `default`. Nothing is normalised against the other items (R-PRI-5).

`rankItems` sorts by score descending, then by `id` ascending (UTF-16 code unit order), then subscription before debt if an id is shared. That is a strict total order, so input order never matters (R-PRI-6, 7).

`formatMoney`: whole amounts print with no decimals, others with 2. `$` for USD, the rupee sign for INR, otherwise `CUR 12.34`.

`lanternReason` builds one sentence from engine values only, for example `Unused 94 days, renews in 2 days, $186/yr.`. Debts reuse `verdictLabel`.

## Error handling

- Empty list gives an empty ranking.
- Invalid dates throw from `parseDay`. Inputs are validated at the CSV and quick-add boundaries.
- `UNKNOWN` debts get a reduced risk weight and the reason "This app cannot advise you." They are never described as enforceable.

## Testing strategy

| Layer | File | What it pins |
|---|---|---|
| Example tests | `src/engine/priority.test.ts` | Netflix 0.7285, 40 days 0.242833, used today 0, caps, never-used, debt scores 0.75, 1.0, 0.15, 0.30, INR scale, `formatMoney` table, reason strings. |
| Ranking tests | same | Sort order, id tie break, input-order independence, append keeps order and scores. |
| Property tests | `src/engine/properties.test.ts` | Total order stable under append (fast-check). JSON round trip for debt, cost and opacity. |
| UI integration | `src/ui/fog.test.tsx` | One shared Lantern ranks both domains. |

## Known gaps

- The tie break by `kind` is an addition to R-PRI-6. It only matters if two items share an id.
- The JSON round trip property does not cover `rankItems` or `lanternReason` (see `tasks.md`, task 10).
