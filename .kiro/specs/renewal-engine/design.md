# Design: renewal engine

Requirements: `requirements.md` (R-REN-1..13, R-DATE-1..2). Formulas: `docs/formulas.md` section 2 and section 0 (dates). Steering: `.kiro/steering/architecture.md`.

## Overview

The renewal engine turns one `Subscription` and a `today` string into the numbers the Graveyard draws: yearly cost, days to renewal, days unused, ghost opacity and height, crack count, moss level and the urgency multiplier used by the priority engine. It is pure. It never reads the clock, the DOM or storage. The UI only displays what it returns.

## Architecture

```mermaid
flowchart LR
  T[types.ts] --> R[renewal.ts]
  C[config.ts constants] --> R
  D[dates.ts day math] --> R
  R --> P[priority.ts]
  R --> M[app/model.ts view models]
  M --> UI[Tombstone, Lantern, TableView]
```

| File | Job |
|---|---|
| `src/engine/dates.ts` | `parseDay`, `formatDay`, `diffDays`, `addYears`, `addMonthsClamped`. UTC calendar-day numbers, no time zone. |
| `src/engine/config.ts` | Every constant: cycle tables, ghost thresholds, crack window, per-currency reference amounts, `DEMO_TODAY`. |
| `src/engine/renewal.ts` | The subscription functions below. |
| `src/engine/types.ts` | `Subscription`, `Money`, `Cycle`, `Day`. |

Rule: constants live in `config.ts`, never inline in a function or in the UI.

## Data model

```ts
type Cycle = 'weekly' | 'monthly' | 'quarterly' | 'yearly';
type Day = string;                       // 'YYYY-MM-DD'
interface Money { minor: number; currency: string }   // integer minor units
interface Subscription { id; name; amount: Money; cycle: Cycle; nextRenewal: Day; lastUsed: Day | null }
```

Money is always an integer in minor units. `lastUsed === null` means never used.

## Algorithms and formulas

| Function | Formula | Requirement |
|---|---|---|
| `annualCost(s)` | `amount.minor * CYCLE_PER_YEAR[cycle]` (52, 12, 4, 1) | R-REN-1, 2 |
| `daysUntilRenewal(s, today)` | `diffDays(nextRenewal, today)`. Negative when overdue. | R-REN-3 |
| `daysSinceLastUse(s, today)` | `null` gives 365. Otherwise `max(0, diffDays(today, lastUsed))`. | R-REN-5, 6 |
| `ghostOpacity(s, today)` | `d < 60`: 0. `d >= 365`: 1. Else `0.15 + 0.85 * (d - 60) / 305`. | R-REN-7, 8, 9 |
| `proratedPaidThisCycle(s, today)` | `round(amount * elapsed / cycleDays)`, `elapsed = clamp(cycleDays - daysUntil, 0, cycleDays)`. `CYCLE_DAYS` = 7, 30, 91, 365. | R-REN-10 |
| `ghostHeight(s, today)` | `clamp(prorated / HEIGHT_REF_MINOR[currency], 0, 1)` | R-REN-11 |
| `crackCount(s, today)` | `d > 30`: 0. Else `clamp(ceil(5 * (30 - max(d, 0)) / 30), 0, 5)`. | R-REN-12 |
| `mossLevel(s)` | `clamp(annualCost / MOSS_REF_MINOR[currency], 0, 1)` | R-REN-13 |
| `urgencyMultiplier(d)` | `d < 0`: 1.0. `0..3`: 3.0. `4..7`: 2.0. `8..30`: 1.5. Else 1.0. | used by R-PRI-2 |
| `addYears(d, n)` | Same month and day, `n` years later. Feb 29 lands on Feb 28 in a non-leap year. | R-DATE-1 |
| `addMonthsClamped(d, m, anchor)` | Move `m` months, keep `anchor` day, clamp to month end. | R-REN-4 |
| `parseDay(s)` | Regex `YYYY-MM-DD`, then a real-calendar check. Throws otherwise. | R-DATE-2 |

Reference amounts (`HEIGHT_REF_MINOR`, `MOSS_REF_MINOR`) are fixed per currency, with a `default`. They are fixed so that adding one subscription never changes how another looks.

## Error handling

- Bad date strings throw from `parseDay` with the message `"<s>" is not a valid day (YYYY-MM-DD)` or `... not a valid calendar day`. Callers at a trust boundary (`src/data/csv.ts`, `src/app/haunt.ts` quick-add) check dates first and report a message instead of letting the throw reach the user.
- An unknown currency falls back to the `default` reference. It never throws.
- Dates are never `Date.now()`. A future `lastUsed` clamps to 0 days.

## Testing strategy

| Layer | File | What it pins |
|---|---|---|
| Example tests | `src/engine/renewal.test.ts` | Netflix fixture values, boundaries 59/60/364/365 days, `it.each` for cracks and urgency, never-used, future dates. |
| Date tests | `src/engine/dates.test.ts` | Leap day, month-end clamping table, invalid days. |
| Property tests (fast-check) | `src/engine/properties.test.ts` | Annualization is linear and monotonic. Sum is order independent. Ghost opacity is monotonic, strictly increasing between 60 and 365. JSON round trip keeps `annualCost` and `ghostOpacity`. |

Tests are the contract. A spec change needs an edit to `docs/formulas.md` first.

## Known gaps

- No function advances a renewal date by one cycle. `addMonthsClamped` has the clamp rule and its tests, but nothing in `renewal.ts` calls it (R-REN-4 is met by the helper only). See `tasks.md`, open task 9.
- `src/engine/renewal.ts` carries an uncommitted comment-only edit by the owner at the time of writing. It changes no behaviour.
