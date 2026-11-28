# Review 6: Boards A (25), B (panel), C (6 senior) on 2eb8d56, plus pre-push check

Review only. Nothing edited, committed or pushed except this file. Simulated judges, no real users (owner ruling). The working tree had other uncommitted doc edits (a sync worker); I did not touch them. Scores are judgement, not measurement.

## Bugs first

| # | Finding | Severity | Seen |
|---|---|---|---|
| B1 | **One unit test fails when the machine is busy:** `src/ui/fog.test.tsx` "axe: 0 violations, with and without the Response Card" hit the 5000 ms default timeout (2 of 2 `npm.cmd test` runs here: 271 of 272). CI runs `npm test` first and `deploy` needs it. A slow Linux runner can block the deploy. | **High (pre-push)** | `npm.cmd test` x2 |
| B2 | README still has visible placeholders: `Video: [VIDEO-LINK].` and `(works after the push)` in the first paragraph. | **High (pre-push)** | `README.md` line 5 |
| B3 | README score table stops at Review 4 and its source line says `review-4.md`. Review 5 exists. README says "board A: 25 judges" for numbers that are now older. | Medium | `README.md` |
| B4 | **Haunt yourself, PNG:** with a user-added stone, a ghost name box covers part of a neighbour's number (Spotify "$131.88/yr" loses its "$1" under the Gym Pass ghost label). Adobe and Iron Peak names print smaller than other stones. | Medium | `d-export.png` (my run) |
| B5 | **Reveal after adding a subscription (1366x768):** at 700 ms the screen showed one stone (Adobe) and notes piled at the bottom, others missing. Could be mid-animation. I did not re-check at 2 s. Treat as unconfirmed. | Medium (unconfirmed) | `d-reveal.png` |
| B6 | Debt Fog at 1366x768: the column titles ("Fog", rule names) run above the top of the screen until you scroll; the "90 d left" label sits on the gold line. Page height 1294 px at 768. | Low | `debt.png` |
| B7 | Ghost over Hotstar on screen shows "unused 294d" without the name (Netflix and Meal kit show names). | Low | `d-lantern.png`, `og-image.png` shows the name, so screen and PNG differ |
| B8 | Phone 390x844: big empty gap between stone rows; the second row starts below the fold. | Low | `p-hauntsub.png` |
| B9 | Stage is scaled to 0.86 at 1366x768, so text is about 12 px (f6-report says so). | Low | f6-report |

Closed since review 5: stage fits 1366x768 with all stones above the footer (`d-lantern.png`); add form sits under the stage and covers nothing; PNG is 1200x630 and the og-image is the same size; Meal-kit line no longer runs along Hotstar; "Demo date moved to 2026-12-25." shows after Cross; "time-barred" gloss in the tour; README no longer says only one hook ran. No console errors, 0 foreign requests in all runs.

## What I ran

`npm.cmd run build` (ok, JS 296.12 kB, 92.84 kB gzip). `vite preview --host 127.0.0.1 --port 4179`, stopped after. One Chromium, contexts 1366x768, 390x844, reduced motion. Throwaway scripts in `%TEMP%\r6`.

| Step | 1366x768 | 390x844 | Reduced motion |
|---|---|---|---|
| `?tour=1` to end card | pass | pass | tour starts, is step-by-step (not auto), I did not click through |
| Page width = window width | 1366/1366 | 390/390 | 1366/1366 |
| Haunt yourself: subscription | pass (stone, status line "Gym Pass added. It renews in 9 days. Unused 365 days, so it is a ghost.") | pass | pass |
| Haunt yourself: debt | pass, from the Debt Fog tab (button only exists there; my first script clicked on the wrong tab) | same | same |
| Save PNG (opened) | pass, 1200x630 | pass | pass |
| Reveal | see B5 | pass (no error) | pass |
| Lantern, Cancel Netflix | pass, live line "Netflix cancelled. $186 per year saved." | pass | pass |
| Cross the boundary | pass, "Demo date moved to 2026-12-25." card beside the fog | pass | pass |
| Source fold | seen folded ("Rule and source", UNVERIFIED tag, "Read the source" inside); I did not unfold it in a clean run | not unfolded | not unfolded |
| Table view | pass | pass | pass |

