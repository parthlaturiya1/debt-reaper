# Review 5: Boards A (25), B (panel), C (6 senior) on commit 404b2a7

Review only. No code or doc edited, nothing committed or pushed (this file is the one new file). Scores are the reviewer's judgement from screenshots and one run, not measurements. Simulated judges, no real users (owner ruling).

## Bugs and regressions first

| # | Finding | Severity | Seen where |
|---|---|---|---|
| B1 | **The live site does not exist.** `https://parthlaturiya1.github.io/debt-reaper/` returned HTTP 404 in this run. `git ls-remote origin` shows `main` is only `a600ca4 Initial commit`. All F-round and README work is local. The README's first line ("Try it in 30 seconds") and every Devpost link point at a 404. | High (a judge's first click fails) | live fetch, `git ls-remote` |
| B2 | **README numbers disagree with the app.** README says 264 unit and 21 browser tests, review table stops at Review 4, Lighthouse 93 to 96. `f5-report.md` and the tour end card say 267 and 28; the F5 Lighthouse run scored 77. A judge sees two sets of numbers. | Medium | `README.md` vs `phone-tour7.png` (card text) |
| B3 | **README contradicts the owner's clips.** README says only `pre-save-engine` ran and the MCP server was "not seen running". Owner says the hook clip shows "2 hooks triggered" and an MCP clip exists. (Open since board W2, items M1 and M2.) | Medium | `README.md` Kiro table and Limits |
| B4 | **Graveyard does not fit a 1366x768 screen.** The bottom row of stones runs under the footer bar. After the tour, the open add-a-subscription drawer also covers the Hotstar stone (desktop). | Medium | `desk-afterTour.png` |
| B5 | **Reveal mode shifts the page.** The headline source line wraps, the stage drops about 65 px and the second row of stones goes off screen. | Low | `desk-reveal.png` |
| B6 | **Stale line after switching views.** "Netflix cancelled. $186 per year saved." stays under Debt Fog. Crossing the boundary moves the demo date to 2026-12-25 and the footer of the graveyard still says 2026-12-01 elsewhere; no line says the date moved. | Low | `desk-cross.png` |
| B7 | **Saved PNG, small flaws.** The Meal-kit dashed line runs along the left edge of the Hotstar stone. Amazon Prime sits alone far right. Size is 1200x675, not 1200x630 (known). Names are whole now: the F5 fix worked. | Low | `exported-graveyard-sample.png`, `og-image.png` (identical file, 165680 bytes) |
| B8 | Lighthouse performance 77 in `f5-lighthouse.json` (machine busy, TBT 1130 ms). Not re-run idle. | Low | `f5-report.md` |

No console errors and no requests to other hosts in 3 runs (desktop, phone 390x844, reduced motion). Page width equals window width at 390 (scrollWidth 390/390). Not a regression: nothing from review 4 got worse.

## What I ran

`npm.cmd run build` (ok, JS 295.35 kB, 92.54 kB gzip). `vite preview --port 4179`, stopped after. One Playwright chromium, three contexts: 1366x768, 390x844, reduced motion. Steps that passed in all three: `?tour=1` to the last card, Save PNG (file opened and viewed), Reveal (R key), Lantern on and off, Cancel Netflix (live text "Netflix cancelled. $186 per year saved."), Table view, Response Card shown after Cross the boundary, source fold present (1 "Read the source" control).

