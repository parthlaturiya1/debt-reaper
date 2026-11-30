# How Debt Reaper was built with Kiro and Kiro Crew

**People guess they spend $86 a month on subscriptions. Itemized, it is $219** (C+R Research, 2022, 1,000 US consumers; `docs/research/impact.md`, fact 1). Debt Reaper draws that hidden money as ghosts and fog. This is the log of how it was built.

**In one line:** I set the rules, Kiro Crew workers built and checked the app in 18 short tasks, and AI review boards told us where it was weak. Below: the idea, the build, the proof, and the limits.

This is a plain build log for the Kiroween 2026 write-up. Every date and commit comes from `git log`. Every claim points to a file in `docs/verification/`. Where something was not seen working, it says so. Times are India Standard Time. They are commit times. Workers often committed at the end of a task, so a task took longer than the gap between its commits.

## 1. The problem and the idea

The owner (Parth Radheshyam Laturiya, a student) chose the problem: people lose track of subscriptions and old debts. The survey above gives the size for subscriptions. For debts, the US rule 12 CFR 1006.26 says a collector must not sue, or threaten to sue, on a time-barred debt (`impact.md`, fact 4). Many people do not know where that line is.

The idea: draw both as a graveyard. The rule is "no decoration without data": every picture must show a real number. The plan is in `MASTER-PROMPT.md`.

## 2. Who did what

| Who | What |
|---|---|
| Owner (human) | Picked the problem and the theme. Set the rules in `MASTER-PROMPT.md`. Chose the MIT license and a live link on GitHub Pages. Decided which review fixes to do. Owns the video, the real submission and the legal check. Wrote some lines in `src/engine/renewal.ts` by hand. Workers must not touch them. |
| Kiro Crew lead (an AI session) | Split work into tasks, wrote each task card, read each worker's report, ordered the next round. |
| Kiro Crew workers (AI sessions, one per task) | Wrote specs, tests, engines, UI, scripts and docs. Each ended with a report in `docs/verification/` and local commits. |
| Reviewer sessions (AI) | Played 25 judges, a 5-expert panel and a 10-role writers board. They did not edit code. Their scores are judgement, not real people. |
| Kiro IDE (owner) | Holds the specs, steering and hooks. Kiro IDE reported 2 hooks triggered when the agent edited an engine file, and the 148 engine tests pass when run in the IDE terminal (video, about 1:16). |

## 3. Timeline (from `git log`)

| When | Commit | What happened |
|---|---|---|
| 11-27 18:50 | `a600ca4` | Initial commit. |
| 11-27 18:55 to 19:02 | `d096af5` to `08086d0` (R1) | Scaffold. `docs/formulas.md`, `docs/data-spec.md`, steering files, four hooks, a git pre-commit script, specs in a fixed sentence format (EARS). 148 tests written first; 143 failed on purpose because the engines were not written. |
| 11-27 19:05 to 19:07 | `416c0e2` to `43d5d58` (R2) | Engines for dates, renewal, limitation and priority written until the 148 tests passed. CSV parser and `demo-data.csv`. Hook matchers fixed for Windows paths. |
| 11-27 19:17 to 19:28 | R3, R4 | App shell, table view, SVG graveyard, Debt Fog, Reaper, Lantern, Response Card, one Playwright flow, axe fixes. |
| 11-27 20:00 to 20:27 | R4b | Opening sequence, fog hero, lantern light, performance fixes. |
| 11-27 20:44 to 21:58 | F1, G1, G2 | Phone fit, Reveal mode (every effect shows its source number), a dev-only MCP server over the engines, fps and Lighthouse runs, first review boards and impact research. |
| 11-28 18:51 to 19:03 | F2 | Graveyard layout, fog wall curve, hedged verdict wording, tests. Review 2. |
| 11-28 19:04 to 19:48 | F3, S1, K1 | Quick-add ("Haunt yourself"), Judge tour, Save PNG. Specs completed (`S1`, 54 of 60 tasks ticked). The first Crew app. Review 3 and the legal and powers research. |
| 11-28 20:01 to 20:18 | K2, F4, review 4 | Crew app checked against the installed Kiro Crew manifest parser. Review-3 bugs fixed, rule text rewritten from the legal research, share preview. Review 4 found that `README.md` was 13 bytes. |
| 11-28 20:21 | R5 | README, MIT license, GitHub Pages workflow, the "why a crew app" section, this story. |
| 11-28 20:25 to 20:41 | D1, WF1, F5, WF2, writers boards | Submission drafts, first write-up fixes, PNG and tour end-card fixes, writers boards W1 and W2. WF2 (`ce0f686`, "board W2 fixes and deeper pass on write-ups"). |
| 11-28 20:59 to 21:20 | WF3, F6, review 5, WF4 | Write-up fixes with a sourced start date (`2c29bfc`). F6 (`a9d3b7f`, `b812ebd`): fit at 1366x768, drawer below the stage, PNG 1200x630, `proof.json`. Review 5 and writers board W3 (`2eb8d56`). WF4 (`5e7539a`, `88635d7`, `b2659b7`): numbers synced to `proof.json`, MCP clip lines. |
| 11-28 22:05 to 22:23 | F7, review 6, writers board W4 | F7 (`ef1ca04`, `ff0ce67`, `78a4a34`): test timeout, ghost names always shown, equal PNG fonts, Debt Fog label, new report, Lighthouse run and `proof.json`. Review 6 (average 7.55). Writers board W4 scored the set 8.1. |