Not run: Lighthouse, fps, axe (F6 numbers used), screen reader, real GPU or phone, Crew app, Kiro IDE, Playwright suite (needs port 5179 and `npx.cmd`), Linux.

Looked at: `d-aftertour`, `d-hauntsub`, `d-export`, `d-cross`, `d-reveal`, `p-hauntsub`, `d-lantern`, `debt`, `rm`, `d-table`, `public/og-image.png`. I did NOT open every file in `docs/screenshots/` (about 40); the rest are judged by name and by F6 report.

## Averages

| Criterion | A (R5 -> now) | C (R5 -> now) | B (R5 -> now) | Gap to 8 (A / C) | Gap to 9 (A / C) |
|---|---|---|---|---|---|
| Impact | 7.28 -> 7.24 | 7.17 -> 7.17 | 7.2 -> 7.2 | 0.76 / 0.83 | 1.76 / 1.83 |
| Design | 7.88 -> 7.92 | 8.00 -> 8.00 | 8.0 -> 8.0 | 0.08 / 0 | 1.08 / 1.0 |
| Tech + Kiro | 7.40 -> 7.40 | 7.83 -> 7.83 | 7.7 -> 7.7 | 0.60 / 0.17 | 1.60 / 1.17 |
| Innovation | 7.60 -> 7.56 | 7.67 -> 7.67 | 7.6 -> 7.6 | 0.44 / 0.33 | 1.44 / 1.33 |
| Presentation | 7.80 -> 7.63 | 7.00 -> 7.00 | 7.4 -> 7.4 | 0.37 / 1.0 | 1.37 / 2.0 |
| **Overall** | **7.59 -> 7.55** | **7.53 -> 7.53** | 7.58 -> 7.58 | 0.45 / 0.47 | 1.45 / 1.47 |

Flat. The F6 layout fixes are real and Design holds at 8. Presentation on A drops because the README still shows placeholders and old numbers on the first screen, and new flaws appear when a judge adds their own data (B4, B5). Reaching 8 on every criterion is not possible from code alone: Impact, Presentation and Tech+Kiro lack proof that does not exist yet (see Proof). I do not promise 9.

## Board A: 25 judges (I / D / T / N / P)

