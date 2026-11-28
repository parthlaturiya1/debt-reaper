Once a week, Debt Reaper Crew reads your own CSV and tells you only if a debt deadline or a renewal is close. No bank login. Nothing leaves your computer.

You keep one CSV (same columns as the Debt Reaper web app). The app reads it through two read-only MCP servers: the existing reaper-mcp (evaluate_debt, subscription_costs, rank_priorities, list_rules) and a new reaper-watch with one tool, weekly_report. Both call the same pure engines as the web app, so the crew agent never does date or money math itself.

What it adds to Kiro Crew:
- An agent, "debt-reaper-crew", with no network tool (the weekly cron runs on the default agent) and a rule to end every debt answer with a not-legal-advice line.
- A skill that tells the agent how to rank, how to word alerts, and what never to say (never "pay" or "ignore").
- An optional weekly cron (off by default). It is silent unless an alert exists: a debt limitation date within 30 days, or a subscription renewal within 3 days.
- A haunted Dashboard page with real numbers: warnings, the five items to deal with first with score bars, yearly subscription cost per currency (never mixed), and the disclaimer.

Why it is useful: people forget the date that matters. A limitation date or a renewal passes quietly. The app turns a spreadsheet into one weekly message.

Technical novelty: the same tested engines serve a web app, an MCP server and a Crew app. Alerts are pure functions tested at the exact 30-day and 3-day edges. Page tests check that names are drawn as text, not markup. No network, no bank login, data stays local.

Status: I have not yet run it inside a live Kiro Crew. <!-- CREW-CLIP: after the clip, replace this sentence with: I installed it in Kiro Crew and asked it to "run the weekly watch". It returned 2 alerts from the demo file with today set to 2026-12-01 (see the 30-second clip). Write it only if the clip shows it. -->

Not legal advice. Rules are illustrative and some are unverified.
