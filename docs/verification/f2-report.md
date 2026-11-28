# F2 report: review-2 fixes 1 to 12 and a cited fact

Commits (local, not pushed): `1ad6580` (main change), `664bf48` (follow-ups, mapping rows, measure script), plus the docs commit that holds this report, screenshots and data. Base was `de35382`. Branch not switched. `src/engine/renewal.ts` (owner's uncommitted lines) was never staged.

## Checks (run in this session)

| Check | Result |
|---|---|
| `npx.cmd vitest run` | 240 passed (was 229). New file `src/ui/f2.test.tsx`, 11 tests |
| `npx.cmd tsc --noEmit` | clean |
| `npm.cmd run build` | ok, JS 274.6 kB (86 kB gzip), CSS 36 kB |
| `check:imports`, `check:contrast` | ok |
| Playwright, 11 tests, desktop 1440x900 and 390x844 | 11 passed. Axe 0 violations on Graveyard, Fog, Fog with card, phone Graveyard, phone Fog, Reveal on (desktop and phone, both views), phone with More open. `scrollWidth <= innerWidth` at 390 on every view. New e2e: count-down, CSP, phone first screen |
| Lighthouse 13.6.0, mobile defaults, preview build, `?nointro` | run 1: perf 87, a11y 100, best-practices 96, TBT 520 ms, LCP 0.8 s. run 2: perf 93, a11y 100, bp 96, TBT 330 ms, LCP 1.4 s. Machine load 42 to 49 % (other sessions running), not quiet. Files `f2-lighthouse-run1.json`, `f2-lighthouse-run2.json`. Earlier runs on a quieter machine (G1) gave 93 to 95, so run 1 is probably load; not proven |
| fps (headless Chromium, software rendering, 12-core i5-1334U) | desktop: intro 59.3, cancel 59.0, reveal graveyard 58.4, cross 59.2, reveal fog 60. phone: 59.6, 60, 60, 60, 60. p95 frame 16.7 to 16.8 ms. CPU load 52 % before and 43 % after. File `f2-fps.json`. Floor, not a GPU result |

## The 12 fixes

| # | Fix | Status | Evidence |
|---|---|---|---|
| 1 | Hero frame | Done | New `src/ui/layout.ts`. Row step and stage height come from the stage size; a ghost steps up only to clear a stone or another ghost. Ghost tag is now two short lines (64 px), so tags cannot touch. Screenshot `desktop-graveyard.png` at 1440x900: no band of empty sky, no tag or ghost on a name, no two tags touching. Whole scene fits under the header (stage ends at y=830, before the disclaimer bar). Unit tests: no ghost touches a stone or ghost at stage widths 1280, 1440, 1920 |
| 2 | Fog curve | Done | Strength value and formula untouched (test: Friend loan 0.667 at +10 d). New `fogWall(s) = 1 - (1 - s)^2` in `src/ui/fogCurve.ts` drives opacity: +10 d shows 0.89, 2891 d shows 1.00. Layer also made denser. I also found the fog layer was stuck shifted 45% left, so only half of each block showed; that is fixed (`transform: none`). Reduced motion: same end state (the curve is a CSS variable, not an animation). Reveal fog note now says "fog opacity 0.89". `product.md` row "Fog strength on a debt" names the curve. Screenshots `desktop-debt-fog-*.png` |
| 3 | Stone names whole | Done | Names use 3 lines on desktop. Phone stones 116 px wide, 3 lines. Screenshots: "Iron Peak Gym, Downtown" and "Adobe Creative Cloud" show in full on both sizes |
| 4 | Phone header | Done | Title, one row of three tabs plus a **More** button (a control: `aria-expanded`, opens the demo tools). Subtitle hidden on phone. First stone ends above y=796 at 390x844 (e2e asserts it). `phone-graveyard.png`. Unit test for More; axe clean with More open |
| 5 | Reveal tags | Done | Graveyard: one stacked column of notes above each stone, row step grows to make room (page scrolls a little while Reveal is on). Fog: notes wrap to the column width and move below the "earlier than the scale" chip. No tag on any name in `desktop-reveal-graveyard.png` and `desktop-reveal-fog.png`. Not verified: a very different data set (CSV import with many rows) was not screenshot-checked |
| 6 | No double dash | Done | Inscription now `Cancelled 2026-12-01: $186/yr escaped`; payment warning uses a full stop; the "no rule loaded" label is cleaned in the UI by `src/ui/wording.ts`. Test walks Graveyard, cancel, four debts and Table view and asserts no `--` in page text |
| 7 | Verdict hedge and legal help | Done | Side panel says "Appears time-barred: a court case to collect this is likely barred. The debt may still exist." The Table view keeps the engine's exact wording (not asked). New rule-data line `LEGAL_HELP_LINE` in `rules.ts`: "Get free legal help before you reply." No organisation named. Shown only on time-barred debts (test) |
| 8 | Smallest text 14 px | Done | Tags, ticks, axis, legend, ghost tags, Reveal notes, labels set to 14 px or more. Disclaimer on phone is 13 px (not changed to 14 to keep the bar to two lines). Not measured for every element |
| 9 | Fog tidy | Done | The grey bar behind "earlier than the scale" is now a dark chip inside a taller block (56 px), wraps in two lines, and no longer meets the year label. Screenshot `desktop-debt-fog-before.png` |
| 10 | Crossing poster | Done | One large banner over the stage: "BEFORE 14 days left to AFTER 10 days past", with the gold wipe, for about 1 s at 2x. Captions inside the narrow block removed. Reduced motion: no banner, end state shown. `desktop-debt-fog-crossing.png`. e2e checks both texts |
| 11 | CSP | Done (already present from F1; verified) | The meta tag stays. New e2e: tag exists, no `securitypolicyviolation`, 0 console errors, 0 requests to other hosts. Limit: script-src still has `'unsafe-inline'` and `ws:` for the Vite dev server. README not touched (not mine) |
| 12 | Count-down | Done | Existing count-down is real: e2e samples every frame, finds at least 8 frames between $654 and $468, never above $654 or below $468, ends at exactly $468. Found a real bug: the first frame could read a few dollars above $654 (rAF clock vs `t0`); fixed with one clock and a clamp |

## Cited fact

Under the headline: "People guess they spend $86 a month on subscriptions. Itemised, it is $219. C+R Research, 2022, 1,000 US consumers." plus a **source** link to the C+R Research page. It is fact 1 in `docs/research/impact.md`, status VERIFIED there. Data in `src/app/facts.ts`. No FTC claim (a test asserts the page has no "FTC" or "click-to-cancel"). On phone it sits on its own line.

## Tests changed (not weakened)

Expected strings updated to the new wording the lead ruled: `app.test.tsx` and `e2e/demo.spec.ts` inscription (`--` to `:`), `fog.test.tsx` and `r4b.test.tsx` ("Appears time-barred: ..."), the "no rule loaded" sentence, and the e2e crossing check (now reads the banner). The engine tests are untouched. Phone Reveal e2e now opens More first.

## Mapping rows changed in `.kiro/steering/product.md`

Changed: "Fog strength on a debt" (curve), "Ghost rises past a stone above it" (also clears other ghosts, row step), "Crossing before/after wipe" (banner), "Reveal annotation" (stacked column, fog opacity). Added: "Cited fact line", "Legal-help line".

## Not done or not verified

- `legal-safety.md` still says to use the exact "Time-barred: ..." sentence; the side panel now says "Appears time-barred". The lead should confirm or update that steering file (not mine).
- Lighthouse was not on a quiet machine (load 42 to 49 %). Run 1 scored 87.
- fps is headless software rendering. No real GPU or phone run.
- Reveal on phone and very large CSV imports were checked by tests and screenshots only on the demo data.
- Reveal hides the graveyard ghost tag (the notes carry the same numbers), and the notes cover the ghost body while Reveal is on.
- The Reaper's "N d left" label can sit behind the Reaper on the boundary (unchanged from before).
- No NVDA run. No real-hardware, user or video proof (outside code).

## Files

`src/ui/layout.ts`, `fogCurve.ts`, `wording.ts`, `f2.test.tsx`, `src/app/facts.ts`, edits in `GraveyardView.tsx`, `FogView.tsx`, `reveal.tsx`, `ResponseCard.tsx`, `App.tsx`, `model.ts`, `styles/app.css`, `src/engine/rules.ts` (one text export), `e2e/demo.spec.ts`, `scripts/measure-f2.mjs`, `scripts/snap.mjs`, `scripts/shots.mjs`. Screenshots refreshed in `docs/screenshots` (desktop and phone: graveyard, lantern, cancelled, reveal graveyard, reveal fog, fog before, crossing, after, response card, table).
