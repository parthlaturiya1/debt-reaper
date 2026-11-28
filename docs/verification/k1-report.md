# K1 report: Debt Reaper Crew app

## What it is
A Kiro Crew app in `crew-app/`: agent, skill, two MCP servers (existing `reaper-mcp` reused unchanged + new `reaper-watch` with `weekly_report`), an optional weekly cron (off by default), and a haunted Dashboard page. Reads one local CSV (same format as demo-data.csv). Alerts: debt limitation within 30 days, renewal within 3 days. No network, no bank data, not-legal-advice line everywhere.

## Format learned (read-only from the local install)
- Dashboard skill `~/.kiro/crew/skills/dashboard/SKILL.md`: page = `view.html` + `model` fields, `dashboard_save/apply/write`, `window.kirocrew.subscribe`.
- Real apps in `~/.kiro/crew/apps/*` (personal-shopper, mochi, ops-mission-control, auto-improvement): `app.json` with `agents`, `skills`, `mcpServers`, `crons` (name, cron_expr, message, enabled), `permissions`; agent spec JSON (name, prompt, tools, skills, mcpServers); `skills/<n>/SKILL.md`.
- Not found: any kiro.dev page on Crew app submission (not searched online; legal-and-powers.md part C was the source).

## Files (all under crew-app/)
app.json, agents/reaper.json, skills/debt-reaper/SKILL.md, mcp/watch-mcp.ts, src/watch.ts (logic), src/io.ts (CSV path + clock), scripts/reaper-watch.ts (CLI), scripts/preview.mjs, dashboard/view.html + model.json, data/my-data.example.csv, tests/{watch,page,mcp}.test.ts, vitest.config.ts, README.md (install steps), FEATURE.md, docs/page-1280.png, page-320.png, dry-run.txt.

## Install
See `crew-app/README.md` (7 steps: copy CSV, replace `__REPO__`, test CLI, copy folder to `~/.kiro/crew/apps/debt-reaper-crew`, Enable in Apps -> Library, start agent, optional cron).

## Test results
`npx.cmd vitest run --config crew-app/vitest.config.ts`: 3 files, 13 tests passed. They cover: alert edges (3 days yes / 4 no; 30 days yes / 31 no), time-barred and UNKNOWN give no alert, ordering, currencies never mixed, bad CSV rows reported, ranking equals MCP over demo-data, non-csv refused, no network code, real stdio start of both MCP servers (reaper-mcp still lists 4 tools), page draws real numbers and treats names as text (no markup injection).
Playwright preview: 0 script errors, no horizontal overflow at 1280 and 320 px (`docs/page-*.png`).

## Dry run: demo-data.csv, today 2026-12-01
`npx.cmd tsx crew-app/scripts/reaper-watch.ts --csv demo-data.csv --today 2026-12-01`
`
Debt Reaper weekly watch, 2026-12-01 (demo-data.csv)
Not legal advice. Illustrative rules, some UNVERIFIED. Check with a qualified person before you act.

ALERTS
  ! Netflix renews in 2 days.
  ! Friend loan (restart by payment): limitation ends in 14 days (2026-12-15). Check whether paying or signing anything restarts the clock before you do either.

DEAL WITH FIRST
  1. Netflix (15.50 USD) score 0.73. Unused 94 days, renews in 2 days, $186/yr.
  2. Meal kit box (39.00 USD) score 0.65. Unused 100 days, renews in 35 days, $468/yr.
  3. Iron Peak Gym, Downtown (45.00 USD) score 0.56. Unused 37 days, renews in 4 days, $540/yr.
  4. Card "Gold" (3000.00 USD) score 0.45. Enforceable. Limitation ends in 90 days. $3000 owed.
  5. Adobe Creative Cloud (54.99 USD) score 0.22. Unused 16 days, renews in 9 days, $659.88/yr.

SUBSCRIPTIONS PER YEAR: 2304.52 USD, 1996.00 INR

`

## Could not verify
- Not run inside a live Kiro Crew: no install, no Enable, no cron fire, no `dashboard_save` verification.
- `model.json` field declaration (`agentic: true`) is a best reading; unknown exact schema. The skill tells the agent to adapt it from `dashboard_types`.
- `app.json` keys `dashboard` and `mcpServers.cwd` are my own/guessed; existing apps ship their page as a compiled UI bundle (`ui.entry`), which I did not build.
- `__REPO__` must be replaced by hand. Agent tool names for dashboard are taken from the dashboard skill.
- Limitation rules come from the repo and are illustrative; legal-and-powers.md says some are wrong (e.g. Texas written-ack flag). The app only repeats the tool's verdicts.
- No LICENSE in repo root (not mine to add); app.json says MIT.
- Windows only tested.

## Feature description (291 words)
Debt Reaper Crew is a Kiro Crew app that watches your debts and subscriptions on your own computer.

You keep one CSV (same columns as the Debt Reaper web app). The app reads it through two read-only MCP servers: the existing reaper-mcp (evaluate_debt, subscription_costs, rank_priorities, list_rules) and a new reaper-watch with one tool, weekly_report. Both call the same pure engines as the web app, so the crew agent never does date or money math itself.

What it adds to Kiro Crew:
- An agent, "debt-reaper-crew", with no network tool and a rule to end every debt answer with a not-legal-advice line.
- A skill that tells the agent how to rank, how to word alerts, and what never to say (never "pay" or "ignore").
- An optional weekly cron (off by default). It is silent unless an alert exists: a debt limitation date within 30 days, or a subscription renewal within 3 days.
- A haunted Dashboard page with real numbers: warnings, the five items to deal with first with score bars, yearly subscription cost per currency (never mixed), and the disclaimer. It shows when it was written.

Why it is useful: people forget the date that matters. A limitation date or a renewal passes quietly, and a payment or signature can restart a debt's clock in some places. The app turns a spreadsheet into one weekly message.

Technical novelty: the same verified engines serve a web app, an MCP server and a Crew app. Alerts are pure functions tested at the exact 30-day and 3-day edges. The page is checked by tests, including that recorded names are drawn as text, not markup. No network, no bank login, data stays local.

Not legal advice. Rules are illustrative and some are unverified.

