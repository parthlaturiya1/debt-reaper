# R3 report (Day 3: design, shell, Table, Graveyard, motion, tests)

Local commits on `main`. Not pushed. Branch not switched.

## Results

| Check | Result |
|---|---|
| `npx.cmd vitest run` | 7 files, **185 passed** (169 before, 16 new in `src/ui/app.test.tsx`) |
| `npx.cmd tsc --noEmit` | clean |
| `npx.cmd vite build` | ok. JS 246.19 kB (77.74 kB gzip), CSS 11.64 kB (3.49 kB gzip), fonts 95 kB (3 woff2). No external requests. |
| axe (axe-core in jsdom) | 0 violations: Graveyard, Graveyard with panel and lantern, Table, Debt Fog placeholder |
| `npm.cmd run check:contrast` | ok, 19 text pairs all 4.5:1 or better |
| `npm.cmd run check:imports` | ok |

## Commits

| sha | what |
|---|---|
| `807d1d8` | `docs/design-direction.md` |
| `a127bc4` | app shell, Table view, Graveyard, motion, tests, contrast script |
| (this report) | `docs/verification/r3-report.md` |

## What exists

- `docs/design-direction.md`: palette, type, look of each part, motion table, new mapping rows.
- `src/app/model.ts`: state, localStorage persistence (`debt-reaper:v1`), view models. Calls engine functions only. Loads `demo-data.csv` through `importCsv`, date is `DEMO_TODAY`.
- `src/app/App.tsx`: header, tabs (Graveyard, Debt Fog placeholder, Table view), always-visible Table view tab, fixed disclaimer footer, CSV import (`<input type=file>`), Load demo data, speed pill (2x default, 1x), polite live region, `data-motion="reduce"` from `matchMedia`.
- `src/ui/TableView.tsx`: subscriptions table, debts table (verdict text, rule label, full sourceNote, payment warning, "cannot advise" for UNKNOWN), Lantern priority list. Cancel and Keep buttons in rows.
- `src/ui/Tombstone.tsx`, `GraveyardView.tsx`: stones are `<button>`s on a square-root time axis, cracks (engine `crackCount`), moss (`mossLevel`), ghost (opacity, lift, "unused Nd" label), side panel, Cancel with burial and inscription, Keep with reminder, Lantern (glow radius, dashed line, dimming, engine reason text).
- `src/ui/styles/*.css`: tokens, bundled fonts, all animation. Only transform, opacity, stroke-dashoffset. Reduced motion turns all animation off and keeps the values.
- Tests (`src/ui/app.test.tsx`): axe x4, disclaimer and Table toggle on every view, Table content and legal-safety text, persistence across reload, CSV import, stone name and cracks, keyboard path with focus return and live message, lantern and re-point, Keep, reduced motion (2), UI imports nothing from `engine/internal`, keyframes use no layout properties.

## Findings for the lead

1. **Demo flow breaks on ranking.** With `demo-data.csv` the engine ranks Meal kit box first among subscriptions (183 days unused, renews in 3 days, $3120/yr, score 9.15). Netflix scores 0.7285. Across both domains, `debt-card` (0.75) also beats Netflix. The 30-second demo says Lantern points at Netflix. Fix by editing demo data (not mine to edit), for example making Meal kit used recently. The Graveyard Lantern ranks subscriptions only, because the Graveyard shows no debts. The Table view shows the full unified order.
2. **New mapping rows** needed in `product.md` (also in `design-direction.md`): tombstone x position (days_until_renewal, square-root scale); Lantern dashed line (priority rank 1); "Reminder" mark (user choice); dimmed stones when lantern on (rank > 1).
3. Files outside my ownership that I touched, for config only: `vite.config.ts` (test include adds `.tsx`), `tsconfig.json` (`"node"` in types, for the file-scan test), `package.json` and lockfile (devDeps: jsdom, axe-core, @testing-library/*, @types/node; deps: two fontsource packages used only for woff2 files).
4. `Cancel` buttons are named "Cancel Netflix" (contains the word, unique per row).

## What I could not verify

- No browser ran. Real screenshots, 55 fps, Lighthouse and `color-contrast` in axe (jsdom has no layout) are for the design pass. Contrast is covered by the palette script only.
- CSS layout is unseen: stage size, lane spacing, ghost position over the stone, lantern line end point, phone bottom sheet. Expect tuning.
- `prefers-reduced-motion` is tested by the stub and by reading the CSS, not in a real browser.
- Sideways scrolling on phone: the stage is 1180 px min width and scrolls inside its box.

## Risks

- Lantern line end uses a fixed pixel formula (stone height, lane step). It will drift if the CSS sizes change.
- Debt Fog tab is a placeholder (R4).
- `raw.d.ts` and the new `css.d.ts` coexist with no `vite/client` types. Fine now.
