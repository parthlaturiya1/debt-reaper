# Best Kiro Crew App: form text (DRAFT)

## Crew app repo path

https://github.com/parthlaturiya1/debt-reaper/tree/main/crew-app (folder `crew-app/` in the entry repo)

## Feature description (under 300 words)

Once a week, Debt Reaper Crew reads your own CSV and tells you only if a debt deadline or a renewal is close. No bank login. Nothing leaves your computer.

You keep one CSV, with the same columns as the Debt Reaper web app. The app reads it through two read-only MCP servers, `reaper-mcp` and `reaper-watch` (`weekly_report`). Both call the same pure engines as the web app, so the agent never does date or money math itself.

What it adds to Kiro Crew:
- An agent, `debt-reaper-crew`, with no network tool. It ends every debt answer with a not-legal-advice line.
- A skill that tells the agent how to rank items, how to word alerts, and what never to say (never "pay" or "ignore").
- An optional weekly cron, off by default. It stays silent unless an alert exists: a debt limitation date within 30 days, or a subscription renewal within 3 days.
- An optional Bot Dashboard page with real numbers: warnings, the top five items, and yearly cost per currency.

Why it is useful: people forget the date that matters. A limitation date or a renewal passes quietly. The app turns a spreadsheet into one weekly message.

Technical novelty: one set of tested engines serves a web app, an MCP server and a Crew app. Alerts are pure functions tested at the exact 30-day and 3-day edges. Data stays local.

Status: I checked the manifest with Kiro Crew's own parser and agent validator, and 19 tests pass. I have not yet run it inside a live Kiro Crew. <!-- CREW-CLIP: after the clip, replace the sentence before this comment with: I installed it in Kiro Crew and asked it to "run the weekly watch". It returned 2 alerts from the demo file with today set to 2026-12-01 (see the 30-second clip). Write it only if the clip shows it. --> Not legal advice. Rules are illustrative and some are unverified.

## Notes for the owner (not part of the form)

- Install it and record the 30-second clip (steps in `docs/submission/CHECKLIST.md` and `crew-app/README.md`). Then replace "I have not yet run it inside a live Kiro Crew" with what you saw (suggested text is in the CREW-CLIP comment above).
- The weekly cron runs on the default Kiro Crew agent, not on `debt-reaper-crew` (the cron has no `agent` key in `crew-app/app.json`). The form says only that the app's agent has no network tool.
- The MCP servers are bundled (`mcp/dist/*.mjs`) and started by `mcp/launch.py`. The Bot Dashboard page is optional and not in `app.json`, because Kiro Crew has no manifest key for it.
