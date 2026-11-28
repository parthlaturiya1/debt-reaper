# F8 report (small fixes, branch fix/readme-live)

| # | Fix | Where | Test |
|---|---|---|---|
| 1 | More menu no longer floats over the Lantern button. On desktop it takes its own space in the header (was `position: absolute`). It also closes on an outside click. | `src/ui/styles/app.css`, `src/app/App.tsx` | `src/ui/f8.test.tsx`; `e2e/f8.spec.ts` checks no overlap at 1440, 1366, 390 and that an outside click closes it |
| 2 | "1 days" -> "1 day". Reused the existing helper `dayWord` (`src/app/model.ts`, already tested in `r4b.test.tsx`) instead of adding a second one. Fixed the remaining raw spots: the add-subscription status line, Tombstone label, tour caption. | `App.tsx`, `Tombstone.tsx`, `src/app/tour.ts` | `f8.test.tsx` |
| 3 | Tour end title no longer leaves "fact." alone on a line (L6 in review-7): `text-wrap: balance` on `.tour-end p`. | `app.css` | `f8.test.tsx` (CSS rule present). Visual check at 1366 not re-shot. |

## Results
- vitest: 276 passed (273 before + 3 new)
- tsc --noEmit: clean. build: passes.
- Playwright (1 worker): 13 passed. They were the 3 new tests plus the existing Lantern demo, phone More, legend, tour (desktop, phone, ?tour=1, reduced motion), F4 B2 More and F5 tour-end specs.

## Not done
- Engine strings (`priority.ts` "Unused N days") not touched, as told. They can still say "Unused 1 days" if a subscription is unused exactly 1 day.
- No new deps, no engine logic edits. Did not run Lighthouse or the full e2e suite.

## Commit
6a8992c on `fix/readme-live` (pushed to origin/fix/readme-live only).


