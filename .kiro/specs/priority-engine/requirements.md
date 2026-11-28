# Requirements: priority engine (`src/engine/priority.ts`)

Numbers: `docs/formulas.md` sections 2.7, 2.10, 3.4, 4.

- R-PRI-1: THE subscriptionPriority SHALL be `min(1, annual/ref) * min(d,365)/60 * urgency`.
- R-PRI-2: THE urgency multiplier SHALL be 3.0 for renewal in 0..3 days, 2.0 for 4..7, 1.5 for 8..30, 1.0 otherwise.
- R-PRI-3: THE debtPriority SHALL be `min(1, amount/ref) * risk * proximity` with risk ENFORCEABLE 1.0, UNKNOWN 0.6, TIME_BARRED 0.3.
- R-PRI-4: THE proximity multiplier SHALL be 2.0 for an enforceable debt with 0..30 days left, 1.5 for 31..90, 1.0 otherwise, and 1.0 for TIME_BARRED and UNKNOWN.
- R-PRI-5: THE normalization SHALL use fixed constants only, so adding an item never changes another item's score.
- R-PRI-6: THE rankItems SHALL sort by score descending and break ties by id ascending, giving a strict total order.
- R-PRI-7: WHEN an item is appended, THE relative order of existing items SHALL stay the same.
- R-PRI-8: THE lanternReason SHALL build the one-sentence reason (for example "Unused 94 days, renews in 2 days, $186/yr.").
- R-PRI-9: THE formatMoney SHALL print whole amounts without decimals and others with 2 decimals.
- R-PRI-10: THE engine outputs SHALL be identical after a JSON round trip of the input.
