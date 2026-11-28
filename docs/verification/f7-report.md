# F7: pre-push fixes (review 6)

Local commits only, nothing pushed, no branch switch. Commits: `ef1ca04` (blockers), `ff0ce67` (review-6 fixes 3 to 6 + screenshots), then the report commit.

## Checks

| Check | Result |
|---|---|
| vitest | 20 files, 273 tests passed |
| Playwright | 34 of 34 passed |
| foreign requests | 0 |
| tsc --noEmit | clean |
| build | ok (JS 296.52 kB, 92.93 kB gzip) |

Vitest was run 3 times in a row after the change: 273 of 273 each time. Playwright axe: 0 violations at 1440x900, 1366x768, 1280x720 and in the 390x844 tests. Not rerun: fps (f6-fps.json is still the newest; no animation code changed).

## Items

| # | Item | Result |
|---|---|---|
| 1 | Flaky axe timeout | Root cause is the 5 s default. `vite.config.ts` now sets `testTimeout: 20_000` for all tests (before the fix, a second jsdom test, `f1.test.tsx` cancel, also timed out under load, so a per-test fix was not enough). Same checks, nothing weakened. 3 of 3 green. |
| 2 | `.gitignore` | Added `test-results/` and `playwright-report/`. `.kiro` is not ignored. |
| 3 | README | Added Review 5 (7.28 / 7.88 / 7.40 / 7.60 / 7.80 / 7.59) and Review 6 (7.24 / 7.92 / 7.40 / 7.56 / 7.63 / 7.55) rows (board A means from those files). Source line now `review-6.md`. `Video: [VIDEO-LINK].` is now the comment `<!-- [VIDEO-LINK] -->`. Proof table numbers synced to `proof.json`. The line "(works after the push)" was kept as asked ("keep the live link line as is"): remove it once the site is live. |
| 4a | Ghost name boxes | Every ghost tag now shows its stone name (Hotstar was the gap). `GHOST_W` is 112 so a tag stays off neighbouring stones and tags. Probe `scripts/f7-probe.mjs` after adding Gym Pass (1440, 1366, 390): 0 tag boxes over another stone's name or numbers. Unit test `src/ui/f7.test.ts`. |
| 4b | PNG | One font size for all stone names and one for all ghost tags (Adobe, Iron Peak no longer smaller). Tags step up clear of other stones as well as other tags. Poster viewed: no label over a number. The poster layout keeps a narrow ghost width (`PNG_GHOST_W` 64) so stones do not shrink. |
| 4c | Reveal after adding a stone | Re-checked at 2.2 s at 1440x900 and 1366x768 (full-page shot): all 10 stones and 26 notes present, nothing missing. The earlier shot was a viewport at the top of a taller page (Reveal needs a taller stage). Not a bug. No change. |
| 4d | Debt Fog | "90 d left" label moved up (`bottom: 26px`), off the gold line. Column titles were inside the stage at 1366x768 in the new shot (full-page); no change needed. |
| 4e | Phone | Gap between stone rows 150 to 124 px (effective rule is the last `max-width: 760px` block). Second row now fits the first screen at 390x844 with one added stone. |
| 5 | Tidy | `git grep` shows every older Lighthouse JSON is named or covered by a range ("run1..3") in a report, so only `r4b-lighthouse-reduced-motion.json` (no mention) was removed. Kept: f1, f2, f5, f6, g1, r4b runs and `f7-lighthouse.json`. |

Regenerated: `docs/screenshots/*` (shots-f5 and shots via `scripts/f7-shots.mjs`), `exported-graveyard-sample.png` (e2e), `public/og-image.png` (1200x630, copy of the saved poster).

## Lighthouse (once, mobile defaults, `vite preview`, `?nointro`)

| Run | Performance | Accessibility | Best practices | SEO | TBT | LCP | CLS |
|---|---|---|---|---|---|---|---|
| `f7-lighthouse.json` (headless shell style, `--headless`) | 99 | 100 | 100 | 91 | 94 ms | 1434 ms | 0.020 |

CPU busy before 19%, after 8%. Benchmark index about 2780. A first try with Chrome `--headless=new` (full Chromium) scored performance 67 with TBT 4549 ms. That run was overwritten and used a different browser mode than all earlier runs, so it is not comparable. It is a warning that performance depends on the browser mode. LCP is 1434 ms here against about 760 ms in f6, with no render change in this item; I did not find why. Software rendering, no real GPU or phone.

## Not done or not checked

- No push, no real GPU, phone or screen reader.
- `agentic-browsing` Lighthouse category scored 50; it is not part of the proof table.
- PNG wide-name check used a fake canvas in unit tests plus one visual look at the poster.
- fps not remeasured.
