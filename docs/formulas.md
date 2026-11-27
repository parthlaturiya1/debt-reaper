# Formulas and constants (the numeric contract)

Tests in `src/engine/*.test.ts` use the worked examples below as fixtures. A change here needs conductor approval. R2 must not edit tests to fit code.

## 0. Conventions

- Dates are calendar-day strings `YYYY-MM-DD`. `today` is passed in as a string. All math is UTC day numbers (`Date.UTC(y, m-1, d) / 86400000`). No time of day exists.
- `DEMO_TODAY = '2026-12-01'` (in `src/engine/config.ts`). The demo never reads the real clock.
- `Money = { minor: number; currency: string }`. `minor` is an integer (cents, paise). Engines never mix currencies in a sum.
- **Weekly = x52 by decree.** A year has 52.18 weeks. The app uses 52 so annual cost is an exact integer. This is documented in the UI footnote.
- Leap rule: Feb 29 + N years = Feb 28 of the target year if that year is not a leap year. (A choice. Mar 1 is the other common reading.)
- Month-end renewal: the anchor day is the day of the first renewal. Each next renewal uses `min(anchorDay, lastDayOfMonth)`. Jan 31 -> Feb 28 (or 29) -> Mar 31. It does not drift to Mar 28.
- Priority normalizes by fixed constants, never by totals of the list. Adding an item never changes the score of another item.
- Rounding: only `proratedPaidThisCycle` rounds (`Math.round`, to integer minor). Other values stay as floats. Tests use `toBeCloseTo(x, 6)` for floats.

## 1. Constants (`src/engine/config.ts`)

| Name | Value | Used by |
|---|---|---|
| `DEMO_TODAY` | `2026-12-01` | demo |
| `CYCLE_PER_YEAR` | weekly 52, monthly 12, quarterly 4, yearly 1 | annualCost |
| `CYCLE_DAYS` | weekly 7, monthly 30, quarterly 91, yearly 365 | prorated |
| `GHOST_START_DAYS` | 60 | ghost |
| `GHOST_FULL_DAYS` | 365 | ghost |
| `GHOST_MIN_OPACITY` | 0.15 | ghost |
| `NEVER_USED_DAYS` | 365 (a `null` lastUsed counts as this) | daysSinceLastUse |
| `HEIGHT_REF_MINOR` | USD 5000, INR 500000, other 5000 | ghostHeight |
| `CRACK_WINDOW_DAYS` | 30 | cracks |
| `CRACK_MAX` | 5 | cracks |
| `MOSS_REF_MINOR` | USD 120000, INR 12000000, other 120000 | moss |
| `SUB_ANNUAL_REF_MINOR` | same as `MOSS_REF_MINOR` | sub priority |
| `DEBT_REF_MINOR` | USD 1000000, INR 100000000, other 1000000 | debt priority |
| `USE_DAYS_CAP` | 365 | sub priority |
| `URGENCY` | see 2.7 | sub priority |
| `RISK_WEIGHT` | ENFORCEABLE 1.0, UNKNOWN 0.6, TIME_BARRED 0.3 | debt priority |
| `PROXIMITY` | see 3.4 | debt priority |
| `PAYMENT_WARNING_DAYS` | 30 | paymentWarning |

Note: master prompt 3 says moss is "normalized to the user's total". That breaks the stable-order rule. Moss uses the fixed `MOSS_REF_MINOR` instead.

## 2. Subscriptions (`renewal.ts`)

### 2.1 annualCost (minor units)
`annualCost = amount.minor * CYCLE_PER_YEAR[cycle]`
- Monthly USD 10.00 (1000) -> 12000. Weekly 1000 -> 52000. Quarterly 1000 -> 4000. Yearly 1000 -> 1000.
- Netflix fixture: monthly 1550 -> 18600 ("$186/yr").

### 2.2 daysUntilRenewal
`daysUntilRenewal = day(nextRenewal) - day(today)`. Negative means overdue (the UI never shows negative as a countdown).
- today 2026-12-01, nextRenewal 2026-12-03 -> 2.
- today 2026-12-01, nextRenewal 2026-12-01 -> 0.

### 2.3 daysSinceLastUse
`day(today) - day(lastUsed)`, minimum 0. `lastUsed = null` -> `NEVER_USED_DAYS` (365). A lastUsed in the future -> 0.
- today 2026-12-01, lastUsed 2026-08-29 -> 94.

