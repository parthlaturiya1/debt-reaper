# Tasks: renewal engine

`[x]` means the code and a test exist in the repo today. `[ ]` means open. Tests run with `npm.cmd test` (vitest).

- [x] 1. Types and constants
  - `src/engine/types.ts`, `src/engine/config.ts`.
  - _Requirements: R-REN-1, R-REN-11, R-REN-13_
- [x] 2. Date math
  - `parseDay`, `formatDay`, `diffDays`, `addYears`, `addMonthsClamped` in `src/engine/dates.ts`.
  - Tests: `src/engine/dates.test.ts`.
  - _Requirements: R-DATE-1, R-DATE-2, R-REN-3_
- [x] 3. Annual cost
  - `annualCost` in `src/engine/renewal.ts`. Tests: `renewal.test.ts` (Netflix 18600, zero, INR).
  - [x] 3.1 Property tests: linear, non-decreasing, order independent. `properties.test.ts`.
  - _Requirements: R-REN-1, R-REN-2_
- [x] 4. Days until renewal
  - `daysUntilRenewal`. Tests: 2 days, 0 days, overdue, never negative across a month end.
  - _Requirements: R-REN-3_
- [x] 5. Days since last use
  - `daysSinceLastUse`. Tests: 94 days, null gives 365, future date gives 0.
  - _Requirements: R-REN-5, R-REN-6_
- [x] 6. Ghost opacity
  - `ghostOpacity`. Tests at 59, 60, 94, 213, 364, 365, 900 days and never used.
  - [x] 6.1 Property test: monotonic, strictly increasing between 60 and 365. `properties.test.ts`.
  - _Requirements: R-REN-7, R-REN-8, R-REN-9_
- [x] 7. Prorated cycle payment and ghost height
  - `proratedPaidThisCycle`, `ghostHeight`. Tests: 1447, 0, overdue full amount, weekly 400, clamp to 1.
  - _Requirements: R-REN-10, R-REN-11_
- [x] 8. Cracks, moss and urgency
  - `crackCount`, `mossLevel`, `urgencyMultiplier`. Tests: `it.each` tables in `renewal.test.ts`.
  - _Requirements: R-REN-12, R-REN-13_
- [ ] 9. Advance a renewal by one cycle
  - Add a function in `renewal.ts` that uses `addMonthsClamped` with the anchor day (Jan 31, Feb 28, Mar 31), plus a test. Only the helper and its table test exist today (`dates.test.ts`).
  - _Requirements: R-REN-4_
- [x] 10. Feb 29 rule
  - `addYears('2024-02-29', 3)` gives `2027-02-28`. Test in `dates.test.ts`.
  - _Requirements: R-DATE-1_
- [x] 11. JSON round trip
  - `annualCost` and `ghostOpacity` are equal after a JSON round trip. `properties.test.ts`.
  - _Requirements: R-PRI-10 (shared)_
