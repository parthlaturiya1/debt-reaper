# How Debt Reaper was built with Kiro and Kiro Crew

**In one line:** I set the rules, Kiro Crew workers built and checked the app in 17 short tasks, and AI review boards told us where it was weak. Below is what worked, what did not, and what is still unchecked.

This is a plain build log for the Kiroween 2026 write-up. Every date and commit comes from `git log`. Every claim points to a file in `docs/verification/`. Where something was not seen working, it says so.

Times are India Standard Time. They are commit times. Workers often committed at the end of a task, so a task took longer than the gap between its commits.

## The idea in one paragraph

The owner (Parth Radheshyam Laturiya, a student) chose the problem: people lose track of subscriptions and old debts. The rule was "no decoration without data": every picture must show a real number. The plan is in `MASTER-PROMPT.md`. Kiro Crew workers did the build in short, numbered tasks. Simulated review boards scored each round, and their gaps became the next tasks.

## Who did what

| Who | What |
|---|---|
| Owner (human) | Picked the problem and the theme. Set the rules in `MASTER-PROMPT.md`. Chose the MIT license and a live link on GitHub Pages. Decided which review fixes to do. Owns the video, the real submission and the legal check. Wrote some lines in `src/engine/renewal.ts` by hand. Workers must not touch them. |
| Kiro Crew lead (an AI session) | Split work into tasks, wrote each task card, read each worker's report, ordered the next round. |
| Kiro Crew workers (AI sessions, one per task) | Wrote specs, tests, engines, UI, scripts and docs. Each ended with a report in `docs/verification/` and local commits. |
| Reviewer sessions (AI) | Played 25 judges and a 5-expert panel. They did not edit code. Their scores are judgement, not real people. |
| Kiro IDE (owner) | Holds the specs, steering and hooks. The owner reports that the `pre-save-engine` hook ran in the IDE. No worker saw it. |

## Timeline (from `git log`)

| When | Commit | What happened |
|---|---|---|
| 11-27 18:50 | `a600ca4` | Initial commit. |
| 11-27 18:55 to 19:02 | `d096af5` to `08086d0` (R1) | Scaffold. `docs/formulas.md`, `docs/data-spec.md`, steering files, four hooks, a git pre-commit script, EARS specs. 148 tests written first; 143 failed on purpose because the engines were not written. |
| 11-27 19:05 to 19:07 | `416c0e2` to `43d5d58` (R2) | Engines for dates, renewal, limitation and priority written until the 148 tests passed. CSV parser and `demo-data.csv`. Hook matchers fixed for Windows paths. |
| 11-27 19:17 to 19:28 | R3, R4 | App shell, table view, SVG graveyard, Debt Fog, Reaper, Lantern, Response Card, one Playwright flow, axe fixes. |
| 11-27 20:00 to 20:27 | R4b | Opening sequence, fog hero, lantern light, performance fixes. |
| 11-27 20:44 to 21:58 | F1, G1, G2 | Phone fit, Reveal mode (every effect shows its source number), a dev-only MCP server over the engines, fps and Lighthouse runs, first review boards and impact research. |
| 11-28 18:51 to 19:03 | F2 | Graveyard layout, fog wall curve, hedged verdict wording, tests. Review 2. |
| 11-28 19:04 to 19:48 | F3, S1, K1 | Quick-add ("Haunt yourself"), Judge tour, Save PNG. Specs completed (`S1`, 54 of 60 tasks ticked). The first Crew app. Review 3 and the legal and powers research. |
| 11-28 20:01 to 20:18 | K2, F4, review 4 | Crew app checked against the installed Kiro Crew manifest parser. Review-3 bugs fixed, rule text rewritten from the legal research, share preview. Review 4 found that `README.md` was 13 bytes. |
| 11-28 | R5 (this item) | README, MIT license, GitHub Pages workflow, the "why a crew app" section, this story. |

## How the process worked

1. **Requirements and tests first.** R1 wrote the requirements, formulas and failing tests. The design and task files for the engine specs came later, in S1 (28 November, commit `2789af8`). The UI spec was written after the first UI. R2 only made them pass. A worker could not edit a test to make it pass.
2. **A mapping table as the contract.** `.kiro/steering/product.md` lists every effect and its source value. A new effect needed a new row before it was merged.
3. **One worker, one report.** Each task ended with a file in `docs/verification/` that lists what was run and what was **not** checked. That kept claims honest.
4. **Review boards.** After each round, reviewers scored five criteria. Average overall score went 6.40, 6.80, 7.09, 7.50, 7.58 (see the README table). Each review listed the next fixes.
5. **Legal wording from research.** A research worker looked for the statutes on mirror sites (official pages returned 403 or timed out). No statute was read on an official page. Rule text was rewritten from it, and the on-screen UNVERIFIED mark stayed.

## Where Kiro features helped

- **Specs** gave workers a written target. The engine specs cover 36 tasks; the UI spec covers 24. The requirements were written before the engines. The design and task files were added after them.
- **Steering** stopped drift. The scope guard blocked new views and new engines late in the build.
- **Hooks** were written for tests on save, a decoration audit and a commit warning. Only `pre-save-engine` is reported to have run in Kiro IDE, by the owner. No worker saw it.
- **MCP** let an agent ask the engines for a verdict instead of doing date math. The server exists with a spawn test. It was not seen running in Kiro IDE.
- **Kiro Crew** ran the workers, the reviews and the Crew app.

## What did not work

- **Hooks showed as disabled once** in another project. One hook path matcher failed on Windows backslashes and was fixed (`c07786d`, `eac0569`). A hook that "blocks commits" is not a Kiro feature, so a git script does the real block and the hook only warns.
- **Reviewers found real bugs late.** A ghost drew over the wrong stone, the More menu stayed open, the PNG was plainer than the app, and Debt Fog scrolled sideways with seven debts. F4 fixed them. The ghost overlap is now labelled, not removed.
- **The legal rules were partly wrong at first.** The first rules said paying always restarts the clock. Secondary sources say a Texas debt buyer cannot revive a debt that way, and a California payment alone does not. No statute page was read and no lawyer has checked it. The rules stay UNVERIFIED on screen.
- **Lighthouse swung with machine load.** It scored 62 to 82 on a busy laptop and 93 to 96 on a quiet one. No code cause was found.
- **Tour proof numbers are typed constants** in `src/app/proof.ts`. They go stale if tests change.
- **The README was empty** until review 4 found it. Nobody owned it.
- **The Crew app was never installed in a live Kiro Crew.** It passed Kiro Crew's own manifest parser and agent validator only (`docs/verification/k2-report.md`).

## What a human still has to do

- Deploy to GitHub Pages and check the live link.
- Record the video (under 3 minutes) and show Kiro working on camera.
- Install and enable the Crew app, record the 30-second clip, and say what did not run.
- Have a lawyer check the three rules, or keep UNVERIFIED visible.
- Open the official Kiroween rules page. The rule summaries here came from secondary sources.

## What this log does not claim

- No claim that the app helps real people. No real user has tried it yet. Next step: ask 5 people to try the 30-second tour and note where they stop.
- No claim about the law. Rules are illustrative.
- The review scores come from simulated judges.
