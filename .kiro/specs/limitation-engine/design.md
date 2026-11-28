# Design: limitation engine

Requirements: `requirements.md` (R-LIM-1..15). Formulas: `docs/formulas.md` section 3. Wording rules: `.kiro/steering/legal-safety.md`.

## Overview

`evaluateDebt` answers one question for one debt on one day: is a court case to collect it likely barred by the limitation period? It returns a verdict (`ENFORCEABLE`, `TIME_BARRED` or `UNKNOWN`), the expiry date, the days remaining and the rule used. It does not give legal advice. Rules are illustrative demo data.

## Architecture

```mermaid
flowchart LR
  Debt --> E[evaluateDebt]
  RULES[rules.ts] --> E
  E --> L[LimitationResult]
  L --> VL[verdictLabel]
  L --> RS[reaperScript]
  L --> PR[priority.ts debtPriority]
  L --> UI[FogView, ResponseCard, TableView]
```

| File | Job |
|---|---|
| `src/engine/limitation.ts` | `evaluateDebt`, `verdictLabel`, `reaperScript`. |
| `src/engine/rules.ts` | `RULES` (India, California, Texas) and `LEGAL_HELP_LINE`. Data only. |
| `src/engine/dates.ts` | `addYears`, `diffDays`. |
| `src/engine/config.ts` | `PAYMENT_WARNING_DAYS = 30`. |

The UI never writes legal wording. Warning text (`restartWarning`, `restartGloss`) comes from rule data.

## Data model

```ts
type Tri = boolean | 'varies';
interface JurisdictionRule { id; label; years; restartByPayment: Tri; restartByWrittenAck: Tri;
  restartOnlyBeforeExpiry: Tri; ceaseContactApplies: boolean; illustrative: boolean;
  sourceNote: string; restartWarning?: string; restartGloss?: string }
interface Debt { id; label; amount: Money; accrualDate: Day; lastPayment: Day | null;
  lastWrittenAck: Day | null; jurisdiction: string }
interface LimitationResult { verdict; expiryDate: Day | null; daysRemaining: number | null;
  rule: JurisdictionRule | null; paymentWarning: boolean }
```

## Algorithm

1. Find the rule by `debt.jurisdiction`. None found: return `UNKNOWN` with null expiry, null days, null rule and no warning. Never `ENFORCEABLE` (R-LIM-4).
2. Collect restart events. `lastPayment` counts when `restartByPayment` is `true` or `'varies'`. `lastWrittenAck` counts when `restartByWrittenAck` is `true` or `'varies'`. Sort oldest first (ISO strings sort by date).
3. `expiry = addYears(accrualDate, rule.years)`.
4. For each event in order: skip it if it is before accrual or after `today`. Skip it if `restartOnlyBeforeExpiry` is on and the event is after the current expiry. Otherwise `expiry = addYears(event, rule.years)`. Chaining means a later valid event wins.
5. `daysRemaining = diffDays(expiry, today)`. Verdict is `TIME_BARRED` when negative. Day 0 is still `ENFORCEABLE`.
6. `paymentWarning = daysRemaining in 1..30 AND restartByPayment !== false`.

`verdictLabel` returns the approved sentence for `TIME_BARRED`, a "cannot advise" sentence for `UNKNOWN`, and "Enforceable. Limitation ends in N days." otherwise. `reaperScript` returns text only for `TIME_BARRED`. It names `rule.label`, adds "Please cease contact about it." only if `ceaseContactApplies`, and never admits the debt or promises payment.

## Error handling

- Missing rule gives `UNKNOWN`, not a throw.
- An invalid date string throws from `parseDay`. Trust boundaries (`src/data/csv.ts`, `src/app/haunt.ts`) validate first.
- Fail toward the safer verdict: `'varies'` flags count as a restart, which errs toward `ENFORCEABLE`.
- Every rule has a `sourceNote`. Details not checked against statute text carry the word `UNVERIFIED`.

## Testing strategy

| Layer | File | What it pins |
|---|---|---|
| Boundary tests | `src/engine/limitation.test.ts` | Expiry day is enforceable (0 days), next day is `TIME_BARRED` (-1), leap accrual, sign sweep. |
| Restart tests | same | Payment before and after expiry, written ack, event before accrual or after today, Texas `'varies'`, chained events. |
| UNKNOWN tests | same | Unknown id, empty rule list. |
| Warning tests | same | 14, 30, 31, 0 days, expired, California off, Texas on. |
| Wording tests | same | Approved sentence, no "not legally required", script has no admission, cease line only when allowed, null script for other verdicts. |
| Rule data tests | same | Years, `sourceNote`, `illustrative`, unique ids, UNVERIFIED marks. |
| Property tests | `src/engine/properties.test.ts` | A later restart event never lowers `daysRemaining`. JSON round trip of `evaluateDebt`. |

## Known limits

- Only three illustrative rules. Real use needs a lawyer-checked rule set.
- Accrual start (loan date versus demand) is left to the user's data. Marked UNVERIFIED for India.
