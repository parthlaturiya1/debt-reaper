# F3 report: Haunt yourself, Judge tour, Save my graveyard, header polish

Base: `289e0b2`. Commits are local, nothing pushed, no branch switch. `src/engine/renewal.ts` (owner's uncommitted lines) was never staged.

## Done (with evidence)

| # | Item | Evidence |
|---|---|---|
| 1 | Haunt yourself: quick-add drawer for a subscription (Graveyard legend row) and a debt (Debt Fog legend row). Name, amount, currency, cycle, next renewal, last used or "Never used"; debt: label, amount, currency, last activity, place (rules from `RULES`, or "no rule loaded" -> UNKNOWN, "This app cannot advise you"). Clear messages per field, focus to the first bad field, saved to localStorage, "Clear my data (back to demo)" under More. | `src/app/haunt.ts` (pure checks), `src/ui/QuickAdd.tsx`. Unit: `src/ui/f3.test.tsx` (validation, add -> stone + headline `$774`, errors, axe 0 with errors, debt UNKNOWN, clear). E2E: "F3 quick-add" (headline `$4254` for a 300/mo unused item, reload keeps it, clear removes it, axe 0 with errors and with debt form open). Screens: `docs/screenshots/desktop-quick-add.png`, `desktop-quick-add-result.png`. Values go only through the engines (`subVMs`, `evaluateDebt`). |
| 2 | Judge tour: "Take the 30-second tour" button and `?tour=1`. Steps: intro line + $654, Lantern on Netflix, cancel ($654 -> $468), Reveal on 3 s, Debt Fog (barred count), Cross the boundary (14 days left -> 10 days past), Reaper card, end card "Every ghost is a real financial fact.". Captions come from the engines (`src/app/tour.ts`). Pause/Play, Next, Stop, Esc stops, Stop button gets focus. Reduced motion: stepped slides, Next, Done, no timers. Tour runs on demo data in memory only; the user's data is restored at the end and storage is not written during the tour. | `src/ui/Tour.tsx`, `src/app/tour.ts`. Unit: captions test (numbers), Esc restores data and storage string unchanged, reduced motion stepping, autoplay with fake timers. E2E: tour to the end card on desktop and 390x844 (no sideways scroll at each step, axe 0 on the card step, `Mine` item restored, headline `$714` = 654 + own 60), `?tour=1` + Esc, reduced motion. Screens: `desktop-tour-lantern/cancel/cross/card.png`. Length: 8 steps sum 26.9 s (end card at 23.4 s). |
| 3 | Save my graveyard: More -> "Save graveyard as PNG". Canvas drawn from state, headline, demo date, tagline, "Demo, not legal advice". File `debt-reaper-graveyard-YYYY-MM-DD.png`. No network. | `src/ui/exportPng.ts`. Unit: data URL starts with `data:image/png;base64,`, texts drawn, filename. E2E: real download, PNG magic bytes `89504e47...`, size over 8 KB, 0 foreign requests. Sample: `docs/screenshots/exported-graveyard-sample.png` (1200x675). |
| 4 | Polish: legend under the stage is fully visible at 1440x900 (legend bottom 851 px, footer top 854 px). Header: views row, then Reveal / Take the tour / More; Import CSV, Load demo, Clear, Save PNG, Replay intro, Speed and the demo date sit in the More menu (all sizes). Hero frame has no new clutter. Also fixed a phone sideways scroll when the Lantern card is open (found by the tour test). | E2E "legend is not cut by the footer"; new `docs/screenshots/desktop-graveyard.png`. Phone: first stone still inside the first screen (existing e2e green). |

Mapping rows added in `.kiro/steering/product.md`: quick-add drawer, saved picture, tour caption and end card, new stone rises, tour step changes.

## Numbers

| Check | Result |
|---|---|
| vitest | 16 files, 256 tests passed (240 before, +16 new) |
| tsc --noEmit | clean |
| build | ok (JS 289.9 kB, 90.7 kB gzip) |
| Playwright | 18 of 18 passed (11 old, 7 new), axe 0 on desktop and 390x844 |
| scrollWidth <= innerWidth at 390 | yes, at every tour step and in every earlier test |
| fps, whole tour (23.9 s) | desktop 59.5 (p95 16.8 ms, worst 83.3 ms); phone 59.9 (p95 16.8, worst 33.3) |
| fps, quick-add rise | desktop 59.3; phone 58.9 |
| Machine | i5-1334U, 12 cpus, free memory 2.6 GB, machine CPU about 33% busy during the run, headless Chromium software rendering: a floor, not a GPU result. Data: `docs/verification/f3-fps.json`, script `scripts/measure-f3.mjs` |

## Changed existing tests
- `e2e/demo.spec.ts` intro replay test now clicks More first (Replay intro moved into More). No assertion was weakened.
- No unit test was changed.

## Not done / unverified
- Phone screenshots of the quick-add and the tour were not refreshed (desktop only). Phone is covered by e2e checks (fit, axe), not by new images.
- Exported PNG: a ghost can overlap a stone of the row behind it (simple drawing, no layout engine). Names are cut with "...".
- Amounts assume 2 decimals (no JPY/KWD rules), commented in `haunt.ts`.
- Tour clicks the real Cross button and Reaper by CSS selector; if those class names change, the tour test fails.
- Not checked: real GPU or phone, screen reader, Lighthouse for the new UI, the live link (not mine).
- The Debt Fog legend-row layout was checked by e2e only, not by a new screenshot.

## Commits
`4116aaf` (main F3 code and tests); a second commit with the layout fix, e2e, screenshots, report and measure script follows (see git log).
