# Debt Reaper

People guess they spend $86 a month on subscriptions. Itemized, it is $219. Debt Reaper draws that hidden money, and your old debts, as a haunted graveyard. Every ghost, crack and fog bank is a real number from your data.

Category: Costume Contest (a polished haunted UI that is honest about its data). Also entering: Best Student Project, Best Demo, Best Kiro Crew App, Bonus Blog, Social Blitz.

## Tagline

Your subscriptions and old debts, drawn as a graveyard. Every picture is a real number from your data.

**Theme fit.** Costume Contest asks for a polished haunted UI. Here the haunting is the data. A ghost is a service you stopped using. Fog is a debt past its legal time limit.

## Inspiration

In a 2022 survey of 1,000 US consumers, people guessed they spend $86 a month on subscriptions. Itemized, the average was $219 ([C+R Research](https://www.crresearch.com/blog/subscription-service-statistics-and-costs/)). In the same survey, 42% said they had stopped using a subscription but forgot they were still paying for it.

This is not only a US problem. The UK government says there are 155 million active UK subscriptions, and nearly 10 million are believed unwanted ([gov.uk, April 2026](https://www.gov.uk/government/news/consumers-to-save-around-400-million-every-year-from-government-crackdown-on-costly-subscription-traps)).

Old debts have a second problem. In the US, Regulation F says a collector must not sue, or threaten to sue, on a time-barred debt ([CFPB, 12 CFR 1006.26](https://www.consumerfinance.gov/rules-policy/regulations/1006/26/)). A time-barred debt is one where the legal time limit has passed. Many people do not know when that line is. In some places a payment or a signed letter can restart the clock.

Both problems are about dates and money that people lose track of. A Halloween graveyard is a good way to show things that are dead but still cost you.

The $86 and $219 numbers are one US survey. They are not a world figure. (Source rows: `docs/research/impact.md`, facts 1, 2, 4, 5.)

## What it does

Debt Reaper runs in your browser and sends nothing anywhere.

- **Graveyard.** Each subscription is a tombstone. Cracks show how close the next renewal is. Moss shows yearly cost. A ghost grows pale the longer you have not used it. The headline shows the yearly cost of ghosts, per currency.
- **Debt Fog.** A debt gets fog when the time limit to sue for it has probably passed. A Reaper stands on the legal boundary date. "Cross the boundary" moves the date so you see the before and after.
- **Lantern.** A glow marks what to deal with first.
- **Response Card.** For a debt, a card with plain wording and a clear UNVERIFIED box. It never tells you to pay or to ignore a debt.
- **Reveal mode.** Every effect shows the exact number behind it.
- **Haunt yourself.** Add one of your own items and watch the headline change.
- **Save PNG.** Export your graveyard as an image.
- **Judge tour.** A guided 30-second tour (`?tour=1`).

The rule is "no decoration without data". The table of every effect and its source value is in `.kiro/steering/product.md`. An effect with no row in the table is a bug.

## How we built it

**New project.** The first commit is 27 November 2026, after the 30 October start. There is no older code. Libraries: React, Vite, Vitest, fast-check, Playwright, axe-core.

Kiro Crew ran the build. Kiro IDE holds the specs, steering and hooks. I am Parth Radheshyam Laturiya, a student. I chose the problem and the rules, and I decided which fixes to make. Kiro Crew workers did the tasks.

**Kiro IDE**
- **Specs.** 4 specs, 60 tasks, 54 ticked: `renewal-engine`, `limitation-engine`, `priority-engine`, `haunted-ui`. Requirements came before code. Design and task files were added after the engines.
- **Steering.** 7 files: product (the mapping table), design, architecture, legal-safety, accessibility, mcp, scope-guard.
- **Hooks.** 4 files. Kiro IDE reported 2 hooks triggered when the agent edited an engine file, and the engine tests passed (see the video, 47 to 54 s). The others are written, not seen firing.
- **MCP.** A server with `evaluate_debt`, `subscription_costs`, `rank_priorities` and `list_rules`. It calls the same engines as the app.

**Kiro Crew**
- **Workers.** One worker per task, 16 build tasks in all (R = build rounds, G = extras, F = fix rounds, K = Crew app, S = specs). Each ended with a report in `docs/verification/` that lists what was run and what was not checked.
- **25-judge review boards.** After each round, simulated judges scored five criteria. Their gaps became the next task list. Overall average: 6.40, 6.80, 7.09, 7.50, 7.58. These are simulated reviewers, not real people.
- **Crew app.** An agent, a skill, two bundled MCP servers and a weekly cron (off by default). See `crew-app/`.

**Tests first.** R1 wrote 148 tests before any engine code. 143 failed on purpose. R2 wrote the engines until all passed. Property tests (`src/engine/properties.test.ts`, fast-check) check rules like these: yearly cost grows in a straight line with the price, a ghost never gets less pale as unused time grows, later activity never makes a debt more time-barred, priority order is stable when items are added, and a JSON round trip keeps engine results. A CSV round trip is tested too.

## Challenges

- **Wrong legal text at first.** The first rules said a payment always restarts the clock. Secondary sources say a Texas debt buyer cannot revive a debt that way, and a California payment alone does not. The text was fixed from that research. No statute page was read and no lawyer has checked it. The rules stay UNVERIFIED on screen.
- **Late bugs.** Reviewers found a ghost drawn over the wrong stone, a menu that stayed open, a plain PNG export, and sideways scroll with seven debts. Fixed in the fourth fix round. The ghost overlap is now labeled, not removed.
- **Hooks.** One hook matcher failed on Windows backslashes. We fixed it. In my tests a hook only warned; it did not block a commit. A git script does the real block.
- **Lighthouse swings.** Performance was 62 to 82 on a busy laptop and 93 to 96 on a quiet one. No code cause was found.
- **An empty README.** Review 4 found `README.md` was 13 bytes. Nobody owned it.

## Accomplishments

- 267 unit tests and 28 browser tests pass. axe reports 0 violations (`docs/verification/f5-report.md`).
- 59.6 fps on desktop and 59.8 fps on a phone-size screen over the whole tour, measured in headless Chromium with software rendering (`f5-fps.json`).
- Lighthouse mobile: accessibility 100 and best practices 100 in the latest run. Performance was 77 on a busy laptop and 93 to 96 on a quiet one.
- 0 requests to other sites in the browser test.
- Review board overall average rose from 6.40 to 7.58 over five reviews (simulated judges).
- A Crew app that passed Kiro Crew's own manifest parser and agent validator, with 19 tests.

## What we learned

- Write the table that ties each picture to a number first. It stopped decoration from creeping in.
- A report that must list "what was not checked" keeps claims honest.
- Reviewers find bugs that tests do not. Run them after every round, not at the end.
- Law text from mirror sites is not good enough. Keep UNVERIFIED visible until a lawyer reads it.

## What's next

- Ask 5 people to try the 30-second tour and note where they stop.
- Ask a lawyer to check the India, California and Texas rules.
- Install the Crew app in a live Kiro Crew and record it.
- More jurisdictions, and a CSV import from a bank export.

## Built With

Kiro, Kiro Crew, Kiro IDE, React, TypeScript, Vite, Vitest, fast-check, Playwright, axe-core, Model Context Protocol, GitHub Pages

## Try it links

- Live app: https://parthlaturiya1.github.io/debt-reaper/
- 30-second guided tour: https://parthlaturiya1.github.io/debt-reaper/?tour=1
- Repo (public, MIT license): https://github.com/parthlaturiya1/debt-reaper
- Crew app folder: https://github.com/parthlaturiya1/debt-reaper/tree/main/crew-app
- Demo video: TODO (YouTube link after upload)
- No login is needed.

## Kiro use (one answer per question)

**Which Kiro did you use?**
Kiro IDE for specs, steering and hooks. Kiro Crew for the workers, the review boards and the Crew app. I did not use Kiro CLI or Kiro Web.

**Did you use custom agents?**
Yes, in Kiro Crew. Each task was a worker with a task card. The Crew app has its own agent, `debt-reaper-crew`, with no network tool. The weekly cron runs on the default Kiro Crew agent, not on that one. The agent has only been checked by Kiro Crew's agent validator, not run in a live Kiro Crew.

**Hooks?**
4 hooks in `.kiro/hooks/`: `pre-save-engine`, `pre-save-ui`, `decoration-audit`, `pre-commit-warn`. Kiro IDE reported 2 hooks triggered when the agent edited an engine file, and the engine tests passed (video, 47 to 54 s). The others are written and committed, not seen firing. In my tests a hook only warned; it did not block a commit, so a git script does the real commit block.

**Spec-driven or vibe coding?**
Spec-driven for the engines: requirements first, then 148 failing tests, then code. Design and task files were written afterwards. The UI spec came after the first UI, so the UI is less strict than the engines.

**Steering?**
7 files. `product.md` holds the mapping table every effect must follow. `scope-guard.md` stopped new views and new engines late in the build. `legal-safety.md` bans "pay" and "ignore" wording.

**MCP?**
A server over the engines, set up in `.kiro/settings/mcp.json`. It has a spawn test. I have not seen it run inside Kiro IDE. <!-- MCP-CLIP: if confirmed, replace with "I recorded it answering inside Kiro IDE" --> The Crew app bundles two MCP servers (`reaper-mcp`, `reaper-watch`).

**Property-based tests?**
Yes, fast-check, in `src/engine/properties.test.ts`. Examples: yearly cost grows in a straight line with the price, a ghost never gets less pale as unused time grows, later activity never makes a debt more time-barred, priority order is stable when items are added, JSON round trip.

**Powers?**
I do not claim any Kiro powers.

**Would you have built it without Kiro?**
Not in this way. Specs and steering gave workers a written target, so many small tasks fitted together. Without them I would have shipped more decoration and fewer tests. Kiro did not do everything: I chose the problem, the rules and the fixes, and the legal rules still need a lawyer.

## Limits

- Time-limit rules for India, California and Texas are UNVERIFIED on screen. Most came from secondary sources. No lawyer has checked them.
- Not legal advice. It never tells you to pay or to ignore a debt.
- Fps and Lighthouse use software rendering. No real phone, real GPU or screen reader was tested.
- No real user has tried it. All scores come from simulated reviewers.
- The page allows inline scripts and styles because GitHub Pages cannot set security headers. It still blocks other websites.
- The Crew app has not been run inside a live Kiro Crew. The MCP server has not been seen running inside Kiro IDE. <!-- MCP-CLIP: if confirmed, replace with "I recorded it answering inside Kiro IDE"; keep only "The Crew app has not been run inside a live Kiro Crew." -->
