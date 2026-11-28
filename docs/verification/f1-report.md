# F1 report: review-1 fixes 1-11 + three "wow" items

Commits (local, not pushed): `7df54ad` (code, tests, e2e), `470dc0f` (screenshots, fps and Lighthouse data, mapping rows, `scripts/measure-f1.mjs`). Base `69548ec`. `src/engine/renewal.ts` (owner's IDE lines) was never staged.

## Checks

| Check | Result |
|---|---|
| vitest | 214 of 214 pass (was 210; +4 in `src/ui/f1.test.tsx`; `fog.test.tsx` assertion updated for the ruling, see #4) |
| tsc | clean |
| build | ok, JS 268 kB (84 kB gzip) |
| Playwright | 6 of 6 pass (was 4; +2 new). axe 0 on desktop Graveyard, Fog, Fog after crossing, and phone 390x844 Graveyard and Fog |
| `scrollWidth <= innerWidth` at 390 | true on Graveyard, Fog (before and after crossing), Table (e2e test "phone 390x844") |
| axe in Lighthouse | accessibility 100, best-practices 96 |

## Items

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Phone Debt Fog fits 390 px | Done | Cause: the phone rule `.stage-wrap{overflow-x:visible}` also hit the fog stage. Fog stage now scrolls inside its own box. e2e checks scrollWidth. `phone-debt-fog*.png` |
| 2 | Scroll to top on view switch and cancel; room under captions | Done | `window.scrollTo(0,0)` on view change and cancel; card focus uses `preventScroll`; page bottom padding 104 px. e2e: `scrollY === 0` after cancel |
| 3 | Graveyard uses full stage height; ghosts do not cover names | Done, one limit | Row step 130 to 190 px, stage height from rows. A ghost whose neighbour stone stands above it rises past that stone's top (`ghostUp`). Limit: two raised or nearby ghosts can touch each other (Meal kit and Hotstar, see `desktop-graveyard.png`). Raised ghosts no longer follow "taller is more paid"; recorded in mapping table |
| 4 | Cross the boundary lands at limit + 10 days | Done | Friend loan: 2026-12-15 + 10 = 2026-12-25, fog 0.667 from the existing formula (unchanged). Back/Forward 1 day kept; test steps back to 12-24. Old assertion `2026-12-16` changed to `2026-12-25` because the ruling changes the button, not weakened |
| 5 | Fog clean-up | Done | Moon hidden in Fog; "earlier than the scale" tag at the top of the block; header area taller (156 px) so rule text no longer reaches the tag; "Demo date" label moved to the right; year ticks above the gold line (the "2027" tick is still crossed by the line when the date is near 1 Jan, still readable) |
| 6 | Full stone names | Done | Stone 120 to 140 px wide, up to 3 lines: "Iron Peak Gym, Downtown", "Adobe Creative Cloud" show whole. Phone: 2 lines ("Iron Peak Gym,..." still cut at 390 px) |
| 7 | Table "- -" | Done | Table status is `Cancelled 2026-12-01: $186/yr escaped` (`cancelledStatus`). The stone and accessible name keep the old `--` text (existing tests) |
| 8 | Smallest text up | Done | Stone cost line, ghost tag, axis ticks, legend, currency tags raised (13 to 15 px, phone 14). Smallest text left: 12 px (captions, axis year labels, stone "Reminder" flag) |
| 9 | Copy the headline | Done | "Copy this line" button copies `$654 USD a year in ghosts` |
| 10 | Plain gloss from rule data | Done | New optional `restartGloss` in rule data, "In plain words: paying can start the clock again." shown under the restart warning. The restart warning sentence is unchanged. **Needed one type line in `src/engine/types.ts`** (optional field, no logic). Rule text still UNVERIFIED, no lawyer check |
| 11 | CSP meta tag | Done, weaker than ideal | `default-src 'self'`, no remote connect/img/font. It keeps `script-src 'unsafe-inline'` and `ws://127.0.0.1:*` because the Vite dev server (used by Playwright) needs them. A production host header should drop both. Noted in a comment in `index.html` |
| A | Cracks never cross name or cost text | Done | Cracks redrawn along edges (x <= 11, x >= 93, y <= 29, y >= 104). Unit test checks every crack point is outside the text box. Text colours unchanged (axe contrast 0 violations) |
| B | Headline counts down on cancel | Done | `$654` to `$468` in 0.8 s on Netflix cancel; instant under reduced motion; lantern stays on and points at the next item (tests) |
| C | Crossing before/after | Done | Friend loan block shows its day-0 ground state with "Before: 14 days left", a gold line wipes it away over about 1 s (at Speed 2x) to the fog, caption "After: 10 days past". Same number as the fog. Skipped under reduced motion. Card opens after the wipe. `desktop-debt-fog-crossing.png` |

Mapping rows added in `.kiro/steering/product.md`: headline count-down, crossing before/after wipe, ghost rise past a stone, copy line (4 rows).

## Frame rate (Chromium headless, software rendering, `scripts/measure-f1.mjs`, `f1-fps.json`)

Machine: Intel i5-1334U, 12 threads, 3.9 GB free memory, CPU load 14 to 37% from other work during runs (not quiet).

| View | Intro | Cancel | Cross |
|---|---|---|---|
| Desktop 1440x900 (run 1) | 54.0 | 54.4 | 51.1 |
| Desktop (run 2) | 53.5 | 54.6 | 52.5 |
| Phone 390x844 | 59.5 | 59.7 | 59.5 |

**Desktop misses the 55 target** (p95 frame 33 ms, worst 50 to 67 ms). R4b measured 60 on desktop. I could not tell whether the cause is my change (bigger stage and stones) or machine load: my attempt to build the old commit for a side-by-side failed (tar error) and I dropped it.

## Lighthouse (13.6.0, mobile defaults, `?nointro`, preview build)

| Run | Performance | TBT | Other |
|---|---|---|---|
| 1 | 75 | 1320 ms | LCP 0.8 s, CLS 0.009, accessibility 100, best-practices 96 |
| 2 | 79 | 950 ms | FCP 0.8 s |

R4b had 94 to 96 on a quiet machine. This machine was not quiet (CPU 14 to 37%), so the drop is unproven as code or load. Files: `f1-lighthouse.json`, `f1-lighthouse-run2.json`.

## Screenshots

Refreshed in `docs/screenshots` (desktop and phone): intro-line, graveyard, lantern, cancelled, debt-fog-before, debt-fog, debt-fog-crossing, debt-fog-after, response-card, table. I looked at desktop graveyard, crossing and after, and phone graveyard and fog; I did not open the rest.

## Could not verify

- Desktop fps 55+ and Lighthouse 90+ (above).
- Real GPU, real phone, screen reader.
- Reduced-motion crossing and count-down by eye (covered by logic and unit test only; the e2e reduced-motion test covers the intro only).
- jsdom prints "Not implemented: scrollTo" noise in tests (harmless).

Skipped: items 12+ (README, video), phone name still cut at 2 lines, ghost-on-ghost touch in the Graveyard, hiding the 2027 tick under the gold line.
