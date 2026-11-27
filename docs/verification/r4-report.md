# R4 report (Day 4: Debt Fog, Reaper, Response Card, shared Lantern, one e2e)

Local commits on `main`. Not pushed. Branch not switched. `src/engine/renewal.ts` (owner's 1-line edit) left uncommitted and untouched. No edits to `src/engine/**` or `.kiro/**`.

## Results (run in this session)

| Check | Result |
|---|---|
| `npx.cmd vitest run` | 9 files, **198 passed** (185 before; +13: 3 demo-data, 10 Debt Fog) |
| `npx.cmd tsc --noEmit` | clean |
| `npm.cmd run build` | ok. JS 258 kB (81 kB gzip), CSS 19.3 kB |
| `npx.cmd playwright test` | **1 passed**. Chromium only. `@axe-core/playwright` (all rules, real layout, incl. color-contrast): 0 violations on Graveyard, Debt Fog, Debt Fog with Response Card. 0 console errors. |
| `check:imports`, `check:contrast` | ok |
| axe in jsdom (vitest) | 0 violations: Debt Fog, Debt Fog with Response Card (plus the R3 views) |

## What exists

- **Debt Fog** (`src/ui/FogView.tsx`): vertical timeline, one column `<button>` per debt. A block runs from clock start (expiry minus rule years) to the limitation date. TIME_BARRED = drifting fog (3 layers, `transform` only). ENFORCEABLE = solid ground with "N d left". UNKNOWN = dashed "?" and "No rule loaded for this jurisdiction -- this app cannot advise you." in the panel. Fog layers have no pointer events, no hover trap, no modal. Rule label shown in every column. The selected debt's panel always shows the exact verdict text, `rule.label`, full `sourceNote`, expiry and days remaining.
- **Demo date control** inside Debt Fog: slider (demo date to +120 days), Back/Forward 1 day, "Cross the boundary" (jumps to expiry + 1 day of the selected debt), Reset. Ground and fog cross-fade (800 ms / speed) and the gold today line glides.
- **Reaper** (`<button>`, aria-expanded): stands at the selected debt's expiry boundary with a dashed boundary line, glides between columns, rises in on selection. Not drawn for UNKNOWN (no date).
- **Response Card** (`src/ui/ResponseCard.tsx`): focus moves to the card. Script from the engine `reaperScript` (only for TIME_BARRED, never admits the debt), one-line explanation, link to the rule entry, Copy button ("Copied" state plus polite live message, fallback to `execCommand` if the clipboard API fails), payment-restart warning when `paymentWarning` (within 30 days, rule allows restart). Close returns focus to the Reaper.
- **Lantern** (`src/ui/Lantern.tsx`): one component used by Graveyard and Debt Fog. Ranks both domains (`fullRanking`), shows reason, top 3 with scores, and a jump button if the top pick is in the other domain. Lantern on/off state lives in App, so it carries across views.
- **Demo data fix** (`demo-data.csv`, data only): Gym last used 2026-10-25, Adobe 2026-11-15, Dropbox 2026-11-01, Meal kit box now monthly $39, renews 2027-01-05, last used 2026-08-23, Card "Gold" $3000 (was $5000). At `DEMO_TODAY` Netflix ranks 1 ("Unused 94 days, renews in 2 days, $186/yr."). After cancelling it the next pick is Meal kit box ("Unused 100 days, renews in 35 days, $468/yr.", score 0.65), then Gym 0.56, then Card 0.45. Test: `src/data/demo.test.ts`.
- **Accessibility fixes found by the real-browser axe run** (jsdom had missed them): tombstone and debt-column accessible names now start with their visible text (WCAG 2.5.3 `label-content-name-mismatch`); the toolbar is a labelled region.
- **E2E** `e2e/demo.spec.ts` (config `playwright.config.ts`, dev server on 127.0.0.1:5179): load demo, Lantern shows Netflix, cancel Netflix, inscription and announcement, Debt Fog, select "Old personal loan" (time-barred), Reaper, Response Card shows statute and script, Copy then clipboard read matches.

## Commits

| sha | what |
|---|---|
| `7e57052` | Debt Fog, Reaper, Response Card, shared Lantern, demo data fix, unit tests |
| (next) | e2e, Playwright config, axe fixes, fog tuning, screenshots, this report |

## Screenshots (`docs/screenshots/`)

`desktop-graveyard.png`, `desktop-debt-fog.png`, `desktop-response-card.png` (1440x900); `phone-graveyard.png`, `phone-debt-fog.png`, `phone-response-card.png` (390x844). Taken by the e2e run.

## Mapping rows to add to product.md (I may not edit `.kiro/**`)

| Visual | Encodes | Source value |
|---|---|---|
| Debt block span (top to bottom) | clock start to limitation date | expiryDate minus rule.years, expiryDate |
| Fog layer opacity and flow | enforceability | verdict === TIME_BARRED |
| Today line position | demo date | UI state (demo date control) |
| Ground label "N d left" | days remaining | daysRemaining |
| Lantern top-3 list scores | priority | priority_score |

## Not verified or known limits

- Animation frame rate, Lighthouse score: not measured. Reduced motion checked by stylesheet rule and jsdom flag only, not in a real browser.
- I looked at the desktop Debt Fog and Response Card screenshots only. Phone screenshots and the desktop Graveyard were saved, not reviewed. Known from the desktop shot: the "earlier than the scale" note sits close to the rule text on the oldest column, the Lantern button overlaps the bottom of the stage near the today line, and the stage is taller than a 900 px viewport (needs scroll).
- Time axis is a fixed 5-year window (`VIEW_DAYS`, marked `shortcut`). Debts that ended before it are clipped to a stub at the top, and their Reaper stands at that stub, not at the true date (the date is in its name and panel).
- Block start is computed as expiry minus rule years, so it can be 1 day off on Feb 29 chains. It is display only.
- The "link to rule entry" is an in-page link to the selected debt's rule section, not a separate page.
- Unit tests that read names (`^Netflix,`) still pass; the tombstone accessible name format changed (starts with visible text, then details).
- `package.json` and lockfile changed: devDependencies `@playwright/test`, `@axe-core/playwright`. Chromium installed only.
