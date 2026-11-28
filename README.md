# Debt Reaper

**Try it in 30 seconds:** [open the guided tour](https://parthlaturiya1.github.io/debt-reaper/?tour=1).

**People guess they spend $86 a month on subscriptions. Itemized, it is $219** ([C+R Research, 2022, 1,000 US consumers](https://www.crresearch.com/blog/subscription-service-statistics-and-costs/)).

Debt Reaper draws your subscriptions and old debts as a graveyard, so you can see what is haunting you. Every picture is a real number from your data. A ghost grows pale the longer you do not use a service. Fog over a debt means the time limit to take you to court for it has probably passed. The word for this is "time-barred". The app runs in your browser, sends nothing anywhere, and is not legal advice.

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

Every effect must name the value it shows. An effect with no row in the table is a bug. The full table (and every motion row) is in [`.kiro/steering/product.md`](.kiro/steering/product.md); formulas are in [`docs/formulas.md`](docs/formulas.md).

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

Kiro Crew ran the build. Kiro IDE is where the specs, steering and hooks live and where the owner checked them.

| Kiro feature | File | What it did |
|---|---|---|
| Specs (4, 60 tasks, 54 ticked) | `.kiro/specs/renewal-engine`, `limitation-engine`, `priority-engine`, `haunted-ui` | Requirements came first, then 148 failing tests, then the engine code. The design and task files were added later (task S1, 28 November). The UI spec came after the first UI. |
| Steering (7 files) | `.kiro/steering/` (`product`, `design`, `architecture`, `legal-safety`, `accessibility`, `mcp`, `scope-guard`) | Rules every task had to follow: the mapping table, no legal advice, no network, no new views. |
| Hooks (4 files) | `.kiro/hooks/` | `pre-save-engine` runs the engine tests on save. The owner reports this one ran in Kiro IDE (no worker saw it; the video clip shows it). `pre-save-ui`, `decoration-audit` and `pre-commit-warn` are written and committed, but not seen firing. |
| MCP server | `.kiro/settings/mcp.json`, `scripts/mcp/reaper-mcp.ts` | Tools `evaluate_debt`, `subscription_costs`, `rank_priorities`, `list_rules` call the same engines as the app. Not seen running inside Kiro IDE. |
| Kiro Crew workers | git history (`R1` to `R4b`, `G1`, `G2`, `F1` to `F4`, `K1`, `K2`, `S1`) | One worker per task. Each wrote a report and made local commits. |
| Review boards | `docs/verification/review-*.md`, `boards-r4.md` | Simulated judges scored the app after each round. Their gaps became the next task list. |
| Crew app | [`crew-app/`](crew-app/README.md) | An agent, a skill, two bundled MCP servers and a weekly cron (off by default) that warns about limitation dates and renewals. Not yet run inside a live Kiro Crew. |

`docs/verification/` is the log: one report per task, with the commands run and what was not checked. The full story is in [`docs/kiro-story.md`](docs/kiro-story.md).

## How the review boards moved the score

Scores are 1 to 10, from simulated judges (board A: 25 judges). They are the reviewer's judgement, not real people. Source: [`docs/verification/review-4.md`](docs/verification/review-4.md).

| Review | Impact | Design | Tech + Kiro | Innovation | Presentation | Overall |
|---|---|---|---|---|---|---|
| Boards R4 | 6.40 | 6.80 | 6.50 | 6.40 | 5.90 | 6.40 |
| Review 1 | 6.52 | 7.32 | 6.68 | 6.40 | 7.08 | 6.80 |
| Review 2 | 6.64 | 7.48 | 7.28 | 6.80 | 7.24 | 7.09 |
| Review 3 | 7.16 | 7.64 | 7.32 | 7.40 | 8.00 | 7.50 |
| Review 4 | 7.24 | 7.72 | 7.40 | 7.52 | 8.00 | 7.58 |

## Proof numbers

| Check | Result | Where |
|---|---|---|
| Unit tests (vitest) | 264 passed | `docs/verification/f4-report.md` |
| Browser tests (Playwright) | 21 passed, axe 0 violations | same |
| Frames per second, whole tour | 59.8 desktop, 59.9 phone | `docs/verification/f4-fps.json` |
| Lighthouse (mobile) | performance 93 to 96, accessibility 100, best practices 96 | `docs/verification/r4b-report.md`, `g1-report.md` |
| Requests to other sites | 0 (browser test) | `e2e/` |

Frame rate and Lighthouse were measured in headless Chromium with software rendering, on a laptop that was also busy. They are a floor, not a real GPU result. Lighthouse was last run before the F-round changes (`R4b`, `G1`), and a busy machine scored 62 to 82.

## Limits

- Limitation rules for India, California and Texas are marked **UNVERIFIED** on screen. Most were read on secondary sources, not official pages. No lawyer has checked them.
- This is not legal advice. It never tells you to pay or to ignore a debt. A signed letter or a payment can restart a debt's clock in some places.
- Fps and Lighthouse use software rendering. No real phone, real GPU or screen reader was tested.
- No real user has tried it. All scores come from simulated reviewers.
- The page allows inline scripts and styles (GitHub Pages cannot set security headers). It still blocks every other website.
- The Crew app and the MCP server have not been run inside a live Kiro Crew or Kiro IDE.
- The $86 and $219 figures are one US survey. They are not a world figure.

## License

[MIT](LICENSE). Copyright 2026 Parth Radheshyam Laturiya.