| # | Judge | I | D | T | N | P | Avg | Why it moved or stayed |
|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon veteran | 7 | 8 | 8 | 8 | 8 | 7.8 | Same. Placeholder in README line 5 |
| 2 | AWS/Kiro PM | 7 | 8 | 8 | 8 | 7 | 7.6 | Clips not in the entry |
| 3 | Motion designer | 7 | 8 | 8 | 8 | 8 | 7.8 | Reveal no longer shifts (e2e). B5 unconfirmed |
| 4 | Typographer | 7 | 8 | 7 | 7 | 8 | 7.4 | Label over a number in PNG (B4) |
| 5 | Game art director | 7 | 8 | 7 | 8 | 8 | 7.6 | Same |
| 6 | Screen-reader auditor | 7 | 8 | 8 | 7 | 7 | 7.4 | No real run |
| 7 | India consumer-law lawyer | 7 | 8 | 7 | 7 | 7 | 7.2 | UNVERIFIED stays |
| 8 | US FDCPA attorney | 7 | 7 | 7 | 7 | 7 | 7.0 | Same |
| 9 | Debt-stressed 45-year-old | 8 | 8 | 7 | 7 | 8 | 7.6 | Add-debt works, status line clear |
| 10 | Gen-Z student | 8 | 8 | 7 | 8 | 8 | 7.8 | Drawer no longer covers stones |
| 11 | Grandparent | 7 | 7 | 7 | 6 | 7 | 6.8 | 12 px text at 768 (B9), many buttons |
| 12 | Fintech founder | 7 | 8 | 8 | 8 | 8 | 7.8 | Fit fixed |
| 13 | VC | 7 | 8 | 7 | 7 | 7 | 7.2 | No market proof |
| 14 | Security/privacy engineer | 7 | 8 | 8 | 7 | 7 | 7.4 | 0 foreign requests again |
| 15 | Frontend perf engineer | 7 | 8 | 8 | 7 | 7 | 7.4 | Lighthouse 98 on a quiet run, software only. Flaky unit test (B1) |
| 16 | Data-viz expert | 8 | 8 | 8 | 8 | 7 | 7.8 | B5 |
| 17 | Film editor | 7 | 8 | 7 | 8 | 8 | 7.6 | No video |
| 18 | Halloween fan | 7 | 8 | 7 | 8 | 9 | 7.8 | Poster good |
| 19 | Gimmick skeptic | 8 | 8 | 8 | 8 | 7 | 7.8 | README numbers again behind |
| 20 | Non-English speaker | 7 | 8 | 7 | 8 | 8 | 7.6 | Gloss added in tour |
| 21 | Mobile-only user | 7 | 8 | 7 | 7 | 8 | 7.4 | Gap between rows (B8) |
| 22 | Teacher | 8 | 8 | 7 | 8 | 8 | 7.8 | Gloss helps |
| 23 | Journalist | 8 | 8 | 7 | 8 | 8 | 7.8 | Link not live |
| 24 | Past Kiroween winner | 7 | 8 | 8 | 8 | 8 | 7.8 | No video |
| 25 | Judge with 200 entries | 7 | 8 | 7 | 8 | 8 | 7.6 | README opens with placeholders |

Mean of the 25 rows: 7.55.

## Board B: panel

- Design: fit and drawer fixed; poster clean. Left: 12 px text at 768, B4, B6.
- Engineering: proof.json now exists. README is still hand-typed and behind again. One test times out under load (B1).
- Legal: unchanged. Rules UNVERIFIED and labelled. Cannot rise without official pages.
- Accessibility: axe 0 per reports; no real screen-reader run.
- Story: the first screen of the README still shows `[VIDEO-LINK]`. No owner words exist yet.
- Consensus: I 7.2, D 8.0, T 7.7, N 7.6, P 7.4, overall **7.58**.

## Board C: 6 senior judges

| Judge | I | D | T | N | P | Avg | Note |
|---|---|---|---|---|---|---|---|
| Kiroween head judge | 7 | 8 | 8 | 8 | 7 | 7.6 | Needs clips in the entry |
| Staff engineer | 7 | 8 | 8 | 8 | 7 | 7.6 | Flaky test, README stale |
| Product designer | 7 | 8 | 8 | 8 | 7 | 7.6 | Fit fixed; scaled text |
| Consumer-finance regulator-type | 7 | 8 | 7 | 7 | 7 | 7.2 | UNVERIFIED caps trust |
| Venture partner | 7 | 8 | 8 | 7 | 7 | 7.4 | No market proof |
| Documentary editor | 8 | 8 | 8 | 8 | 7 | 7.8 | No video, link 404 |

Means: I 7.17, D 8.0, T 7.83, N 7.67, P 7.0, overall **7.53** (review 5: 7.53).

## Ranked fixes (max 6)