### 2.4 ghostOpacity
```
d = daysSinceLastUse
d < 60            -> 0
d >= 365          -> 1
60 <= d < 365     -> 0.15 + 0.85 * (d - 60) / 305
```
Strictly increasing on [60, 365), 0.15 at d=60, 1 at d=365.
- d=59 -> 0. d=60 -> 0.15. d=94 -> 0.244754098 (0.15 + 0.85*34/305). d=212.5 not an integer; d=213 -> 0.15 + 0.85*153/305 = 0.576393. d=364 -> 0.15 + 0.85*304/305 = 0.997213. d=365 -> 1.

### 2.5 proratedPaidThisCycle (minor units, integer)
```
cycleDays = CYCLE_DAYS[cycle]
elapsed   = clamp(cycleDays - daysUntilRenewal, 0, cycleDays)
prorated  = round(amount.minor * elapsed / cycleDays)
```
- Monthly 1550, renews in 2 days: elapsed 28 -> round(1550*28/30) = 1447.
- Monthly 1550, renews in 30 days: elapsed 0 -> 0.
- Overdue (negative days): elapsed = cycleDays -> full amount 1550.

### 2.6 ghostHeight (0..1)
`ghostHeight = clamp(proratedPaidThisCycle / HEIGHT_REF_MINOR[currency], 0, 1)`
- USD 1447 -> 0.2894. USD 1550 -> 0.31. USD 6000 prorated -> 1 (clamped).
- The fixed reference means one subscription never changes another's height.

### 2.7 urgency_multiplier
```
daysUntilRenewal < 0   -> 1.0
0..3                   -> 3.0
4..7                   -> 2.0
8..30                  -> 1.5
> 30                   -> 1.0
```

### 2.8 Cracks (tombstone, data: days_until_renewal)
`crackCount = 0 if d > 30; else clamp(ceil(5 * (30 - max(d,0)) / 30), 0, 5)`
- d=2 -> ceil(4.667) = 5. d=15 -> ceil(2.5) = 3. d=29 -> ceil(0.1667) = 1. d=30 -> 0. d=31 -> 0. d=-4 -> 5.

### 2.9 Moss (tombstone, data: annual_cost)
`mossLevel = clamp(annualCost / MOSS_REF_MINOR[currency], 0, 1)`
- 18600 USD -> 0.155. 120000 -> 1. 240000 -> 1 (clamped). 0 -> 0.

### 2.10 Subscription priority
```
norm      = min(1, annualCost / SUB_ANNUAL_REF_MINOR[currency])
useFactor = min(daysSinceLastUse, 365) / 60
priority  = norm * useFactor * urgency_multiplier
```
- Netflix: annual 18600, unused 94, renews in 2: 0.155 * (94/60) * 3 = 0.72850.
- Same sub but renews in 40 days: 0.155 * 1.566667 * 1 = 0.242833.
- Used today (d=0): 0.

## 3. Debts (`limitation.ts`)

### 3.1 Dates
```
expiry = max(accrual, valid restart events) chained + years   (see 3.2)
daysRemaining = day(expiry) - day(today)
TIME_BARRED  iff today > expiry   (daysRemaining < 0)
ENFORCEABLE  iff today <= expiry  (the expiry day itself is enforceable)
```
`addYears('2024-02-29', 3)` = `2027-02-28`. `addYears('2024-02-29', 4)` = `2028-02-29`.

### 3.2 Restart events
Events: `lastPayment`, `lastWrittenAck` (either may be null).
- A `lastPayment` counts if `rule.restartByPayment` is `true` or `'varies'`. A `lastWrittenAck` counts if `rule.restartByWrittenAck` is `true` or `'varies'`. (Treating `'varies'` as counting errs on the side of "still enforceable", so the app never over-claims a time-bar.)
- Events dated before `accrualDate` or after `today` are ignored.
- If `rule.restartOnlyBeforeExpiry` is `true` (or `'varies'`), an event counts only when it is on or before the expiry computed from what came before it. Events are applied oldest first.
- Chain: `start = accrual; expiry = start + years; for each valid event e (oldest first): start = e; expiry = e + years`.

Example (IN, 3 years, payment true, ack true, onlyBeforeExpiry true): accrual 2022-01-15, lastPayment 2023-06-10, today 2026-12-01.
- 2022-01-15 + 3y = 2025-01-15. Payment 2023-06-10 is before that, so valid. Expiry = 2026-06-10. today > expiry -> TIME_BARRED, daysRemaining = -174.
- Same debt but payment 2025-03-01 (after expiry 2025-01-15): ignored. Expiry 2025-01-15.

