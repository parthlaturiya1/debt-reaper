# F5 report: review-4 code fixes 3 to 10

Not pushed. No branch switch. No engine edits. One `package.json` change: two script entries (`gen:proof`, `prebuild`) for fix 4. No dependency change.
Test rows below are read by `scripts/gen-proof.mjs` for the tour end card. Keep the row format.

| vitest | 18 files, 267 tests passed |
| Playwright | 28 of 28 passed |
| foreign requests | 0 |

## Fixes

| # | Fix | Status | Evidence |
|---|---|---|---|
| 3 | Saved PNG and og-image: clean poster | Done | `114ae9d`. `exportPng.ts` now uses the screen's `layoutStage`, scaled to fit. Ground band and whole stone bases show. Names shrink (14 to 9 px) or use 2 lines, never "...". Every ghost tag has the stone name plus unused days, sits above its own stone, with a dashed line down to it. Tags that would touch step up. Opened `docs/screenshots/exported-graveyard-sample.png` (1200x675): all 10 names whole, no stone cut. `public/og-image.png` is that same poster (was a cropped screenshot); `og:image:height` is now 675. Tests: `src/ui/f5.test.tsx` (no "..." in any drawn text; every ghost name and "unused Nd" drawn; `fitLines` shrinks before cutting). |
| 4 | Tour end card | Done | `9da86a3`. Opaque overlay (`--bg-0`) plus a bordered solid panel. Add-yours drawer stays closed behind it and opens on Done (button or timer). Proof numbers come from `src/app/proof.generated.json`, written by `scripts/gen-proof.mjs` from the newest `docs/verification/fN-report.md` rows and `fN-fps.json`; `npm run build` runs it first (`prebuild`). A unit test fails if the JSON differs from what the reports say now. Seen in `docs/screenshots/desktop-tour-end.png`. e2e: reduced motion (Next x7, overlay opaque, drawer `aria-expanded=false`, Done opens it, axe 0) and full speed at 390 (drawer closed, 3 facts, no sideways scroll). |
| 5 | Card into view and focused | Done | `d226245`. `FogView.tsx` scrolls `#response-card` to the top and focuses it (instant under reduced motion). e2e desktop and 390x844: card top on screen, focus inside the card, scrollWidth <= innerWidth. |
| 6 | Tests | Done | e2e now 28 (was 21). New: tour end under reduced motion, tour end at 390, card scroll (x2), source fold and reveal-overlap, og tags, ghost line. Debt quick-add (existing F3 test) and PNG ghost names (unit, `f5.test.tsx`) stay. PNG names are checked on the drawn text, not on pixels. |
| 7 | Fold source text | Done | `d226245`. "Rule and source" shows the rule lead, an UNVERIFIED tag, and "Read the source" (full text, unchanged). The tag is CSS text, so the old `/UNVERIFIED/` test still matches once. No test weakened. |
| 8 | Ghost-to-stone line | Done | `d226245`. Thin dashed line from a lifted ghost to its own stone (only when lifted). Mapping row added in `.kiro/steering/product.md`. e2e: line x equals stone centre (<= 6 px), bottom meets stone top (<= 8 px); 2 lifted ghosts on the demo. Also drawn in the PNG. |
| 9 | Reveal label collisions | Done, no CSS change needed | In the F5 run the Debt Fog notes already stack. e2e now fails if any two reveal notes overlap (Debt Fog, desktop). It passed. The overlap in review 4 did not reproduce. |
| 10 | Absolute og URLs | Done | `779a5a0`. `vite.config.ts` has one variable `SITE_URL` (default `https://parthlaturiya1.github.io/debt-reaper/`). It fills `og:url`, `og:image`, `twitter:image` (checked in `dist/index.html` and in dev by e2e). `base: './'` unchanged; build, preview and dev work. |

## Numbers

| Check | Result |
|---|---|
| vitest | 18 files, 267 tests passed (264 + 3) |
| tsc --noEmit | clean |
| build | ok (JS 294.7 kB, 92.3 kB gzip) |
| Playwright | 28 of 28; axe 0 on the existing desktop and 390x844 view tests and on the new tour-after-Done test |
| scrollWidth <= innerWidth at 390 | asserted in tour, card and end-card tests |
| fps, whole tour (`f5-fps.json`, headless software rendering) | desktop 59.6 (worst 50 ms), phone 59.8 (worst 50 ms); quick-add rise 59.3 and 60 |
| Lighthouse 13.6.0, one run, mobile defaults, `vite preview` (`f5-lighthouse.json`) | performance 77, accessibility 100, best practices 100, SEO 91. FCP 0.8 s, LCP 0.8 s, TBT 1130 ms, CLS 0.019, speed index 2.3 s, TTI 3.0 s |

Lighthouse performance is lower than the R4b runs. The machine was busy (another worker ran at the same time); TBT is the only weak number. I ran it once, as asked, and did not rerun.

## Commits (local, not pushed)

`114ae9d` PNG and og-image. `9da86a3` tour end and proof. `d226245` card, fold, ghost line. `779a5a0` og URLs. `1d18fbd` e2e, screenshots, fps and Lighthouse data.

## Screenshots refreshed

`exported-graveyard-sample.png`, `public/og-image.png`, `desktop-tour-end.png` (new), `phone-tour-end.png`, `phone-response-card.png`, `desktop-graveyard.png`, `desktop-debt-fog.png`, `desktop-reveal-fog.png`, tour and quick-add shots. Script: `scripts/shots-f5.mjs`.

## Not verified

- Real GPU, real phone, screen reader. The Lighthouse score came from a loaded machine.
- PNG look was judged by me on the demo data only. A user state with many stones in one row was not viewed; tags step up but the tag-top limit is not tested.
- `og-image.png` is 1200x675, not 1200x630. Some sites crop it.
- The live URL does not exist yet. Absolute og URLs are correct only after the Pages deploy.
- `gen-proof` reads rows by exact format ("| vitest | ... N tests passed", "| Playwright | N of N passed", "| foreign requests | N |"). A report that changes the format stops the build, on purpose.
- The "0 foreign requests" row comes from the existing CSP e2e tests, which passed.
- Not done by design: README, LICENSE, Pages workflow, push, crew-app.
