---
inclusion: always
---
# Design

Goal: a premium dark gothic look that is also easy to read. It must feel finished, and every motion must be tied to data.

## Palette (one set, defined once as CSS variables)

| Token | Value | Use |
|---|---|---|
| `--bg-0` | `#0B0D12` | page background (near-black blue) |
| `--bg-1` | `#12151D` | panels |
| `--bg-2` | `#1B1F2A` | raised cards, tombstone stone |
| `--line` | `#2A3040` | borders, axis |
| `--text` | `#E8E6E1` | main text (bone white) |
| `--text-dim` | `#A5A8B3` | secondary text |
| `--gold` | `#E6B450` | lantern light, focus ring, key numbers |
| `--ghost` | `#9FD8E8` | ghosts (pale cyan) |
| `--fog` | `#7C8AA5` | fog (cool grey-blue) |
| `--moss` | `#5E8C61` | moss |
| `--blood` | `#C4474C` | danger, renewal near, enforceable debt |

Text contrast on `--bg-0` and `--bg-1` is at least 4.5:1 (checked by axe). Never use color alone to carry a fact: pair it with a number or label.

## Type scale

Serif for display (a gothic feel), sans for data. Two families only.
- Display: `"Cormorant Garamond", Georgia, serif`. Sizes 48 / 32 / 24.
- UI and data: `"Inter", system-ui, sans-serif`. Sizes 18 / 16 / 14 / 12. Numbers use tabular figures.
- Body text is never below 14px. Phone body is 16px. Line height 1.5.
- Fonts are bundled locally. No external requests.

## Layout

Spacing steps 4 / 8 / 12 / 16 / 24 / 32 / 48. Radius 8 for cards, 2 for stone. One accent (gold) at a time on screen. Dark only. Disclaimer sits in a fixed footer bar at all sizes.

## Motion principles

1. Every animation names its data value (see the motion rows in `product.md`). No data value, no animation.
2. Motion is slow and calm. Nothing flashes. Nothing loops faster than 0.5 Hz.
3. Animate only `transform` and `opacity`. No layout animation. Canvas and SVG filters stay small.
4. One thing moves at a time on a first view. Order: tombstones appear, cracks draw in, ghosts rise.
5. The data wins over the effect. Values render exactly as in `docs/formulas.md`; easing never changes the final value.

### Easing and durations

| Motion | Data value | Duration | Easing | Loop |
|---|---|---|---|---|
| Tombstone appear | (entry only) | 400 ms, stagger 40 ms | `cubic-bezier(0.22, 1, 0.36, 1)` | once |
| Crack reveal | days_until_renewal | 700 ms | `cubic-bezier(0.4, 0, 0.2, 1)` | once |
| Ghost rise (first view, 2x speed demo = half time) | days_since_last_use | 1200 ms | `cubic-bezier(0.22, 1, 0.36, 1)` | once |
| Ghost drift | days_since_last_use | 6000 ms, amplitude 2 to 8 px by opacity | `ease-in-out` | alternate |
| Fog flow | is_time_barred | 40000 ms across the block | `linear` | repeat |
| Lantern glow pulse | priority_score | 4000 ms, radius +-4 percent | `ease-in-out` | alternate |
| Lantern dim others | (focus) | 300 ms | `ease-out` | once |
| Reaper settle | expiry date | 600 ms | `cubic-bezier(0.34, 1.2, 0.64, 1)` | once |
| Fog / ground switch at boundary | is_time_barred | 800 ms cross-fade | `ease-in-out` | once |
| Cancel burial | cancelled_at | 1000 ms sink, then 400 ms inscription fade | `cubic-bezier(0.4, 0, 0.6, 1)` | once |
| Panel open / close | (UI) | 200 ms | `ease-out` | once |

Speed 2x plays the first run in about 8 seconds for a judge. 1x stays available (speed pill).

### Motion details
- **Ghost drift:** a slow vertical bob plus a small sideways sway. Amplitude grows with opacity. At opacity 0 there is no ghost and no motion.
- **Fog flow:** two or three soft layers drift at different speeds across a time-barred block. The cursor passes through (`pointer-events: none`). Solid ground has no motion.
- **Lantern glow:** a soft radial gradient. Radius = `priority_score` mapped to 80 to 220 px (UI constant, written here). The pulse is under 4 percent.
- **Crack reveal:** SVG paths draw with `stroke-dashoffset`. Final crack count = formulas 2.8.
- **Cancel burial:** ghost sinks and fades into the ground, the stone gets its inscription, focus returns to the tombstone.

### Reduced motion
`prefers-reduced-motion: reduce` freezes drift, flow, pulse, rise, sink and settle. Elements jump to their final state. Opacity, height, cracks, moss, fog and inscription still render with their real values. Transition durations drop to 0 ms except for focus outlines.

## Quality bar (a screen is not done until all pass)

- Screenshots at laptop (1440x900) and phone (390x844), compared with `docs/design-target.png` by a fresh reviewer session.
- axe: 0 violations on each view.
- Animation: 55 fps or better while all motion runs (measured, not guessed).
- Lighthouse: 90 or better (performance, accessibility, best practices).
- No console errors. No external network requests.
