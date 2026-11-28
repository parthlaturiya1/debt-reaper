# F6 report: review-5 code fixes 2 to 8, proof.json

Not pushed. No branch switch. No engine edits. No new dependency. README and docs/submission untouched.
Rows below are read by `scripts/gen-proof.mjs`. Keep the row format.

| vitest | 19 files, 272 tests passed |
| Playwright | 34 of 34 passed |
| foreign requests | 0 |

Code commit: `a9d3b7f` (local). Data, screenshots and this report are in the commit after it.

## Fixes

| # | Fix (review-5) | Status | Evidence |
|---|---|---|---|
| 1 (script side only) | `scripts/gen-proof.mjs` also writes `docs/verification/proof.json` (unit and browser counts, foreign requests, fps, newest Lighthouse scores, source file names) | Done | `docs/verification/proof.json`. Unit test in `src/ui/f6.test.tsx`. README not edited (other worker). |
| 2 | Stage fits 1366x768 | Done | `GraveyardView.tsx` measures the room left above the fixed footer and scales the stage (transform) when it does not fit (floor 0.7). Probe `scripts/fit-probe.mjs`: at 1366x768 the lowest stone bottom is 667 px, footer top 722 (before: 748 vs 722). At 1280x720: 623 vs 674. At 1440x900 no scale (748 vs 854). e2e `F6 graveyard fits WxH` at 1440x900, 1366x768, 1280x720: all 9 stones above the footer, axe 0, scrollWidth <= innerWidth. Screenshots `docs/screenshots/desktop-1366x768.png`, `desktop-1280x720.png`, `desktop-1440x900.png`. |
| 3 | Add drawer does not cover stones | Done | `app.css`: the drawer is in the flow under the stage on desktop. e2e: drawer top >= stage bottom. Focus still moves into it, so the browser scrolls it into view after the tour. |
| 4 | Reveal does not shift the page | Done | The headline note floats over the empty top-left sky of the stage instead of wrapping the head row. e2e: stage top is the same (+/- 1 px) before and after pressing R. Seen at 1440x900 (no collision with stone notes). Existing reveal-overlap tests pass. |
| 5 | PNG | Partly done | Leader lines skip any part that passes within 8 px of another stone (Meal-kit line no longer runs along Hotstar). Size is now 1200x630 (`PNG_H`), `og:image:height` is 630, `public/og-image.png` is that file (checked: 1200 x 630). Viewed `exported-graveyard-sample.png`. NOT done: Amazon Prime still sits far right, because its x comes from the days-to-renewal scale (a data position; moving it would change the mapping row). |
| 6 | Status line | Done | Cleared on every view change. Cross the boundary now says "Demo date moved to YYYY-MM-DD." Unit test and e2e (`F6 status line`). |
| 7 | Lighthouse | Done, measured | See below. Median performance 98, so no trace or main-thread cut was needed. |
| 8 | Gloss of "time-barred" in the tour | Done | Tour step 5 caption: "...time-barred on DATE. Time-barred means too old for a court to enforce, likely. That is the fog." Unit test. |

## Numbers

| Check | Result |
|---|---|
| vitest | 19 files, 272 tests passed (267 + 5 new in `f6.test.tsx`) |
| tsc --noEmit | clean |
| build | ok (JS 296.1 kB, 92.8 kB gzip) |
| Playwright | 34 of 34 (28 + 6 new). axe 0 on desktop 1440x900, 1366x768, 1280x720 (new) and on the existing phone 390x844 tests. scrollWidth <= innerWidth asserted at the three laptop sizes and in the 390 tests. |
| fps, whole tour (`f6-fps.json`, headless software rendering, machine CPU 21% busy during the run) | desktop 59.9 (worst frame 33 ms), phone 60.0 (worst 17 ms); quick-add 59.7 and 59.6 |
| Lighthouse 13.6.0, mobile defaults, `vite preview`, `?nointro`, headless shell, 3 runs (`f6-lighthouse-run1..3.json`; `f6-lighthouse.json` is a copy of run 3) | performance 88, 98, 98. Accessibility 100, best practices 100, SEO 91. TBT 484, 157, 176 ms. LCP and FCP about 760 ms. CLS 0.017 to 0.019 |
| Machine load during Lighthouse | CPU 34 to 43% before each run, 20 to 28% after (other workers were running). Lighthouse benchmark index about 2000 (F5 run: 804). Run 1 was a cold start. |

## Tests added

`src/ui/f6.test.tsx` (poster is 1200x630, tour gloss, status line cleared, date-moved line, proof.json). `e2e/demo.spec.ts`: three fit tests, Reveal no shift, drawer below stage, status line.

## Not verified

- Scaling at 1366x768 is 0.86 and at 1280x720 about 0.77, so text there is 12 px and 11 px (below the project's 14 px floor). Axe passes, but a person has not read it on a real laptop. A compact row layout would avoid the shrink.
- The ghost-to-stone line on screen can still touch a neighbour stone when a ghost is lifted (only the PNG was changed).
- Amazon Prime alone at the far right (see fix 5).
- The CPU was not idle (other workers); the Lighthouse numbers are for a 20 to 40% loaded machine, in headless software rendering. Real GPU and real phone not tested.
- Drawer placement on the phone unchanged (already in flow).
- Crossing path in the new unit test is conditional on the selected debt; the e2e test covers it.