| # | Fix | Effort | Files | Moves |
|---|---|---|---|---|
| 1 | Make the failing axe test pass reliably: raise its timeout (for example 20 s) or set `testTimeout` in `vite.config.ts` | S | `src/ui/fog.test.tsx` or `vite.config.ts` | T, P (CI green) |
| 2 | README: remove `[VIDEO-LINK]` and "(works after the push)" once the link is live; add the Review 5 and 6 rows; point "Source" to the newest review; generate proof rows from `proof.json` | S | `README.md`, `scripts/gen-proof.mjs` | P, T |
| 3 | PNG and screen: keep ghost name boxes off neighbouring numbers; show the name on the Hotstar ghost; give long names the same font size | M | `exportPng.ts`, ghost label in `src/ui` | D, P |
| 4 | Re-check Reveal after adding a stone (wait 2 s); if broken, fix the layout | S | `GraveyardView.tsx` Reveal CSS | D |
| 5 | Debt Fog at 768: keep column titles inside the stage; move "d left" off the gold line | M | Debt Fog view CSS | D |
| 6 | Phone: pull the second stone row up (less gap) | S | stage layout for narrow screens | D |

## Proof that does not exist yet (listed once)

Push and live link; video; Crew app live clip; owner's own words; the four Kiro clips linked in the entry (name the 2 hooks, state the MCP run); official statute pages or a lawyer note; real-GPU numbers; one screen-reader pass. These cap Impact, Presentation and Tech+Kiro near 8.

## Pre-push check

### Must fix before push

| # | Item | Fix |
|---|---|---|
| 1 | `fog.test.tsx` axe test times out under load, and CI `deploy` needs the `test` job (B1) | Raise timeout. After the push, read the first Actions run. |
| 2 | README first paragraph: `[VIDEO-LINK]` and "(works after the push)" (B2) | Edit once the video and link are live, or remove the video sentence. |
| 3 | README score table and source line are one review behind (B3). The sync worker may already be fixing this. | Sync, then re-read. |

### Checked and fine

| Check | Result |
|---|---|
| Secrets | `git grep` for AWS, GitHub, `sk-` keys and private-key headers: none. `.env` is gitignored. |
| Personal data | Author is Parth Radheshyam Laturiya / parthlaturiya1 (matches README licence line). A local path `C:\Users\HP\...` appears in `docs/research/legal-and-powers.md` and `docs/verification/k2-report.md`. Harmless, tidy later. |
| `.kiro` | Not gitignored. 25 files tracked (4 hooks, mcp.json, 4 specs, 7 steering, etc.). |
| LICENSE | MIT present, tracked. |
| `test-results/`, `playwright-report/`, mp4, zip, log | None tracked. (`.gitignore` does not list `test-results` or `playwright-report`; add both so a local Playwright run cannot commit them.) |
| Linux CI | `pages.yml` uses ubuntu, Node 22, `npm ci`, `npm test` (vitest on `src` and `tests` only), `npm run build`. `prebuild` is `node scripts/gen-proof.mjs`, plain Node. `scripts/pre-commit.mjs` handles `npm` vs `npm.cmd`. `playwright.config.ts` uses `npx.cmd` but is not run in CI. I could not run Linux; I did not check a case-sensitive import mismatch beyond tsc passing (TS checks casing by default). |
| Build | Passes here. |
| Remote | `origin` is `github.com/parthlaturiya1/debt-reaper`. `main` on the remote is only the initial commit (from review 5; I did not re-check). |
| Large files | Biggest tracked: 13 Lighthouse JSONs, about 9.0 MB total (0.6 MB each, with embedded screenshots), and one 649 KB PNG. Not a blocker. |

### Fine after push

- Lighthouse JSON bloat (keep `f6-*` and `proof.json`; delete the rest if you want a lighter repo).
- `MASTER-PROMPT.md` in the repo root (owner's brief): harmless, it reads as the project contract.
- Local paths in two docs.
- `npx.cmd` in `playwright.config.ts` (Windows-only; only matters if a judge runs e2e on Linux).
- Pages setting: Settings > Pages > Source = GitHub Actions must be set by the owner before the deploy job can pass.

## Limits

Simulated judges, one run per size. Reveal after adding a stone (B5) and the unfolded source were not re-checked. `npm test` was run twice on a busy machine and failed the same single test both times; I did not run it idle. Linux CI not run. Preview server stopped; port 4179 freed.