Example (CA, 4 years, payment false, ack true, onlyBeforeExpiry false): accrual 2023-03-01, lastPayment 2025-11-01 (ignored), today 2026-12-01 -> expiry 2027-03-01, ENFORCEABLE, daysRemaining 90.

### 3.3 paymentWarning
`true` only if `0 < daysRemaining <= 30` AND (`restartByPayment === true` OR `'varies'`). At daysRemaining 0 it is false. At 31 it is false.

### 3.4 Debt priority
```
norm  = min(1, amount.minor / DEBT_REF_MINOR[currency])
risk  = RISK_WEIGHT[verdict]
prox  = ENFORCEABLE: daysRemaining 0..30 -> 2.0; 31..90 -> 1.5; >90 -> 1.0
        TIME_BARRED and UNKNOWN: 1.0
priority = norm * risk * prox
```
- USD 5000.00 (500000), ENFORCEABLE, 90 days left: 0.5 * 1.0 * 1.5 = 0.75.
- Same debt, 12 days left: 0.5 * 1 * 2 = 1.0.
- Same debt TIME_BARRED: 0.5 * 0.3 * 1 = 0.15.
- Same debt UNKNOWN: 0.5 * 0.6 * 1 = 0.30.

### 3.5 UNKNOWN
Unknown jurisdiction id -> `verdict 'UNKNOWN'`, `rule null`, `expiryDate null`, `daysRemaining null`, `paymentWarning false`. Never `ENFORCEABLE`. Weight in priority is 0.6.

## 4. Lantern (`priority.ts`)

### 4.1 Order
Sort by priority descending. Tie: `id` ascending (plain string compare, by UTF-16 code unit). The result is a strict total order. Appending an item never changes the relative order of others. A subscription and a debt with the same id are ordered subscription first (kind tie-break).

### 4.2 Reason text builder (`lanternReason`)
Money format: `formatMoney`. USD `$`, INR `â‚¹`, else the code and a space (`EUR 12`). Whole amounts have no decimals (`$186`); others have 2 (`$15.50`). Minor 18600 -> `$186`. Minor 1550 -> `$15.50`.

Subscription: `Unused {d} days, renews in {n} days, {annual}/yr.`
- `n = 1` -> `renews in 1 day`. `n = 0` -> `renews today`. `n < 0` -> `renewal overdue`.
- Fixture: `Unused 94 days, renews in 2 days, $186/yr.`

Debt:
- ENFORCEABLE: `Enforceable. Limitation ends in {n} days. {amount} owed.` (`n = 1` -> `1 day`, `0` -> `today`).
- TIME_BARRED: `Time-barred: a court case to collect this is likely barred. The debt may still exist.`
- UNKNOWN: `No rule loaded for this jurisdiction. This app cannot advise you.`

### 4.3 Verdict label (`verdictLabel`)
TIME_BARRED: `Time-barred: a court case to collect this is likely barred. The debt may still exist.` Never "not legally required to pay". UNKNOWN: `No rule loaded for this jurisdiction -- this app cannot advise you.` ENFORCEABLE: any text that does not start with `Time-barred` (UI wording is free, but it must show days remaining).

### 4.4 Reaper script (`reaperScript`)
Returns `null` unless verdict is TIME_BARRED.
`This debt appears to be time-barred under {rule.label}.` and, only if `rule.ceaseContactApplies`, the extra sentence ` Please cease contact about it.`
The script must not contain: `I owe`, `I will pay`, `acknowledge`, `admit`, `agree`, `promise`, `not legally required`. Tested.

## 5. Visual to data table (ties to product.md)

| Effect | Value | Formula |
|---|---|---|
| Cracks | days_until_renewal | 2.8 |
| Moss | annual_cost | 2.9 |
| Ghost opacity | days_since_last_use | 2.4 |
| Ghost height | prorated_paid_this_cycle | 2.5, 2.6 |
| Fog / ground | is_time_barred | 3.1 |
| Reaper position | expiry date | 3.1 |
| Lantern radius | priority_score | 2.10, 3.4 (radius scaling is a UI constant, written in design.md) |
| Inscription | cancelled_at + saved_amount | text only |

