# Debt Reaper plan review (R0)

Reviewed: `MASTER-PROMPT.md` and the round plan R1 to R5. Review only. Legal points come from web search, not a lawyer. Verify before you ship.

## Top 10 flaws and fixes

1. **`paymentRestartsClock: boolean` is wrong in law.**
   - India: Sec 18 (written, signed acknowledgment) and Sec 19 (part payment, with a signed acknowledgment) give a fresh period only if made BEFORE the period ends. After expiry, the debt needs a new written promise under Contract Act Sec 25(3).
   - Texas: Fin. Code 392.307 says a payment does not restart the clock for debt buyers. A written acknowledgment can revive it (Tex. CPRC 16.065).
   - California: CCP 337 gives 4 years. A new period needs a signed writing (CCP 360.5). A payment alone does not do it.
   - Fix: replace the boolean with `restartByPayment`, `restartByWrittenAck` and `restartOnlyBeforeExpiry` (each `true | false | 'varies'`). Show the warning text per rule. Add `lastPayment` and `lastWrittenAck` to `Debt`.

2. **The clock start is wrong.** India runs from the day the cause of action starts (loan made, or demand made, or default). It does not run from `lastActivity` alone. Art 19 and Art 20 differ on this, so check the article text. US clocks run from default or last payment, and the rule varies. Fix: add `accrualDate` and `accrualBasis` to `Debt`. Compute `expiry = max(accrual, valid restart events) + years`. Note that a time-barred debt is not erased. Limitation bars the remedy (the lawsuit), not the debt. Say "cannot be sued on", not "not required to pay".

3. **"You are not legally required to pay this" is a risky sentence.** It is false in India and the US, where the debt still exists. It is also in the product's key demo frame. Fix: use "Time-barred: a court case to collect it is likely barred. The debt still exists." Keep the rule and source on screen.

4. **The Reaper script can harm the user.** "Please cease contact" is a US-only right (FDCPA 1692c). A written reply can also count as an acknowledgment. Fix: the script must only say the debt is time-barred, and must NOT admit the debt or promise a payment. Add a legal-safety.md line and a test on the script text. Hide the script for jurisdictions where it does not apply.

5. **Money units are not defined.** Master says "minor units, integer" for `Subscription.amount`, but `Debt.amount` has no unit. The mixed currency (INR and USD) example "$186/yr" is not handled. `annualCost` for weekly x52 is not exact (52.18 weeks). "amount_normalized" is not defined. Fix: one `Money = { minor: number; currency: string }` type. State that weekly is x52 by decree (documented). Say that priority normalizes within the same currency only, or add a fixed demo exchange rate in config.

6. **Dates and timezone are undefined.** `Date` and ISO strings mix local time and UTC. "Millisecond boundary" for the verdict flip contradicts day-level dates. "today <= expiryDate" depends on the time of day. Fix: use calendar days as `YYYY-MM-DD` strings. Inject `today` as a string. Compute in UTC date math. Verdict is TIME_BARRED when `today > expiryDate` (the expiry day itself is still enforceable). Write this boundary into the spec and test it. Define the leap rule: Feb 29 + 3 years = Feb 28 (or Mar 1, pick one and cite). Define month-end for renewal: Jan 31 -> Feb 28 -> Mar 28 or Mar 31?

7. **Formulas are undefined, so tests cannot be written in R1.**
   - `prorated_paid_this_cycle`: not in any signature (`ghostHeight` hides it). Define it: `amount * elapsedDaysInCycle / cycleDays`, clamped 0..1 after dividing by the largest value.
   - `ghostOpacity` between 60 and 365: "strictly increasing" needs a formula (linear?).
   - `risk_weight`, `proximity_to_expiry_multiplier`, `urgency_multiplier`: no numbers.
   - Cracks and moss scales: no formula.
   - Priority mixes money (a number in minor units) with debt dollars. Normalization may break "adding an item never changes the order of the others" (normalizing by a total changes when you add an item). Fix: normalize by a fixed constant, or use rank-only. Add a `formulas.md` with every constant, plus worked examples as test fixtures. R1 cannot ship failing tests without it.
   - The Lantern example reasons ("94 days, renews in 2 days") need a text builder in the engine, not the UI.