## 4. How the process worked

1. **Requirements and tests first.** R1 wrote the requirements, formulas and failing tests. The design and task files for the engine specs came later, in S1 (28 November, commit `2789af8`). The UI spec was written after the first UI. R2 only made the tests pass. A worker could not edit a test to make it pass.
2. **A mapping table as the contract.** `.kiro/steering/product.md` lists every effect and its source value. A new effect needed a new row before it was merged.
3. **One worker, one report.** Each task ended with a file in `docs/verification/` that lists what was run and what was **not** checked. That kept claims honest.
4. **Review boards.** After each round, reviewers scored five criteria. The overall average went 6.40, 6.80, 7.09, 7.50, 7.58, 7.59, 7.55 over six reviews (see the README table). Each review listed the next fixes.
5. **Legal wording from research.** A research worker looked for the statutes on mirror sites (official pages returned 403 or timed out). No statute was read on an official page. Rule text was rewritten from it, and the on-screen UNVERIFIED mark stayed.

## 5. Where Kiro features helped

- **Specs** gave workers a written target. The engine specs cover 36 tasks. The UI spec covers 24. The requirements were written before the engines. The design and task files were added after them.
- **Steering** stopped drift. The scope guard blocked new views and new engines late in the build.
- **Hooks.** Kiro IDE reported 2 hooks triggered when the agent edited an engine file, and the 148 engine tests pass when run in the IDE terminal (video, about 1:16). The other hooks are written, not seen firing.
- **MCP** let an agent ask the engines for a verdict instead of doing date math. The server has a spawn test, and I recorded it answering inside Kiro IDE.
- **Kiro Crew** ran the workers, the reviews and the Crew app.

## 6. Proof

| Check | Result | File |
|---|---|---|
| Unit tests | 273 passed (20 files) | `docs/verification/f7-report.md` |
| Browser tests | 34 passed, axe 0 violations, 0 foreign requests | `f7-report.md` |
| Frames per second, whole tour | 59.9 desktop, 60 phone (headless, software rendering) | `f6-fps.json` |
| Lighthouse mobile | accessibility 100, best practices 100, SEO 91. Performance 99 on the latest run (88 to 98 in the three before; depends on machine load) | `f7-report.md`, `f7-lighthouse.json` |
| Requests to other sites | 0 | `f7-report.md` |

### Score journey

| Round | App board overall (25 simulated judges) | Writers board (10 roles) |
|---|---|---|
| Boards R4 | 6.40 | |
| Review 1 | 6.80 | |
| Review 2 | 7.09 | |
| Review 3 | 7.50 | |
| Review 4 | 7.58 | |
| Review 5 | 7.59 | |
| Review 6 | 7.55 | |
| Writers W1 (before WF1) | | 7.2 |
| Writers W2 (after WF1) | | 7.9 |
| Writers W3 (after WF2) | | 8.1 |
| Writers W4 (after WF4) | | 8.1 |

These are simulated judges. A write-up score of 9 was not reached on paper (`board-w4.md`, "Points capped only by owner proof").

## 7. What did not work

- **One hook path matcher failed on Windows backslashes.** It was fixed (`c07786d`, `eac0569`). In my tests a hook only warned; it did not block a commit. So a git script does the real block and the hook only warns.
- **Reviewers found real bugs late.** A ghost drew over the wrong stone, the More menu stayed open, the PNG was plainer than the app, and Debt Fog scrolled sideways with seven debts. F4 fixed them. The ghost overlap is now labelled, not removed.
- **The legal rules were partly wrong at first.** The first rules said paying always restarts the clock. Secondary sources say a Texas debt buyer cannot revive a debt that way, and a California payment alone does not. No statute page was read and no lawyer has checked it. The rules stay UNVERIFIED on screen.
- **Lighthouse swung with machine load.** It scored 62 to 82 on a busy laptop in early runs. The latest four runs scored 88, 98, 98 and 99. No code cause was found.
- **Tour proof numbers were typed constants.** F5 now generates them from the reports (`scripts/gen-proof.mjs`).
- **The README was empty** until review 4 found it. Nobody owned it.
- **The Crew app was never installed in a live Kiro Crew.** It passed Kiro Crew's own manifest parser and agent validator only (`docs/verification/k2-report.md`).

## 8. What a human still has to do

- Deploy to GitHub Pages and check the live link.
- The demo video (cut 4, 2:01.9) is made. The link is added when it is uploaded.
- Install and enable the Crew app, record the 30-second clip, and say what did not run.
- Have a lawyer check the three rules, or keep UNVERIFIED visible.
- Open the official Kiroween rules page. The rule summaries here came from secondary sources.

## 9. What this log does not claim

- No claim that the app helps real people. No real user has tried it yet. Next step: ask 5 people to try the 30-second tour and note where they stop.
- No claim about the law. Rules are illustrative.
- The review scores come from simulated judges.
