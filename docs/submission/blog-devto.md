---
title: "Debt Reaper: a graveyard for your subscriptions and old debts (built with Kiro and Kiro Crew, Kiroween 2026)"
published: false
tags: kiroween, kiro, react, webdev
cover_image: https://raw.githubusercontent.com/parthlaturiya1/debt-reaper/main/docs/screenshots/desktop-graveyard.png
---

*This post was written for Kiroween 2026.*

People guess they spend $86 a month on subscriptions. In a 2022 survey of 1,000 US consumers, the itemised total averaged $219, which is $133 more ([C+R Research](https://www.crresearch.com/blog/subscription-service-statistics-and-costs/)). In the same survey, 42% said they had stopped using a subscription but forgot they were still paying for it. That is one US survey, not a world number. But I think many of us know the feeling.

Old debts are harder. In the US, Regulation F says a debt collector must not sue, or threaten to sue, to collect a time-barred debt ([CFPB, 12 CFR 1006.26](https://www.consumerfinance.gov/rules-policy/regulations/1006/26/)). A time-barred debt is one where the legal time limit has passed. It is not a debt that is gone. And in some places a payment or a signed letter can restart that clock. Most people do not know where the line is.

I am a first-year student, and I wanted to show these hidden things on a screen. So I built **Debt Reaper**.

![The graveyard of subscriptions](https://raw.githubusercontent.com/parthlaturiya1/debt-reaper/main/docs/screenshots/desktop-graveyard.png)

## The idea

Debt Reaper draws your subscriptions and debts as a graveyard. It runs in your browser and sends nothing anywhere.

The one rule: **no decoration without data**. Every picture is a real number.

- Cracks on a tombstone show how close the next renewal is.
- A ghost gets paler the longer you have not used the service.
- Fog covers a debt when a court case to collect it is likely time-barred.
- A Reaper stands on the legal boundary date. You can cross it and see the before and after.
- A lantern glows on what to deal with first.

Reveal mode shows the exact number behind each effect. The app never tells you to pay or to ignore a debt. The legal rules for India, California and Texas are marked UNVERIFIED on screen, because no lawyer has checked them.

![Debt fog: the same debt before and after the legal boundary](https://raw.githubusercontent.com/parthlaturiya1/debt-reaper/main/docs/screenshots/desktop-debt-fog-crossing.png)

## How Kiro and Kiro Crew built it

I decided the problem, the rules and which fixes to make. Kiro Crew workers did the tasks, one worker per task. Kiro IDE holds the specs, steering and hooks.

**Specs first.** There are 4 specs with 60 tasks (54 ticked). The first worker wrote 148 tests before any engine code. 143 failed on purpose. The next worker wrote the engines until they passed. It could not edit a test to make it pass.

**Steering.** Seven steering files hold the rules. The most useful is a table that maps each visual effect to a source value. A new effect needed a new row first. Late in the build a scope-guard file stopped new views.

**Review boards.** After each round, simulated judges (25 of them, played by AI sessions) scored the app on five criteria. The overall average went 6.40, 6.80, 7.09, 7.50, 7.58. These are not real people. But the gaps they found became my task list.

**Each worker wrote a report** with what it ran and what it did not check. That kept the claims honest.

The result: 264 unit tests and 21 browser tests pass, axe finds 0 problems, and the whole tour ran at 59.8 fps on desktop and 59.9 on a phone-size screen. I measured fps in headless Chromium with software rendering, so treat it as a floor.

I also made a small **Kiro Crew app**. It reads your own CSV once a week and sends one message, only when a debt limitation date is within 30 days or a renewal is within 3 days. The agent never does date math itself. It calls the same tested engines as the web app.

## What did not work

- **The first legal text was wrong.** It said a payment always restarts the clock. In Texas a debt buyer cannot revive a debt that way, and in California a payment alone does not. A research worker found this. The rules are still UNVERIFIED.
- **Reviewers found real bugs late:** a ghost over the wrong stone, a menu that stayed open, a plain PNG export.
- **Hooks.** Only one of my four hooks was seen firing in Kiro IDE. A hook cannot block a commit, so a git script does that.
- **Lighthouse swung** from 62 to 82 on a busy laptop and 93 to 96 on a quiet one.
- **The README was empty** until a review found it.

## Limits

No real user has tried Debt Reaper. All scores come from simulated reviewers. Fps and Lighthouse use software rendering. The Crew app passed Kiro Crew's own manifest parser, but I have not run it in a live Kiro Crew. This is not legal advice.

## Links

- Live app: https://parthlaturiya1.github.io/debt-reaper/
- 30-second tour: https://parthlaturiya1.github.io/debt-reaper/?tour=1
- Code (MIT): https://github.com/parthlaturiya1/debt-reaper