8. **The `UNKNOWN` verdict is missing.** `Verdict` has only two values, but "unknown jurisdiction" is required. A DEFAULT entry "returning UNKNOWN" plus "never ENFORCEABLE" conflicts with the type. Fix: add `'UNKNOWN'` to `Verdict`. Make `rule` nullable. Priority for UNKNOWN gets a defined weight. Property test: later activity never makes a debt more time-barred conflicts with accrual and restart rules (fix with the new fields in 1 and 2).

9. **Hook format and scope.** Kiro hooks are JSON/`.kiro.hook` files in `.kiro/hooks/` with an event (e.g. file save, pre tool use), file patterns and an action (ask agent or run a shell command), not `.md` files. "Block commit" is not a hook feature: use a git pre-commit script, or an agent hook that only warns. Verify the format against the current Kiro docs before R1. `decoration-audit` as an agent-prompt hook is fine. Also: "touching src/ui/ = failed day 1" but hooks reference `src/ui/**` and `src/engine/internal/` that do not exist yet; create the folders in R1 with no code, and keep the pre-commit import check a script test.

10. **Round handoffs and sequencing risks.**
    - R1 writes failing tests, R2 makes them pass. R2 will change tests when formulas are unclear (see 7): lock tests as read-only in R2, and let only the conductor approve a spec change.
    - Spec (R1) must come before the tests. The engine API (types) must be in R1 as `src/engine/types.ts` stubs so tests compile.
    - R3 and R4 share the `data` model (localStorage, CSV parser, Table view). Define the `AppState` shape and CSV columns in R1. CSV needs money units, currency, dates and jurisdiction columns, and a quoting rule (the "~30-line parser" will break on commas in names). The `demo-data.csv` is in R5 but R3 needs it: move it to R2.
    - axe on "all three views" needs a Playwright setup in R3, while the master asks for ONE Playwright flow in R4. Use `jest-axe`/`vitest-axe` on jsdom for R3 (it cannot check contrast; run contrast in the one Playwright run). Memory is tight, so run Playwright only in R4.
    - `today` must come from a fixed demo date, or the demo (Netflix 94 days, fog crossing) changes tomorrow. Add a `DEMO_TODAY` constant and a "date scrubber" is out of scope: the 17 to 24 s demo scene "fog appears as the date crosses the boundary" needs it. Decide now: allow a demo date input in Debt Fog (it is not a new view).
    - Also a licence point: README needs "Kiro features used" and Sameer Ali judge wish suggests open data; keep it as is.

## Ruleset accuracy table (illustrative, verify each)

| Rule | Years | Source to cite | Note |
|---|---|---|---|
| India, money lent (Art 19) | 3 | Limitation Act 1963, Sch. Art 19 | Check Art 19 vs 20 start point. Sec 18/19 only before expiry |
| California, written contract | 4 | CCP 337 | Oral: 2 yrs (CCP 339). Revival: CCP 360.5, signed writing |
| Texas, debt | 4 | CPRC 16.004, 16.051 | Fin. Code 392.307 (payment does not revive for debt buyers) |
| Other US state | varies | its statute | Mark "illustrative"; one with 6 yrs is fine |

Sources: [Bay Legal on California](https://baylegal.com/time-barred-debt-california/), [Texas State Law Library](https://guides.sll.texas.gov/debt-collection/time-barred-debts), [Wilson Legal on Texas revival](https://www.wilsonlegalgroup.com/blogs/business-law/avoiding-time-barred-debt-in-texas), [Supreme Court note on Sec 19/20 (Sant Lal Mahton)](https://www.patnahighcourt.gov.in/ILR/viewpdf.aspx?ID=OTM2Ng%3D%3D-7bZXKKhtFCQ%3D&T=EN), [Drishti on Sec 18](https://www.drishtijudiciary.com/to-the-point/ttp-limitation-act/acknowledgment-and-payment-of-debt-or-of-interest-on-legacy). Content was rephrased for compliance with licensing restrictions.

Not checked: the exact Art 19/20 wording, state statutes beyond CA and TX, the current Kiro hook schema (read from memory, not from docs).
