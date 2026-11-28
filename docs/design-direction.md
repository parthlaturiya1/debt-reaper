# Design direction (R3)

Extends `.kiro/steering/design.md`. The steering palette and motion table stay the contract. This file adds the look and the exact numbers the UI uses.

## Concept

A graveyard at night, seen from a lantern. Cold blue-black ground, bone-white type, one warm gold light. Stone is flat and quiet. Ghosts are pale cyan and thin. Nothing glows unless a number says so.

The idea behind every screen: money you cannot see becomes a place you can walk through.

## Palette

Tokens in `src/ui/styles/tokens.css`. The first 11 are from steering. The last 6 are derived (same hues), added for stone shading and states.

| Token | Hex | Job |
|---|---|---|
| `--bg-0` | `#0B0D12` | page |
| `--bg-1` | `#12151D` | panels, table |
| `--bg-2` | `#1B1F2A` | stone face |
| `--line` | `#2A3040` | borders, axis |
| `--text` | `#E8E6E1` | main text (bone) |
| `--text-dim` | `#A5A8B3` | second text |
| `--gold` | `#E6B450` | lantern, focus ring, key numbers |
| `--ghost` | `#9FD8E8` | ghosts |
| `--fog` | `#7C8AA5` | fog (R4) |
| `--moss` | `#5E8C61` | moss |
| `--blood` | `#C4474C` | cracks near renewal, danger |
| `--stone-hi` | `#262C3A` | stone top edge light |
| `--stone-lo` | `#151922` | stone base shade |
| `--ground` | `#0F1219` | ground strip |
| `--moss-dim` | `#3E5E41` | moss shadow side |
| `--gold-soft` | `rgba(230,180,80,.18)` | lantern halo fill |
| `--ghost-soft` | `rgba(159,216,232,.22)` | ghost body fill |

Contrast is checked by `scripts/check-contrast.mjs` (all text pairs 4.5:1 or better).

## Type

No CDN. Fonts come from npm packages and are bundled by Vite (`@fontsource/cormorant-garamond` 500 and 600, `@fontsource-variable/inter`). System fallbacks follow.

| Role | Family | Size / weight |
|---|---|---|
| Title | Cormorant Garamond | 48 (laptop), 32 (phone), 600 |
| Section heading | Cormorant Garamond | 32 / 24, 600 |
| Inscription | Cormorant Garamond | 16, 500, italic off |
| Body and data | Inter | 16 (phone), 14 to 16, 400 |
| Labels | Inter | 12 uppercase, letter-spacing .08em, 500 |
| Numbers | Inter | tabular figures (`font-variant-numeric: tabular-nums`) |

## Look of each part

- **Tombstone.** Arched stone, 104 x 124 px. Vertical gradient from `--stone-hi` to `--stone-lo`. 1 px `--line` edge. A soft top-left highlight stroke. Name on the face (Inter 14), cost and days below. Cancelled stones get an inscription in Cormorant.
- **Cracks.** Thin jagged paths, `--blood` at 85 percent, 1.5 px. The count is the real crack count (0 to 5).
- **Moss.** A green skirt along the stone base, plus up to 3 tufts on the shoulders. Width and tuft count scale with the moss level.
- **Ghost.** A rounded sheet shape with a wavy hem and two dark eyes. `--ghost-soft` fill, 1 px `--ghost` edge. Opacity and lift come from the engine.
- **Ground and axis.** One thin `--ground` strip with a `--line` rule and date ticks. The axis is a square-root scale of days to renewal, so near dates do not pile up. Ticks: today, +7, +30, +90 days (labelled with real dates).
- **Lantern.** A round gold lamp, bottom-right, with a visible label. Pressed: a gold radial light sits behind the top item, a dashed gold line runs from the lamp to it, other stones drop to 25 percent opacity.
- **Static backdrop.** Page and stage use a fixed vertical gradient (`--bg-0` to `--bg-1`) and a soft vignette. Static, never animated, carries no meaning. This is styling, not an effect.

## Layout

Header: title and tagline left, view tabs right. Footer: disclaimer, fixed, all sizes. Stage: wide, scrolls sideways on phone (tombstones stay real buttons). Side panel: right on laptop (360 px), bottom sheet on phone. Spacing 4/8/12/16/24/32/48. Radius 8 cards, 2 stone.

## Motion table (UI numbers)

Durations are 1x. Speed 2x divides all durations by 2 (`--speed`). Only `transform` and `opacity` animate (cracks use `stroke-dashoffset`, an SVG paint property with no layout).

| Animation | Data value | Duration | Easing | Loop |
|---|---|---|---|---|
| Tombstone appear (rise 16 px + fade) | entry only | 400 ms, stagger 40 ms | `cubic-bezier(.22,1,.36,1)` | once |
| Crack reveal (`stroke-dashoffset`) | days_until_renewal | 700 ms, starts after stones | `cubic-bezier(.4,0,.2,1)` | once |
| Ghost rise (0 to `--lift`) | days_since_last_use, prorated_paid_this_cycle | 1200 ms | `cubic-bezier(.22,1,.36,1)` | once |
| Ghost drift (bob and sway) | days_since_last_use | 6000 ms, amplitude 2 to 8 px = 2 + 6 x opacity | `ease-in-out` | alternate |
| Lantern glow pulse | priority_score | 4000 ms, scale 1 to 1.04 | `ease-in-out` | alternate |
| Lantern dim others | focus (priority_score) | 300 ms | `ease-out` | once |
| Lantern line fade-in | priority rank 1 | 500 ms | `ease-out` | once |
| Cancel burial (ghost sinks) | cancelled_at | 1000 ms | `cubic-bezier(.4,0,.6,1)` | once |
| Inscription fade | cancelled_at + saved_amount | 400 ms after burial | `ease-out` | once |
| Panel open / close | UI state | 200 ms | `ease-out` | once |

Lantern radius: `r = 80 + 140 x min(priority_score, 1)` px (design.md range 80 to 220).

Ghost lift: `lift = 8 + 62 x ghost_height` px above the stone top (ghost_height is 0..1 from the engine).

Reduced motion: `prefers-reduced-motion: reduce` sets `data-motion="reduce"` on the root and turns every animation off. All values stay: opacity, lift, cracks, moss, inscription render at their final state.

## Mapping to the contract table

| Effect | Source value | Table row |
|---|---|---|
| Cracks | days_until_renewal | Tombstone cracks |
| Moss | annual_cost | Tombstone moss |
| Ghost opacity, drift amplitude, "unused N days" label | days_since_last_use | Ghost opacity |
| Ghost lift | prorated_paid_this_cycle | Ghost height |
| Lantern glow and radius | priority_score | Lantern glow radius |
| Inscription | cancelled_at + saved_amount | Inscription text |
| Tombstone entry, panel open, speed pill | (UI only, no data) | allowed by design.md |

### New rows the lead must add to product.md

| Visual | Encodes | Source value |
|---|---|---|
| Tombstone x position on the axis (square-root scale) | next renewal date | days_until_renewal |
| Lantern dashed line | which item is top priority | priority rank 1 |
| "Reminder" mark on a stone | user chose Keep, but remind me | reminder flag (user choice) |
| Dimmed stones when the lantern is on | not the top priority | priority_score rank > 1 |
