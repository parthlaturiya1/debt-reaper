---
title: "I drew my subscriptions and old debts as a graveyard (built with Kiro, for Kiroween 2026)"
published: false
tags: kiroween, kiro, react, webdev
cover_image: https://raw.githubusercontent.com/parthlaturiya1/debt-reaper/main/docs/screenshots/desktop-graveyard.png
---

*Written for Kiroween 2026. Entry for the Costume Contest and the Bonus Blog Prize.*

People guess they spend $86 a month on subscriptions. In a 2022 survey of 1,000 US consumers, the itemized total averaged $219, which is $133 more ([C+R Research](https://www.crresearch.com/blog/subscription-service-statistics-and-costs/)). In the same survey, 42% said they had stopped using a subscription but forgot they were still paying for it. That is one US survey, not a world number. The UK government says nearly 10 million of its 155 million subscriptions are believed unwanted ([gov.uk, April 2026](https://www.gov.uk/government/news/consumers-to-save-around-400-million-every-year-from-government-crackdown-on-costly-subscription-traps)). I wanted to see that kind of money, so I drew it as ghosts.

Old debts are harder. In the US, Regulation F says a debt collector must not sue, or threaten to sue, to collect a time-barred debt ([CFPB, 12 CFR 1006.26](https://www.consumerfinance.gov/rules-policy/regulations/1006/26/)). A time-barred debt is one where the legal time limit has passed. It is not a debt that is gone. In some places a payment or a signed letter can restart that clock.

[OWNER-WORDS: 2 true sentences in your own English about why this matters to you, for example what you saw in your own or a family member's bills. Do not copy a made-up story.] I am a student. I wanted to show these hidden things on a screen. So I built **Debt Reaper**.

![The graveyard of subscriptions](https://raw.githubusercontent.com/parthlaturiya1/debt-reaper/main/docs/screenshots/desktop-graveyard.png)

## The idea

Debt Reaper draws your subscriptions and debts as a graveyard. It runs in your browser and sends nothing anywhere.

The one rule: **no decoration without data**. Every picture is a real number.

- Cracks on a tombstone show how close the next renewal is.
- A ghost gets paler the longer you have not used the service.
- Fog covers a debt when the time limit to take you to court for it has probably passed.
- A Reaper stands on the legal boundary date. You can cross it and see the before and after.
- A lantern glows on what to deal with first.

Reveal mode shows the number behind each effect. The app never tells you to pay or to ignore a debt. The rules for India, California and Texas are marked UNVERIFIED on screen, because no lawyer has checked them.

![Debt fog: the same debt before and after the legal boundary](https://raw.githubusercontent.com/parthlaturiya1/debt-reaper/main/docs/screenshots/desktop-debt-fog-crossing.png)

## How Kiro and Kiro Crew built it

I chose the problem, the rules and which fixes to make. Kiro Crew workers did 18 build tasks, one worker per task. Kiro IDE holds the specs, steering and hooks.

**Requirements and tests first.** There are 4 specs with 60 tasks (54 ticked). The first worker wrote 148 tests before any engine code. 143 failed on purpose. The next worker wrote the engines until they passed. It could not edit a test to make it pass. The design and task files were added after the engines.

**Steering.** Seven steering files hold the rules. The most useful is a table that maps each visual effect to a source value. A new effect needed a new row first. Late in the build a scope-guard file stopped new views.

**Hooks.** Kiro IDE reported 2 hooks triggered when the agent edited an engine file, and the 148 engine tests pass when run in the IDE terminal. The others are written, not seen firing. In my tests a hook only warned; it did not block a commit, so a git script does that.

**MCP.** A small server lets an agent ask the same engines for a verdict. It has a spawn test, and I recorded it answering inside Kiro IDE.

**Review boards.** After each round, simulated judges (25 of them, played by AI sessions) scored the app on five criteria. The overall average went 6.40, 6.80, 7.09, 7.50, 7.58, 7.59, 7.55. These are not real people. But the gaps they found became my task list.

Each worker also wrote a report on what it ran and what it did not check.

I also made a small **Kiro Crew app**. Once a week it reads your own CSV and sends one message, only if a debt time-limit date is within 30 days or a renewal is within 3 days. It uses the same tested engines as the web app. The app's agent has no network tool. The weekly cron runs on the default agent.

## Proof

- 273 unit tests and 34 browser tests pass. axe finds 0 problems.
- The whole tour ran at 59.9 fps on desktop and 60 on a phone-size screen. I measured in headless Chromium with software rendering, so treat it as a floor.
- Lighthouse: accessibility 100, best practices 100 and SEO 91. Performance was 99 on the latest run (88 to 98 in the three before; depends on machine load).

## What did not work

- **The first legal text was wrong.** It said a payment always restarts the clock. Secondary sources say that in Texas a debt buyer cannot restart a debt this way, and that in California a payment alone does not. I have not checked the statutes myself, and no lawyer has. The rules stay UNVERIFIED on screen.
- **Reviewers found real bugs late:** a ghost over the wrong stone and a menu that stayed open.
- **Lighthouse swung** with machine load, from 62 to 99.
- **The README was empty** until a review found it.

## Limits

No real user has tried Debt Reaper yet. Next, I will ask 5 people to try the 30-second tour and note where they stop. All scores come from simulated reviewers. The Crew app passed Kiro Crew's own manifest parser, but I have not run it in a live Kiro Crew. This is not legal advice.

## Links

- Demo video: [VIDEO-LINK]
- Live app: https://parthlaturiya1.github.io/debt-reaper/
- 30-second tour: https://parthlaturiya1.github.io/debt-reaper/?tour=1
- Code (MIT): https://github.com/parthlaturiya1/debt-reaper
- Music: "Ethereal Haunted Soundscape", made by Parth with Google Flow Music (AI).
