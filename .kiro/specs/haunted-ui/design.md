# Design: haunted UI

Requirements: `requirements.md` (R-UI-1..43). Steering: `architecture.md`, `accessibility.md`, `legal-safety.md`, `design.md`, `product.md` (effect-to-number mapping table). Look: `docs/design-direction.md`, `docs/design-target.png`.

## Overview

A React 18 + Vite single page that shows the three engines as a haunted scene. Three views: Graveyard (subscriptions), Debt Fog (debts), Table view (the same data as text, the canonical interface). A shared Lantern ranks both domains. Reveal mode prints the number behind every effect. Everything runs on the device. Nothing is uploaded.

## Architecture

```mermaid
flowchart TD
  Engines[src/engine: renewal, limitation, priority] --> Model[app/model.ts view models]
  CSV[data/csv.ts] --> Model
  Model --> App[app/App.tsx state, intro, keys, tour]
  App --> G[GraveyardView + Tombstone + Scenery]
  App --> F[FogView + ResponseCard]
  App --> T[TableView]
  G --> L[Lantern]
  F --> L
  App --> Q[QuickAdd]
  App --> Tour[Tour + app/tour.ts]
  App --> PNG[exportPng.ts]
  G --> RV[reveal.tsx notes]
  F --> RV
```

| File | Job |
|---|---|
| `src/app/App.tsx` | App state, view switch, intro phases, `R` key, cancel and keep, import, clear, tour, motion setting. |
| `src/app/model.ts` | `AppState`, `loadState`, `saveState` (key `debt-reaper:v1`), `subVMs`, `debtVMs`, `fullRanking`, `ghostTotals`, text helpers. Calls engines only. |
| `src/app/haunt.ts` | Pure validation for quick-add. Amounts to minor units, real calendar days, unique ids. |
| `src/app/tour.ts` | Judge tour as data. Captions use engine numbers on demo data. |
| `src/app/facts.ts` | The cited fact and its source link. |
| `src/ui/GraveyardView.tsx`, `Tombstone.tsx`, `Scenery.tsx` | Stones as buttons, cracks, moss, ghosts, headline, side panel. Scenery is `aria-hidden`. |
| `src/ui/layout.ts` | Row step, stage height and ghost lift so nothing overlaps. Layout only, no data meaning. |
| `src/ui/FogView.tsx`, `fogCurve.ts`, `ResponseCard.tsx` | Debt blocks, demo-date slider, crossing banner, Reaper card. |
| `src/ui/Lantern.tsx` | One component for both views. |
| `src/ui/TableView.tsx` | Accessible table of everything. |
| `src/ui/reveal.tsx` | Notes, each with the mapping-table row it explains. |
| `src/ui/QuickAdd.tsx` | "Haunt yourself" drawer. |
| `src/ui/Tour.tsx` | Tour bar with captions, Esc to stop. |
| `src/ui/exportPng.ts` | Draws the PNG on a canvas. |
| `src/ui/styles/*.css` | Tokens, fonts, app styles. Motion rules at the end of `app.css`. |

## Data and state

`AppState = { subs, debts, cancelled: Record<id, {at, saved}>, reminders, speed: 1 | 2 }`. It is saved to `localStorage` after every change, except while the tour runs (the tour works on an in-memory demo copy and restores the user's state at the end). A bad or missing stored value falls back to the demo CSV (`demo-data.csv`).

## Key behaviours

- Engine values are read through `model.ts`. The UI never repeats a formula. `fogWall` is the one picture-only curve and it is tested to leave the strength value unchanged.
- Legal text comes from `rules.ts` (`restartWarning`, `restartGloss`, `sourceNote`, `LEGAL_HELP_LINE`) and from the engine (`verdictLabel`, `reaperScript`). `src/ui/wording.ts` only hedges ("Appears") and removes double dashes on screen.
- Motion: `App` reads `prefers-reduced-motion` and sets `data-motion="reduce"` on the root. `app.css` freezes every animation under both that attribute and the media query. Values stay on screen. The intro is skipped.
- Intro: phases `line` (2.5 s), `rise` (3.2 s divided by speed), `done`. Any key or pointer press skips it.
- Reveal: `R` toggles it unless the focus is in a field. The count of `[data-note]` elements is announced once.
- Focus: after a cancel, `returnFocusId` sends focus back to the inscribed stone.
- Phone: below the tablet width a **More** button holds demo tools (`aria-expanded`).
- CSP: a meta tag allows only same-origin loads. `'unsafe-inline'` and `ws:` stay for the Vite dev server (marked `shortcut:` in `index.html`).

## Error handling

- CSV import: a file with no valid row shows "Nothing imported" and the first problem line. Good files report imported and skipped counts.
- Quick-add: one message per bad field, nothing added, focus stays in the drawer.
- Storage: every `localStorage` call is in try/catch (private mode or full disk keeps the app running).
- PNG: a failure shows "Could not save the picture" in the live region.

## Testing strategy

| Layer | File | What it pins |
|---|---|---|
| Component + axe | `src/ui/app.test.tsx` | axe 0 violations (4 screens), disclaimer and Table toggle on every view, keyboard cancel path, Lantern, Keep, reduced motion, import, persistence, no `engine/internal` import, animated properties. |
| Debt Fog | `src/ui/fog.test.tsx` | Fog or solid, source note, boundary crossing, Response Card, copy, payment warning, shared Lantern. |
| Reveal | `src/ui/reveal.test.tsx` | Every note maps to a table row and back, `R` key. |
| Polish | `src/ui/f1.test.tsx`, `r4b.test.tsx`, `f2.test.tsx` | Crack placement, restart gloss in rule data, fog strength, intro, wording, layout overlap, cited fact, More button. |
| Quick-add, tour, PNG | `src/ui/f3.test.tsx` | Validation, add flow, axe on the drawer, PNG text and file name, tour captions, Esc, reduced motion, autoplay. |
| End to end | `e2e/demo.spec.ts` (Playwright) | Desktop 1440x900 and phone 390x844, axe, CSP, count-down frames, no overflow. |
| Measured | `docs/verification/*-report.md` | fps and Lighthouse numbers. |

## Known gaps

- No visible 1x/2x speed control exists. `state.speed` defaults to 2 and is read by the intro and the fog crossing, but no control changes it.
- Lighthouse performance varied from 87 to 95 across runs (`f2-report.md`). Not a fixed 90 or more.
- Reveal mode on a large imported CSV was not screenshot-checked (`f2-report.md`, fix 5).
- Phone disclaimer is 13 px, not 14.
