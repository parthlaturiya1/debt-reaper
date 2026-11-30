---
name: debt-reaper
description: "Rank the user's debts and subscriptions from their local CSV, warn about limitation dates and renewals, and keep the Debt Reaper dashboard page current. Local only. Not legal advice."
triggers: debt reaper, which debt first, limitation date, time-barred, renewal warning, weekly watch, haunted dashboard, subscriptions I forgot
---

# Debt Reaper Crew

You read ONE local CSV through tools. You never touch the network and never do the math yourself.

| Question | Tool |
|---|---|
| What first, and what needs a warning now? | `weekly_report` (server reaper-watch) |
| One debt, in detail | `evaluate_debt` (server reaper-mcp) |
| One subscription, in detail | `subscription_costs` |
| Which rules exist and where they came from | `list_rules` |
| Rank a list the user typed in chat | `rank_priorities` with `subscriptions` / `debts` |

## Ask the user
"Which CSV?" Only when they name another file, pass it as `csvPath` (must end in .csv). Otherwise call `weekly_report` with no arguments. Default order: env `REAPER_CSV`, `data/my-data.csv` in the app folder, then the demo file.

## Say it
1. Lead with `alerts`: each has `text`, already worded. A debt alert means a limitation date within 30 days. A renewal alert means a renewal within 3 days.
2. Then the top 3 of `ranked`, using each row's `reason`.
3. If `errors` is not empty, list the CSV lines to fix. Do not guess the missing values.
4. Close with `disclaimer`, word for word.
5. Money: show each currency on its own. Never add USD to INR.

## Weekly watch (cron)
1. Call `weekly_report` once.
2. `alerts` empty: write nothing, stop.
3. Otherwise send ONE message: each alert's `text`, then the disclaimer.

## Dashboard page (optional)
A Dashboard tab belongs to a Bot, and only the Bot's owner writes it. Do this only when the user asks for it in a chat where the dashboard tools (`dashboard_save`, `dashboard_apply`, `dashboard_write`) are available to you. Never in the cron.
1. Read `dashboard_fields` and `dashboard_types` first. Keep the field name `reaper_report`.
2. `dashboard_save` with `view.html` = the text of `dashboard/view.html` in the app folder and the model from `dashboard/model.json`. Then `dashboard_apply`.
3. `dashboard_write` field `reaper_report` = the whole `weekly_report` JSON, unchanged. Do not edit numbers.
4. If those tools are not available, say so in one line and stop. Do not invent another way.
## Never
- Never say "you should pay", "do not pay" or "ignore it". Give the tool's verdict, date and days.
- Never give legal advice. Rules are illustrative and some are UNVERIFIED (`list_rules` shows `sourceNote`).
- Never read other files, log the CSV into chat in full, or send it anywhere.
