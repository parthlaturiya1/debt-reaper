# Debt Reaper

[![Test and deploy to GitHub Pages](https://github.com/parthlaturiya1/debt-reaper/actions/workflows/pages.yml/badge.svg)](https://github.com/parthlaturiya1/debt-reaper/actions/runs/46177814676)

[Latest green Pages run](https://github.com/parthlaturiya1/debt-reaper/actions/runs/46177814676) (tests, build, deploy: success).

**People guess they spend $86 a month on subscriptions. Itemized, it is $219** ([C+R Research, 2022, 1,000 US consumers](https://www.crresearch.com/blog/subscription-service-statistics-and-costs/)). Debt Reaper draws that hidden money as a graveyard.

**Try it in 30 seconds:** [open the guided tour](https://parthlaturiya1.github.io/debt-reaper/?tour=1). No login, nothing leaves your browser.

**Watch the 2-minute demo:** [YouTube](https://youtu.be/5FKBLimUdTY)

## What it is

Debt Reaper draws your subscriptions and old debts as a graveyard, so you can see what is haunting you. Every picture is a real number from your data.

- A ghost grows pale the longer you do not use a service.
- Fog over a debt means the time limit to take you to court for it has probably passed. The word for this is "time-barred".
- The app runs in your browser, sends nothing anywhere, and is not legal advice.

![Debt fog: the same debt before and after the legal boundary](docs/screenshots/desktop-debt-fog-crossing.png)
![The graveyard of subscriptions](docs/screenshots/desktop-graveyard.png)
![A graveyard saved as a PNG](docs/screenshots/exported-graveyard-sample.png)

## Try it

- Live app: https://parthlaturiya1.github.io/debt-reaper/
- 30-second guided tour: https://parthlaturiya1.github.io/debt-reaper/?tour=1

## Run it locally

You need Node 22. On Windows PowerShell use `npm.cmd` (script execution is off there).

```
npm.cmd ci
npm.cmd run dev
npm.cmd test
npx.cmd playwright install chromium
npx.cmd playwright test
```

`npm.cmd run build` makes the static site in `dist/`.

## No decoration without data

Every effect must name the value it shows. An effect with no row in the table is a bug. The full table (and every motion row) is in [`.kiro/steering/product.md`](.kiro/steering/product.md). Formulas are in [`docs/formulas.md`](docs/formulas.md).

| Visual | Encodes | Source value |
|---|---|---|
| Tombstone cracks | closeness of the next renewal | days_until_renewal |
| Tombstone moss | yearly cost | annual_cost |
| Ghost opacity | how long unused | days_since_last_use |
| Ghost height | money paid this cycle | prorated_paid_this_cycle |
| Fog on a debt | court case likely barred | is_time_barred |
| Reaper position | the legal boundary | limitation expiry date |
| Lantern glow | what to deal with first | priority_score |
| Headline "$X a year in ghosts" | yearly cost of ghosts | sum of annual_cost, per currency |

## How Kiro built this

Kiro Crew ran the build: 18 small tasks, one worker each. Kiro IDE is where the specs, steering and hooks live and where the owner checked them. The story, with dates and commits, is in [`docs/kiro-story.md`](docs/kiro-story.md).

| Kiro feature | File | What it did |
|---|---|---|
| Specs (4, 60 tasks, 54 ticked) | `.kiro/specs/renewal-engine`, `limitation-engine`, `priority-engine`, `haunted-ui` | Requirements came first, then 148 failing tests, then the engine code. The design and task files were added later (task S1, 28 November). The UI spec came after the first UI. |
| Steering (7 files) | `.kiro/steering/` (`product`, `design`, `architecture`, `legal-safety`, `accessibility`, `mcp`, `scope-guard`) | Rules every task had to follow: the mapping table, no legal advice, no network, no new views. |
| Hooks (4 files) | `.kiro/hooks/` | Kiro IDE reported 2 hooks triggered when the agent edited an engine file, and the 148 engine tests pass when run in the IDE terminal (video clip, about 1:16). The others are written, not seen firing. |
| MCP server | `.kiro/settings/mcp.json`, `scripts/mcp/reaper-mcp.ts` | Tools `evaluate_debt`, `subscription_costs`, `rank_priorities`, `list_rules` call the same engines as the app. I recorded `evaluate_debt` answering inside Kiro IDE. |
| Kiro Crew workers | git history (`R1` to `R5` with `R4b`, `G1`, `G2`, `F1` to `F7`, `K1`, `K2`, `S1`) | One worker per task. Each wrote a report and made local commits. |
| Review boards | `docs/verification/review-*.md`, `boards-r4.md` | Simulated judges scored the app after each round. Their gaps became the next task list. |
| Crew app | [`crew-app/`](crew-app/README.md) | An agent, a skill, two bundled MCP servers and a weekly cron (off by default) that warns about limitation dates and renewals. Ran live in Kiro Crew on 30 November 2026 (demo data). |

`docs/verification/` is the log: one report per task, with the commands run and what was not checked.

## How the review boards moved the score

Scores are 1 to 10, from simulated judges (board A: 25 judges). They are the reviewer's judgement, not real people. Source: [`docs/verification/review-6.md`](docs/verification/review-6.md).

| Review | Impact | Design | Tech + Kiro | Innovation | Presentation | Overall |
|---|---|---|---|---|---|---|
| Boards R4 | 6.40 | 6.80 | 6.50 | 6.40 | 5.90 | 6.40 |
| Review 1 | 6.52 | 7.32 | 6.68 | 6.40 | 7.08 | 6.80 |
| Review 2 | 6.64 | 7.48 | 7.28 | 6.80 | 7.24 | 7.09 |
| Review 3 | 7.16 | 7.64 | 7.32 | 7.40 | 8.00 | 7.50 |
| Review 4 | 7.24 | 7.72 | 7.40 | 7.52 | 8.00 | 7.58 |
| Review 5 | 7.28 | 7.88 | 7.40 | 7.60 | 7.80 | 7.59 |
| Review 6 | 7.24 | 7.92 | 7.40 | 7.56 | 7.63 | 7.55 |

The write-ups were scored too, by a separate 10-role writers board: average 7.2 (W1), 7.9 (W2), then 8.1 (W3). See [`docs/verification/board-w1.md`](docs/verification/board-w1.md) , [`board-w2.md`](docs/verification/board-w2.md) and [`board-w3.md`](docs/verification/board-w3.md).

## Proof numbers

| Check | Result | Where |
|---|---|---|
| Unit tests (vitest) | 273 passed (20 files) | `docs/verification/f7-report.md` |
| Browser tests (Playwright) | 34 passed, axe 0 violations, 0 foreign requests | same |
| Frames per second, whole tour | 59.9 desktop, 60 phone | `docs/verification/f6-fps.json` |
| Lighthouse (mobile) | accessibility 100, best practices 100; SEO 91; performance 99 on the latest run (88 to 98 in the three before; depends on machine load; one run in a different headless mode scored 67 and was not kept) | `f7-report.md`, `f7-lighthouse.json` |
| Requests to other sites | 0 (browser test) | `e2e/` |

These numbers come from `docs/verification/proof.json`, which `scripts/gen-proof.mjs` writes from the test, fps and Lighthouse result files.

Frame rate and Lighthouse were measured in headless Chromium with software rendering. They are a floor, not a real GPU result. Lighthouse performance changes with machine load: the reports show 62 to 99 across all runs (88 to 99 in the latest four). No code cause was found.

## Limits

- Time-limit rules for India, California and Texas are marked **UNVERIFIED** on screen. Most were read on secondary sources, not official pages. No lawyer has checked them.
- This is not legal advice. It never tells you to pay or to ignore a debt. A signed letter or a payment can restart a debt's clock in some places.
- Fps and Lighthouse use software rendering. No real phone, real GPU or screen reader was tested.
- No real user has tried it. All scores come from simulated reviewers.
- The page allows inline scripts and styles (GitHub Pages cannot set security headers). It still blocks every other website.
- The Crew app has run live in Kiro Crew once, on demo data (30 November 2026).
- The $86 and $219 figures are one US survey. They are not a world figure.

## Credits

Music: "Ethereal Haunted Soundscape", made by Parth with Google Flow Music (AI). Fonts Cormorant Garamond and Inter (SIL OFL). Motion graphics: HyperFrames (Apache-2.0). Sound effects: made locally.

## License

[MIT](LICENSE). Copyright 2026 Parth Radheshyam Laturiya.
