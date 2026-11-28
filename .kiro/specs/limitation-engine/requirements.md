# Requirements: limitation engine (`src/engine/limitation.ts`, `rules.ts`)

Numbers: `docs/formulas.md` section 3. Wording: `.kiro/steering/legal-safety.md`.

- R-LIM-1: THE expiry date SHALL be the latest valid restart event (or the accrual date) plus `rule.years`.
- R-LIM-2: WHEN `today` is after the expiry date, THE verdict SHALL be TIME_BARRED. WHEN `today` equals the expiry date, THE verdict SHALL be ENFORCEABLE.
- R-LIM-3: THE daysRemaining SHALL be `day(expiry) - day(today)`, negative exactly when the verdict is TIME_BARRED.
- R-LIM-4: WHEN the jurisdiction id has no loaded rule, THE verdict SHALL be UNKNOWN, `rule` SHALL be null, and the verdict SHALL never be ENFORCEABLE.
- R-LIM-5: WHEN a rule says payment restarts the clock (`true` or `'varies'`), THE engine SHALL count `lastPayment`. IF it is `false`, THEN the engine SHALL ignore it.
- R-LIM-6: WHEN a rule says a written acknowledgment restarts the clock (`true` or `'varies'`), THE engine SHALL count `lastWrittenAck`.
- R-LIM-7: WHILE `restartOnlyBeforeExpiry` is true or `'varies'`, THE engine SHALL ignore a restart event dated after the expiry computed before it.
- R-LIM-8: THE engine SHALL ignore restart events dated before accrual or after `today`.
- R-LIM-9: THE paymentWarning SHALL be true only when `0 < daysRemaining <= 30` AND `restartByPayment` is true or `'varies'`.
- R-LIM-10: THE addYears step SHALL map Feb 29 plus N years to Feb 28 in a non-leap year.
- R-LIM-11: A later restart event SHALL never make a debt more time-barred (monotonic).
- R-LIM-12: WHEN the verdict is TIME_BARRED, THE `verdictLabel` SHALL read "Time-barred: a court case to collect this is likely barred. The debt may still exist."
- R-LIM-13: WHEN the verdict is TIME_BARRED, THE `reaperScript` SHALL state the debt appears time-barred under `rule.label`. It SHALL NOT admit the debt, acknowledge it or promise payment. It SHALL include a cease-contact sentence only if `rule.ceaseContactApplies`.
- R-LIM-14: IF the verdict is not TIME_BARRED, THEN `reaperScript` SHALL return null.
- R-LIM-15: THE rule set SHALL hold the India (Limitation Act 1963 Art. 19), California (CCP 337) and Texas (CPRC 16.004) rules, each with a `sourceNote`, and unverified details SHALL be marked UNVERIFIED.
