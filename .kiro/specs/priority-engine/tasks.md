# Tasks: priority engine

`[x]` means the code and a test exist in the repo today. Tests: `src/engine/priority.test.ts` unless noted.

- [x] 1. Subscription priority
  - `subscriptionPriority`. Tests: Netflix 0.7285, 40 days, used today, norm cap, never used.
  - _Requirements: R-PRI-1_
- [x] 2. Urgency multiplier
  - `urgencyMultiplier` in `renewal.ts`. Tests: `it.each` table in `src/engine/renewal.test.ts`.
  - _Requirements: R-PRI-2_
- [x] 3. Debt priority
  - `debtPriority`: risk weights and proximity. Tests: enforceable 90 days (0.75), 12 days (1.0), time-barred (0.15), unknown (0.30), INR scale, amount cap.
  - The exact 31-day and 30-day edges are not tested on their own.
  - _Requirements: R-PRI-3, R-PRI-4_
- [x] 4. Fixed normalisation
  - Reference constants in `config.ts`. Test: appending an item does not change others' scores.
  - _Requirements: R-PRI-5_
- [x] 5. Ranking
  - `rankItems`: score descending, id ascending. Tests: sort, tie break, input-order independence, empty list.
  - _Requirements: R-PRI-6_
- [x] 6. Stable under append
  - Example test plus a fast-check property in `src/engine/properties.test.ts`.
  - _Requirements: R-PRI-7_
- [x] 7. Lantern reason
  - `lanternReason`. Tests: Netflix, 1 day, today, overdue, enforceable, time-barred, unknown, no "not legally required".
  - _Requirements: R-PRI-8_
- [x] 8. Money format
  - `formatMoney`. Tests: `it.each` table in the `formatMoney` block.
  - _Requirements: R-PRI-9_
- [x] 9. One shared Lantern in the UI
  - `src/ui/Lantern.tsx`, `fullRanking` in `src/app/model.ts`. Test: `src/ui/fog.test.tsx` "shared Lantern ranks both domains".
  - _Requirements: R-PRI-6, R-PRI-8_
- [ ] 10. JSON round trip for ranking
  - `properties.test.ts` covers `evaluateDebt`, `annualCost` and `ghostOpacity`. It does not cover `rankItems`, `subscriptionPriority` or `lanternReason`. Add them.
  - _Requirements: R-PRI-10_
- [ ] 11. Edge tests for proximity
  - Add cases for exactly 30, 31, 90 and 91 days left.
  - _Requirements: R-PRI-4_