Card in view after Cross: desktop card top y=11.9, height 528 (fits 768). Phone card top y=0.4, height 570 (fits 844). This fix (F5 #5) works.

### Not run, or my script failed
- **Haunt yourself:** my throwaway script clicked the button while the tour had already opened the drawer, so the fill timed out in all 3 runs. That is my script, not an app bug. I did not re-run (budget, one browser). I rely on the F3 and F5 e2e tests for quick-add. I did not see a quick-add result this run.
- **Cross the boundary click step** timed out in my script (card was already open from an earlier state); the screenshots still show the crossed state and the card. Treat the click path as seen once, not twice.
- Not run: Lighthouse, fps, axe (F5 numbers used), screen reader, real phone, real GPU, the Crew app, Kiro IDE.
- I looked at the README, `og-image.png` (same file as the exported poster), and these screenshots: `desk-afterTour`, `desk-cross`, `phone-cross`, `desk-export`, `desk-reveal`, `phone-tour7`. I did not open every file in `docs/screenshots/` (about 40). Files not viewed: judged only by name and by the F5 report.

## What improved since review 4

| Area | Seen |
|---|---|
| Saved PNG and og-image | Clean poster: ground band, whole stone bases, 10 names whole, ghost tags with unused days, headline in two currencies. Review 4's "cuts stones" is closed. |
| Card on phone | In view, top of the screen. Closed. |
| Source text | Folded behind "Read the source", UNVERIFIED tag kept. Closed. |
| Tour end card | Solid panel, 3 facts, no clutter (`phone-tour7.png`). Numbers come from reports. |
| Reveal collisions | Notes stack with no overlap on the demo. |
| README | No longer empty. Has a hook line, a mapping table, a Kiro table with honest "not seen" notes, limits. LICENSE exists (MIT). `pages.yml` runs tests then builds. |
| Proof | 267 unit, 28 browser tests, axe 0, 0 foreign requests. |

## Averages (R4 = `boards-r4`, then reviews 1 to 4, now)

Board A, overall:

| R4 | R1 | R2 | R3 | R4 (review) | **Review 5** |
|---|---|---|---|---|---|
| 6.40 | 6.80 | 7.09 | 7.50 | 7.58 | **7.59** |

Board C, overall (first used in review 2): R2 6.67, R3 7.23, review 4 7.40, **review 5 7.53**.

| Criterion | A (R4 -> now) | C (R4 -> now) | B (now) | Gap to 8 (A / C) | Gap to 9 (A / C) |
|---|---|---|---|---|---|
| Impact | 7.2 -> 7.3 | 7.0 -> 7.2 | 7.2 | 0.7 / 0.8 | 1.7 / 1.8 |
| Design | 7.7 -> 7.9 | 7.8 -> 8.0 | 8.0 | 0.1 / 0 | 1.1 / 1.0 |
| Tech + Kiro | 7.4 -> 7.4 | 7.7 -> 7.8 | 7.7 | 0.6 / 0.2 | 1.6 / 1.2 |
| Innovation | 7.5 -> 7.6 | 7.7 -> 7.7 | 7.6 | 0.4 / 0.3 | 1.4 / 1.3 |
| Presentation | 8.0 -> 7.8 | 6.8 -> 7.0 | 7.4 | 0.2 / 1.0 | 1.2 / 2.0 |
| **Overall** | 7.58 -> **7.59** | 7.40 -> **7.53** | 7.58 | 0.41 / 0.47 | 1.41 / 1.47 |

Presentation fell on Board A because B1 (404 front door) and B2 (README numbers) hurt a judge's first minute. Board C holds Presentation low because the video does not exist.

## Board A: 25 judges (I / D / T / N / P)

Same 25 as review 4. Moves only where this run gave a reason.

| # | Judge | I | D | T | N | P | Avg | Improved | Still disappoints | Fix |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon veteran | 7 | 8 | 8 | 8 | 8 | 7.8 | Real README | Live link 404 | Push and deploy |
| 2 | AWS/Kiro PM | 7 | 8 | 8 | 8 | 7 | 7.6 | 4 specs, 7 steering | Kiro not shown working in the repo | Embed the 4 clips |
| 3 | Motion designer | 7 | 8 | 8 | 8 | 8 | 7.8 | Clean tour end | Reveal shifts the page (B5) | Reserve note space |
| 4 | Typographer | 7 | 8 | 7 | 7 | 8 | 7.4 | PNG names whole | PNG line over a stone | Route leader lines |
| 5 | Game art director | 7 | 8 | 7 | 8 | 8 | 7.6 | Ghost line to stone | Line grazes neighbour (B7) | Offset line |
| 6 | Screen-reader auditor | 7 | 8 | 8 | 7 | 7 | 7.4 | Card focused, axe 0 | No real screen-reader run | One NVDA pass |
| 7 | India consumer-law lawyer | 7 | 8 | 7 | 7 | 7 | 7.2 | Source folded, UNVERIFIED kept | No lawyer check | Lawyer note or keep tag |
| 8 | US FDCPA attorney | 7 | 7 | 7 | 7 | 7 | 7.0 | Same | 2 US rules | Keep scope |
| 9 | Debt-stressed 45-year-old | 8 | 8 | 7 | 7 | 8 | 7.6 | Source no longer a wall | Needs own data typed in | Tour ends in add drawer (ok) |
| 10 | Gen-Z student | 8 | 8 | 7 | 8 | 8 | 7.8 | PNG poster | Drawer covers a stone (B4) | Sheet below stage |
| 11 | Grandparent | 7 | 7 | 7 | 6 | 7 | 6.8 | Same | Small text, many buttons | Fewer top buttons |
| 12 | Fintech founder | 7 | 7 | 8 | 8 | 8 | 7.6 | Same | Needs CSV | Say local-only (done) |
| 13 | VC | 7 | 7 | 7 | 7 | 7 | 7.0 | $86 vs $219 hook | No market proof | Stay in limits |
| 14 | Security/privacy engineer | 7 | 7 | 8 | 7 | 7 | 7.2 | 0 foreign requests again | unsafe-inline (stated) | None |
| 15 | Frontend perf engineer | 7 | 7 | 8 | 7 | 7 | 7.2 | fps 59.6 | Lighthouse 77, software only | Idle re-run, real GPU |
| 16 | Data-viz expert | 8 | 8 | 8 | 8 | 8 | 8.0 | No reveal overlap | Reveal shift | Reserve space |
| 17 | Film editor | 7 | 8 | 7 | 8 | 8 | 7.6 | End card clean | No video | Record it |
| 18 | Halloween fan | 7 | 8 | 7 | 8 | 9 | 7.8 | Poster in README | Amazon Prime alone on poster | Even spacing |
| 19 | Gimmick skeptic | 8 | 8 | 8 | 8 | 8 | 8.0 | Tests back claims | README numbers stale (B2) | Sync |
| 20 | Non-English speaker | 7 | 8 | 7 | 7 | 8 | 7.4 | Plain gloss | "time-barred" term | Gloss in tour |
| 21 | Mobile-only user | 7 | 8 | 7 | 7 | 8 | 7.4 | Card in view | Many buttons | Same |
| 22 | Teacher | 8 | 8 | 7 | 8 | 8 | 7.8 | Same | No glossary | One line |
| 23 | Journalist | 8 | 8 | 7 | 8 | 8 | 7.8 | $654 to $468 | Link dead | Deploy |
| 24 | Past Kiroween winner | 7 | 8 | 8 | 8 | 8 | 7.8 | Poster, README | No video yet | Video |
| 25 | Judge with 200 entries | 7 | 8 | 7 | 8 | 8 | 7.6 | README opens well | 404 first click | Deploy |

Column means from the rows: I 7.28, D 7.88, T 7.40, N 7.60, P 7.80, overall 7.59. The gain over review 4 (7.58) is +0.01: real fixes (PNG, card, fold, end card) offset by B1 and B2.

## Board B: panel debate (5 experts: design, engineering, legal, accessibility, story)

- Design: poster, card position and end card all closed. Remaining: stage does not fit 768 px, drawer covers a stone. "Design is at 8 on a laptop; the phone is ahead of the laptop."
- Engineering: tests and proof are real. README quotes old counts. "A README number that a test does not generate will drift again." Extend `gen-proof` to README.
- Legal: unchanged. Every rule is UNVERIFIED and says so. Cannot rise without a lawyer or official pages.
- Accessibility: axe 0, focus moves to card. No screen-reader pass.
- Story: the owner has no human moment in any file. Board will not invent one. The idea is clear in 10 s; the front door (404) breaks it.
- Consensus: I 7.2, D 8.0, T 7.7, N 7.6, P 7.4, overall 7.58. Top move: deploy, then video.

## Board C: 6 senior judges

| Judge | I | D | T | N | P | Avg | Note |
|---|---|---|---|---|---|---|---|
| Kiroween head judge | 7 | 8 | 8 | 8 | 7 | 7.6 | Needs the Kiro clips in the entry |
| Staff engineer | 7 | 8 | 8 | 8 | 7 | 7.6 | Honest limits; README numbers stale |
| Product designer | 7 | 8 | 8 | 8 | 7 | 7.6 | Poster and card good; 768 px fit |
| Consumer-finance regulator-type | 7 | 8 | 7 | 7 | 7 | 7.2 | UNVERIFIED rules cap trust |
| Venture partner | 7 | 8 | 8 | 7 | 7 | 7.4 | No market proof, no video |
| Documentary editor | 8 | 8 | 8 | 8 | 7 | 7.8 | Strong idea, no video, link 404 |

Means: I 7.17, D 8.0, T 7.83, N 7.67, P 7.0, overall **7.53**.

## Gap plan

Honest reading: code can move Design to about 8.2 and the README to a clean front door. It cannot move Impact, Presentation or Tech+Kiro past about 8 without proof that does not exist yet. 9 on all five is not reachable on this entry; I do not promise it.

### Ranked code fixes (max 8)

| # | Fix | Effort | Files | Moves | Rule check |
|---|---|---|---|---|---|
| 1 | Sync README: counts 267 / 28, add Review 5 row, current Lighthouse, and generate the proof table from the same JSON the tour uses | S | `README.md`, `scripts/gen-proof.mjs` | P, T | Numbers from reports only; no unbacked claim |
| 2 | Fit the stage in 1366x768 so the bottom stone row clears the footer | M | `src/ui` stage layout (Graveyard view) | D, P | Layout only; no new view |
| 3 | After tour Done, open the add drawer as a panel beside or below the stage, not over stones | S | `src/app/App.tsx`, drawer CSS | D | F5 decision kept (drawer opens); only placement changes |
| 4 | Reserve space for the Reveal headline source line so the stage does not shift | S | CSS for headline/Reveal | D | Reveal rows unchanged |
| 5 | PNG: offset leader lines so none grazes a neighbour stone; even out far-right stones; export 1200x630 for og | S | `exportPng.ts`, `public/og-image.png` | D, P | Mapping row stays; no decoration without data |
| 6 | Clear or time out the "Netflix cancelled" line on view change; show "demo date moved to 2026-12-25" on Cross | S | `src/app/App.tsx` | D, I | Text from state only |
| 7 | Idle Lighthouse re-run; if performance stays under 90, cut main-thread work (TBT 1130 ms) | M | build config, entry code | T | No new dependency |
| 8 | Add a one-line gloss of "time-barred" in the tour | S | tour copy | I, D | Plain words, no legal advice |

### Non-code proof still needed (exact content)

| # | Item | Exact content | Moves |
|---|---|---|---|
| 1 | **Push and deploy** | Run in the repo: `git push origin main`, then in GitHub Settings > Pages set Source = GitHub Actions. Check `https://parthlaturiya1.github.io/debt-reaper/?tour=1` loads. Needed before any other proof counts. | P (large) |
| 2 | **Video** | 90 to 110 s, public YouTube, following `docs/submission/video-script.md`: open on cancelling Netflix, cross the boundary, one steering file, one hook, one spec (board tip). Put the link into `devpost.md` (still `TODO`). | P, I |
| 3 | **Kiro clips in the entry** | Link the 4 recorded clips (spec, steering, hook "2 hooks triggered" with tests passing, MCP). Then fix B3: name the 2 hooks that fired and say the MCP server ran, in README, `kiro-story.md`, Devpost, blog, crew README. | T |
| 4 | **Crew app install** | Install it in live Kiro Crew, record the 30 s clip (plan in `CHECKLIST.md`), update `crew-app-form.md` with what you saw. | T, N |
| 5 | **Real-hardware numbers** | One idle-laptop Lighthouse run and one fps run on a real GPU or phone; paste into a report. | T |
| 6 | **Legal check** | Read the official statute pages for India, CA, TX, or a lawyer's note; until then keep UNVERIFIED on screen. | I |
| 7 | **Screen-reader pass** | One NVDA or VoiceOver run of tour, card and table; one paragraph of what was heard. | D |
| 8 | **Official rules page** | Open the official Kiroween rules page and the deadline clock (Dec 4 2026, 14:00 PT is from a secondary source). | Entry safety |

## Judge's first file: README.md

Strong: one-line hook with a sourced number, a 30-second tour link at the top, three images, a table that ties every effect to a value, an honest Kiro table, a Limits list, MIT licence. A judge understands the idea in about 15 s.
Weak: first link is a 404 today (B1); counts and Lighthouse are stale (B2); the Kiro table under-claims the hook and MCP clips (B3); "How the review boards moved the score" is simulated scores shown near the top, which a judge may read as padding, so keep it but move it below Limits after the video exists. README score as a first file: about 7.5 now, about 8.3 after fixes 1 and non-code 1 and 3.

## Limits

Simulated judges, one run, demo data only. I did not see Haunt yourself work this run (my script failed). I did not open every screenshot. Scores are judgement, not measurement. Nothing was pushed, edited or committed except this file. The preview server on port 4179 was stopped.


