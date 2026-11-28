# Devpost entry: Debt Reaper (DRAFT for owner to check)

Category: Costume Contest. Also entering: Best Student Project, Best Demo, Best Kiro Crew App, Bonus Blog, Social Blitz.
Numbers below come from `README.md` and `docs/verification/`. Re-check them if code changes before you submit (the tour end card in `src/app/proof.ts` has typed numbers too).
Deadline: Dec 4 2026 14:00 PT (secondary source; check the Devpost clock).

## Project name

Debt Reaper

## Tagline

Your subscriptions and old debts, drawn as a graveyard. Every picture is a real number from your data.

## Inspiration

In a 2022 survey of 1,000 US consumers, people guessed they spend $86 a month on subscriptions. Itemised, the average was $219 ([C+R Research](https://www.crresearch.com/blog/subscription-service-statistics-and-costs/)). In the same survey, 42% said they had stopped using a subscription but forgot they were still paying for it.

Old debts have a second problem. In the US, Regulation F says a collector must not sue, or threaten to sue, on a time-barred debt ([CFPB, 12 CFR 1006.26](https://www.consumerfinance.gov/rules-policy/regulations/1006/26/)). Many people do not know when that line is. In some places a payment or a signed letter can restart the clock.

Both problems are about dates and money that people lose track of. A Halloween graveyard is a good way to show things that are dead but still cost you.

The $86 and $219 numbers are one US survey. They are not a world figure.

## What it does

Debt Reaper runs in your browser and sends nothing anywhere.

- **Graveyard.** Each subscription is a tombstone. Cracks show how close the next renewal is. Moss shows yearly cost. A ghost grows pale the longer you have not used it. The headline shows the yearly cost of ghosts, per currency.
- **Debt Fog.** A debt gets fog when a court case to collect it is likely time-barred. A Reaper stands on the legal boundary date. "Cross the boundary" moves the date so you see the before and after.
- **Lantern.** A glow marks what to deal with first.
- **Response Card.** For a debt, a card with plain wording and a clear UNVERIFIED box. It never tells you to pay or to ignore a debt.
- **Reveal mode.** Every effect shows the exact number behind it.
- **Haunt yourself.** Add one of your own items and watch the headline change.
- **Save PNG.** Export your graveyard as an image.
- **Judge tour.** A guided 30-second tour (`?tour=1`).

The rule is "no decoration without data". The table of every effect and its source value is in `.kiro/steering/product.md`. An effect with no row in the table is a bug.

## How we built it

Kiro Crew ran the build. Kiro IDE holds the specs, steering and hooks. The owner, Parth Radheshyam Laturiya, a first-year student, chose the problem and the rules, and decided which fixes to make. Workers did the tasks.

**Kiro IDE**
- **Specs.** 4 specs, 60 tasks, 54 ticked: `renewal-engine`, `limitation-engine`, `priority-engine`, `haunted-ui`. Requirements and design came before code.
- **Steering.** 7 files: product (the mapping table), design, architecture, legal-safety, accessibility, mcp, scope-guard.
- **Hooks.** 4 files. `pre-save-engine` runs the engine tests on save. It is the one hook we saw fire in Kiro IDE.
- **MCP.** A server with `evaluate_debt`, `subscription_costs`, `rank_priorities` and `list_rules`. It calls the same engines as the app.

**Kiro Crew**
- **Workers.** One worker per task (R1 to R5, G1, G2, F1 to F4, K1, K2, S1). Each ended with a report in `docs/verification/` that lists what was run and what was not checked.
- **25-judge review boards.** After each round, simulated judges scored five criteria. Their gaps became the next task list. Overall average: 6.40, 6.80, 7.09, 7.50, 7.58. These are simulated reviewers, not real people.
- **Crew app.** An agent, a skill, two bundled MCP servers and a weekly cron (off by default). See `crew-app/`.

**Tests first.** R1 wrote 148 tests before any engine code. 143 failed on purpose. R2 wrote the engines until all passed. Property tests use fast-check (annualisation is linear, ghost opacity only grows, priority order is stable, a CSV round trip keeps data).

## Challenges

- **Wrong legal text at first.** The first rules said a payment always restarts the clock. In Texas a debt buyer cannot revive a debt that way, and in California a payment alone does not. The text was fixed from research. The rules stay UNVERIFIED on screen.
- **Late bugs.** Reviewers found a ghost drawn over the wrong stone, a menu that stayed open, a plain PNG export, and sideways scroll with seven debts. Fixed in F4. The ghost overlap is now labelled, not removed.
- **Hooks.** One hook matcher failed on Windows backslashes. We fixed it. A hook cannot block a commit, so a git script blocks and the hook only warns.
- **Lighthouse swings.** 62 to 82 on a busy laptop, 93 to 96 on a quiet one. No code cause was found.
- **An empty README.** Review 4 found `README.md` was 13 bytes. Nobody owned it.

## Accomplishments

- 264 unit tests and 21 browser tests pass. axe reports 0 violations.
- 59.8 fps on desktop and 59.9 fps on a phone-size screen over the whole tour, measured in headless Chromium with software rendering.
- Lighthouse mobile: performance 93 to 96, accessibility 100, best practices 96 (run before the F-round changes).
- 0 requests to other sites in the browser test.
- Review board overall average rose from 6.40 to 7.58 over five reviews (simulated judges).
- A Crew app that passed Kiro Crew's own manifest parser and agent validator, with 19 tests.

## What we learned

- Write the table that ties each picture to a number first. It stopped decoration from creeping in.
- A report that must list "what was not checked" keeps claims honest.
- Reviewers find bugs that tests do not. Run them after every round, not at the end.
- Law text from mirror sites is not good enough. Keep UNVERIFIED visible until a lawyer reads it.

## What's next

- A lawyer check of the India, California and Texas rules.
- Install the Crew app in a live Kiro Crew and record it.
- Test with real people. None has tried it yet.
- More jurisdictions, and a CSV import from a bank export.

## Built With

Kiro, Kiro Crew, Kiro IDE, React, TypeScript, Vite, Vitest, fast-check, Playwright, axe-core, Model Context Protocol, GitHub Pages

## Try it links

- Live app: https://parthlaturiya1.github.io/debt-reaper/
- 30-second guided tour: https://parthlaturiya1.github.io/debt-reaper/?tour=1
- Repo (public, MIT licence): https://github.com/parthlaturiya1/debt-reaper
- Crew app folder: https://github.com/parthlaturiya1/debt-reaper/tree/main/crew-app
- Demo video: TODO (YouTube link after upload)
- No login is needed.

## Kiro use (one answer per question)

**Which Kiro did you use?**
Kiro IDE for specs, steering and hooks. Kiro Crew for the workers, the review boards and the Crew app. We did not use Kiro CLI or Kiro Web. (Owner: change this if you did.)

**Did you use custom agents?**
Yes, in Kiro Crew. Each task was a worker with a task card. The Crew app has its own agent, `debt-reaper-crew`, with no network tool. It has only been checked by Kiro Crew's agent validator, not run in a live Kiro Crew.

**Hooks?**
4 hooks in `.kiro/hooks/`. `pre-save-engine` runs the engine tests on save, and we saw it fire in Kiro IDE. `pre-save-ui`, `decoration-audit` and `pre-commit-warn` are written and committed. We did not see them fire. A git script does the real commit block.

**Spec-driven or vibe coding?**
Spec-driven for the engines: requirements, design and tasks first, then 148 failing tests, then code. The UI spec came after the first UI was built, so the UI is less strict than the engines.

**Steering?**
7 files. `product.md` holds the mapping table every effect must follow. `scope-guard.md` stopped new views and new engines late in the build. `legal-safety.md` bans "pay" and "ignore" wording.

**MCP?**
A server over the engines, set up in `.kiro/settings/mcp.json`. It has a spawn test. We have not seen it run inside Kiro IDE. The Crew app bundles two MCP servers (`reaper-mcp`, `reaper-watch`).

**Property-based tests?**
Yes, fast-check. Examples: annualisation is linear and monotonic, ghost opacity never falls as unused time grows, later activity never makes a debt more time-barred, priority order is stable when items are added, CSV round trip.

**Powers?**
We do not claim any Kiro powers. (Owner: change this if you used one.)

**Would you have built it without Kiro?**
Not in this way. Specs and steering gave workers a written target, so many small tasks fitted together. Without them we would have shipped more decoration and fewer tests. Kiro did not do everything: the owner chose the problem, the rules and the fixes, and the legal rules still need a lawyer.

## Limits

- Limitation rules for India, California and Texas are UNVERIFIED on screen. Most came from secondary sources. No lawyer has checked them.
- Not legal advice. It never tells you to pay or to ignore a debt.
- Fps and Lighthouse use software rendering. No real phone, real GPU or screen reader was tested.
- No real user has tried it. All scores come from simulated reviewers.
- The Content Security Policy allows `unsafe-inline` because GitHub Pages cannot set headers. It still blocks other origins.
- The Crew app and MCP server have not been run inside a live Kiro Crew or Kiro IDE.
- Only the `pre-save-engine` hook was seen firing.
- The US click-to-cancel rule is not cited as current law. A court vacated it in July 2025.
- Tour proof numbers are typed constants and can go stale.
