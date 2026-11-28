# Best Kiro Crew App: form text (DRAFT)

## Crew app repo path

https://github.com/parthlaturiya1/debt-reaper/tree/main/crew-app (folder `crew-app/` in the entry repo)

## Feature description (about 250 words)

Debt Reaper Crew is a Kiro Crew app that watches your debts and subscriptions on your own computer.

You keep one CSV, with the same columns as the Debt Reaper web app. The app reads it through two read-only MCP servers, bundled as single files so no `node_modules` is needed: `reaper-mcp` (`evaluate_debt`, `subscription_costs`, `rank_priorities`, `list_rules`) and `reaper-watch` (`weekly_report`). Both call the same pure engines as the web app, so the agent never does date or money math itself.

What it adds to Kiro Crew:
- An agent, `debt-reaper-crew`, with no network tool. It ends every debt answer with a not-legal-advice line.
- A skill that tells the agent how to rank items, how to word alerts, and what never to say (never "pay" or "ignore").
- An optional weekly cron, off by default. It stays silent unless an alert exists: a debt limitation date within 30 days, or a subscription renewal within 3 days.
- An optional Bot Dashboard page with real numbers: warnings, the five items to deal with first, and yearly subscription cost per currency (never mixed).

Why it is useful: people forget the date that matters. A limitation date or a renewal passes quietly, and a payment or signature can restart a debt's clock in some places. The app turns a spreadsheet into one weekly message.

Technical novelty: one set of verified engines serves a web app, an MCP server and a Crew app. Alerts are pure functions tested at the exact 30-day and 3-day edges. The manifest was checked with Kiro Crew's own parser and agent validator, and 19 tests cover the schema, the MCP servers and the page. No network, no bank login. Data stays local.

Not legal advice. Rules are illustrative and some are unverified.

## What changed in k2 (not part of the form; for the owner)

- MCP servers are now bundled (`mcp/dist/*.mjs`) and started by `mcp/launch.py`, so the app runs from the installed folder.
- `app.json` matched to the installed Kiro Crew 0.13.1 manifest parser. Tests went from 13 to 19 (5 schema tests, 1 test that runs the bundles with plain `node`).
- The Bot Dashboard page is optional and not in `app.json`, because Kiro Crew has no manifest key for it.

## Honest status to state in the form

The app has not yet been run inside a live Kiro Crew. It passed the manifest parser and the agent validator only. Install it and record the 30-second clip (steps in `crew-app/README.md`) before you submit, and update this text with what you saw.
