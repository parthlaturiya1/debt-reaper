# F4 report: review-3 bugs and fixes, share preview, rule text

Base `acd90c0`. Commits (local, not pushed, no branch switch): `9b59e35` rule text, `bc2f42d` code + tests, `2d3a2a6` screenshots + fps data, plus the commit that adds this report. `src/engine/renewal.ts` (owner's lines) and `crew-app/` never staged.

## Bugs and fixes

| Item | Status | Evidence |
|---|---|---|
| B1 ghost over wrong stone | Done | Cause: a ghost lifts to clear a stone of the row above, so it ends up above that stone's x neighbour. x of the ghost was already its own stone's x (the ghost is a child of its stone). Fix: a lifted ghost now shows its stone's name above "unused Nd" (name drawn by CSS `attr()` so the button's accessible name is unchanged, axe 0). Test: e2e "F4 B1" adds Zombie Gym (never used) and checks every ghost centre is within 6 px of its own stone centre and that every lifted ghost carries a name. Shot: `docs/screenshots/desktop-quick-add-result.png`. Limit: the ghost still sits visually over the other stone; it is now labelled, not moved. |
| B2 More stays open | Done | More closes after any button in it, on view change, on Esc (focus returns to More). Tests: e2e "F4 B2" (Save PNG, Table view, Esc), unit `src/ui/f4.test.tsx`. |
| B4 PNG plainer than app | Done | Names wrap to 2 lines (cut only after that), ghosts drawn as ghost shapes with an "unused Nd" tag, drawn after the stones. Unit test `twoLines`. Sample: `docs/screenshots/exported-graveyard-sample.png`. Still no fog. |
| B5 Debt Fog | Done | Column width now fits the stage (min 120 px, max 176); 7 debts: scrollWidth <= clientWidth (e2e "F4 B5"). A debt older than the scale is drawn as a fog block clipped at the top edge down to the Reaper, chip kept (test: a clipped block with fog > 0). Shot: `desktop-fog-seven.png`. Limit: more than about 7 debts at 1440 wide still scroll sideways (comment `shortcut` in FogView). |
| Fix 1 | Done (as B1) | |
| Fix 2 | Done (as B2) | |
| Fix 3 | Done (as B5) | mapping row added |
| Fix 4 | Done (as B4) | |
| Fix 5 tour end card facts | Done | `src/app/proof.ts`: "264 unit tests and 21 browser tests pass", "0 requests to other sites (e2e CSP test)", "59.8 fps over the whole tour (software rendering)". Numbers are from this report's runs. They are typed constants, so they go stale if tests change. |
| Fix 6 tour ends on Add yours | Done | End step returns to Graveyard and opens the Haunt yourself drawer behind the end card. Shot `phone-tour-end.png`. If the user began the tour on Debt Fog, the drawer is lost when the view is restored. |
| Fix 7 gloss in tour Fog caption | Already present, unchanged | Caption already says "Fog means a court case is likely barred." (typed in `tour.ts`, not read from rules.ts). |
| Fix 8 | Not mine | owner's `renewal.ts` |
| Fix 9 bigger Reaper | Done | 108x132 -> 132x160, same boundary position. |
| Fix 10 phone screenshots | Done (screenshots only) | `phone-quick-add.png`, `phone-quick-add-result.png`, `phone-tour-cancel.png`, `phone-tour-end.png`; README link is not mine. |

## Rule text (rules.ts, text fields only)

A3 gives label/sourceNote/restartGloss; it has no restartWarning, so I wrote those (hedged). Labels unchanged. No verdict, number or test assertion on a verdict changed.

| Rule | Field | Before | After |
|---|---|---|---|
| India Art. 19 | restartWarning | "A payment or a written acknowledgment may restart the clock in some places. Read before you reply." | "A signed acknowledgment, or a payment you sign for, may restart the clock, but only if made before the date. Read before you reply." |
| India | restartGloss | "paying can start the clock again." | "a signed letter, or a payment you sign for, can start the clock again." |
| India | sourceNote | Sec. 18/19 summary | A3 text: part payment counts only with a signed acknowledgment; after expiry only a new signed promise (Contract Act 25(3), secondary); Art. 20 not checked; UNVERIFIED kept |
| California CCP 337 | restartWarning | same generic text | "A signed writing may restart the clock. A payment alone does not. Read before you reply." |
| California | restartGloss | "paying can start the clock again." | "a payment alone does not start the clock again. A signed writing can." (A3 wording changed to keep the existing "clock again" test) |
| California | sourceNote | CCP 337, 339, 360.5 | A3 text: CCP 360 (mirror) + 360.5, Reg F 1006.26(b) read on Cornell, FDCPA 1692c(c) UNVERIFIED |
| Texas | restartWarning | same generic text | "A written, signed acknowledgment may restart the clock, but not for a debt buyer. Read before you reply." |
| Texas | restartGloss | "paying can start the clock again." | "it depends who is collecting. A debt buyer cannot start the clock again by payment or by a promise." |
| Texas | sourceNote | 16.004, 16.051, 16.065, 392.307 | A3 text: 16.004(a)(3), 16.065 written and signed, Fin. Code 392.307(c)-(d) debt buyer, non-buyer UNVERIFIED |

Test text changed: `e2e/demo.spec.ts` restart-warning assertion (India text pinned) updated to the new India text. No other assertion changed. New unit tests in `src/ui/f4.test.tsx` pin the A3 facts.

## Share preview

`index.html`: title, description, Open Graph and Twitter card tags, SVG ghost favicon (`public/favicon.svg`), 1200x630 `public/og-image.png` (screenshot of the app by `scripts/shots-f4.mjs`). All URLs relative. `vite.config.ts` `base: './'`: build and all 21 e2e pass (e2e runs the dev server; `vite preview` of the build ran the tour, screenshots and fps). Limit: Open Graph crawlers need absolute image URLs. Set absolute `og:image` / `twitter:image` to the final Pages URL in the README/Pages item.

## Numbers

| Check | Result |
|---|---|
| vitest | 17 files, 264 tests passed (256 before, +8) |
| tsc --noEmit | clean |
| build | ok, JS 292.9 kB, 91.75 kB gzip |
| Playwright | 21 of 21 passed (18 before, +3); axe 0 on desktop and 390x844 in the existing view tests; scrollWidth <= innerWidth at 390 in tour and view tests |
| fps whole tour | desktop 59.8 (p95 16.7 ms, worst 49.9), phone 59.9 (p95 16.7, worst 33.3); quick-add rise 59.6 / 59.6 |
| Machine | i5-1334U, 12 cpus, 3.9 GB free, machine CPU about 30% busy during the run, headless Chromium software rendering (a floor, not a GPU result). `docs/verification/f4-fps.json`, `scripts/measure-f4.mjs` |

## Not checked / unverified

- Legal text is still not read on primary pages; UNVERIFIED stays on screen.
- I looked at 4 images (desktop quick-add result, fog with 7 debts, og-image, phone tour end); I did not open the other refreshed screenshots one by one.
- Lighthouse not rerun; real GPU, real phone and screen reader not run.
- Share image checked only as a file; no crawler preview test.
- The ghost-over-stone overlap in B1 is labelled, not removed.
