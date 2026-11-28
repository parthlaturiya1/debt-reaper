# G1 report: Reveal mode and performance

## Done

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Reveal mode: button "Reveal the data" in the header toolbar, key R, overlay inside Graveyard and Debt Fog (no new view) | Done | Commit `ce98b16`. Code: `src/ui/reveal.tsx`, `GraveyardView.tsx`, `FogView.tsx`, `App.tsx`, styles at the end of `src/ui/styles/app.css` |
| 1a | Notes name the source value and number, e.g. "cracks = renews in 2 d", "moss = $186/yr USD", "opacity 0.24 = unused 94 d", "height 0.29 = paid this cycle", "strength 1.00 = 174 d past limit", "Reaper stands on 2026-12-15 = limit date", "glow radius 220px = priority 0.73", "headline = yearly cost of 2 ghosts, added up" | Done | Screenshots below |
| 1b | Blueprint feel: faint gold grid, thin gold leader lines, tags draw in one after another (90 ms apart). Reduced motion: no animation, all notes still shown | Done | CSS `rv-in`, `rv-line`; `.app[data-motion="reduce"]` rule |
| 1c | Accessible: notes are real text, outside the buttons. Live region says "Reveal mode on: N effects, each tied to a number." (21 in Graveyard demo, more or fewer per view). Button has `aria-pressed` and `aria-keyshortcuts="R"` | Done | `src/ui/reveal.test.tsx` (announce test), e2e |
| 1d | Unit test: every rendered effect has a note, every note maps to a row in `product.md`'s tables (parsed) | Done | `src/ui/reveal.test.tsx`, 5 tests |
| 1e | Mapping rows added in `.kiro/steering/product.md`: "Reveal annotation (overlay)" (visual table) and "Reveal annotations draw in (Reveal mode)" (motion table) | Done | Same commit |
| 2 | Perf cause found | Done, see below | `scripts/measure-trace.mjs`, `scripts/measure-ab.mjs` |
| 2a | Desktop and phone fps 55+ on intro, cancel, cross, reveal | Met on a quiet run | `g1-fps.json` |
| 2b | Lighthouse perf, a11y, best-practices 90+ | Met | `g1-lighthouse-run1..3.json` |

Phone layout of the notes: on 390 px they stack under each stone (never over its text), and the rows open up while Reveal is on.

## Perf: cause and numbers

**Cause: machine load, not the code.** Chrome trace of the desktop graveyard (`node scripts/measure-trace.mjs <url> idle|intro`): the page's own work is small (main-thread `BeginMainFrame` 92 ms in 4 s while idle). Almost all time is the browser's software compositor drawing quads (`SoftwareRenderer::DoDrawQuad`, 366 ms in 4 s idle, 1584 ms in 4 s during the intro). Headless Chromium here has no GPU, so each frame costs CPU, and it drops to 30 fps frames when other programs use the CPU.

Evidence it is load:
- With another program using 24 to 36% CPU (python 1.2 GB, KiroCrew, a leftover test run), desktop was 51 to 55 fps. This is the F1 result too (51 to 54).
- A/B script `measure-ab.mjs` during that load: removing the intro overlay fade gave +4.5 fps (53.6 to 58.0). Removing vignette, scenery, ghosts, glow, filters or parallax changed nothing.
- Later, with CPU about 15 to 22% and the same build, the same overlay variants all gave 59.3 to 59.8 (base 59.3, solid-colour overlay 59.5, no overlay 59.6). So no code change helps once the machine is quiet.
- I made no perf code change. I found no code cause I could prove.

Quiet run, `node scripts/measure-f1.mjs` (CPU about 22% before and after, 12 cores, i5-1334U, free memory about 3.8 GB, headless Chromium, software rendering). File `g1-fps.json`:

| Window | Desktop 1440x900 | Phone 390x844 |
|---|---|---|
| intro | 59.3 | 59.8 |
| cancel | 59.7 | 60.0 |
| reveal on, Graveyard | 59.4 | 60.0 |
| cross | 60.0 | 60.0 |
| reveal on, Debt Fog | 60.0 | 60.0 |

The 53 to 55 desktop numbers from the loaded runs are real too: on a busy machine the desktop intro and cancel windows fall to about 53. Not fixed in code. A real GPU is not measured.

Lighthouse 13.6.0, mobile defaults, `?nointro`, preview build, 3 runs (CPU before each: 33, 21, 21%):

| Run | Performance | Accessibility | Best practices | TBT | LCP |
|---|---|---|---|---|---|
| 1 | 93 | 100 | 96 | 300 ms | 0.8 s |
| 2 | 95 | 100 | 96 | 240 ms | 1.4 s |
| 3 | 93 | 100 | 96 | 320 ms | 0.8 s |

F1 had 75 and 79 on a loaded machine. Lighthouse was run with Reveal off.

## Checks

| Check | Result |
|---|---|
| `npx.cmd tsc --noEmit` | clean |
| `npx.cmd vitest run` | 14 files, 229 tests pass (5 new in `reveal.test.tsx`) |
| `npx.cmd vite build` | ok |
| `npx.cmd playwright test` | 8 of 8 pass, including axe (with colour contrast) 0 problems on Graveyard and Debt Fog with Reveal on at 1440x900 and 390x844, and `scrollWidth <= innerWidth` at 390 |
| jsdom axe with Reveal on (Graveyard, Debt Fog) | 0 problems |

## Screenshots (`docs/screenshots/`)

Refreshed all by `node scripts/shots.mjs`. New: `desktop-reveal-graveyard.png`, `desktop-reveal-fog.png`, `phone-reveal-graveyard.png`, `phone-reveal-fog.png`.

## Commits (local, not pushed)

- `ce98b16` G1: Reveal mode, mapping rows, tests, screenshots
- Next commit: report, fps and Lighthouse data, measure scripts (`measure-trace.mjs`, `measure-ab.mjs`, updated `measure-f1.mjs` with reveal windows)

`src/engine/renewal.ts` (owner's edit) was never staged. `package.json` was not touched.

## Not done or not verified

- No GPU run. Frame rates are headless software numbers.
- Desktop fps below 55 on a loaded machine (about 53). Not fixed in code.
- On the phone, the Reveal notes sit below the stones. I looked only at the first screen of that layout in a screenshot; the e2e checks width and axe, not overlap further down.
- On the desktop Graveyard, a note can overlap a neighbour stone's edge when stones stand close (a few tags in `desktop-reveal-graveyard.png`).
- A stale Vite lock file for a dead dev server (`node_modules/.vite/lock`) blocked Playwright once. I deleted that one stale file.
- Reveal does nothing in Table view (no effects there).
