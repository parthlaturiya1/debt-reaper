# Requirements: renewal engine (`src/engine/renewal.ts`, `dates.ts`)

Numbers: `docs/formulas.md` section 2. Dates are `YYYY-MM-DD`. `today` is passed in.

- R-REN-1: WHEN `annualCost` is called, THE engine SHALL return `amount.minor * 52/12/4/1` for weekly/monthly/quarterly/yearly. (monthly 1000 -> 12000)
- R-REN-2: THE annualCost SHALL be non-decreasing in `amount.minor`, linear in it, and independent of list order when summed.
- R-REN-3: WHEN `daysUntilRenewal` is called, THE engine SHALL return `day(nextRenewal) - day(today)`, so a future renewal is never negative.
- R-REN-4: WHEN a renewal is advanced by one cycle, THE engine SHALL keep the anchor day and clamp to the last day of the month (Jan 31 -> Feb 28 -> Mar 31).
- R-REN-5: WHEN `lastUsed` is null, THE engine SHALL treat days since last use as 365.
- R-REN-6: IF `lastUsed` is after `today`, THEN `daysSinceLastUse` SHALL be 0.
- R-REN-7: WHILE days since last use is below 60, THE ghostOpacity SHALL be 0.
- R-REN-8: WHEN days since last use is 60 or more and below 365, THE ghostOpacity SHALL be `0.15 + 0.85*(d-60)/305`, strictly increasing.
- R-REN-9: WHEN days since last use is 365 or more, THE ghostOpacity SHALL be 1.
- R-REN-10: THE proratedPaidThisCycle SHALL be `round(amount * elapsed / cycleDays)` with elapsed clamped to 0..cycleDays.
- R-REN-11: THE ghostHeight SHALL be proratedPaidThisCycle over a fixed per-currency reference, clamped to 0..1.
- R-REN-12: THE crackCount SHALL be 0 above 30 days and `ceil(5*(30-d)/30)` (max 5) within 30 days.
- R-REN-13: THE mossLevel SHALL be annual cost over a fixed per-currency reference, clamped to 0..1.
- R-DATE-1: WHEN `addYears` lands on Feb 29 in a non-leap year, THE engine SHALL return Feb 28.
- R-DATE-2: IF a date string is not a real calendar day, THEN `parseDay` SHALL throw.
