# Debt Reaper Crew

A Kiro Crew app: agent + skill + two MCP servers + a weekly cron (off by default) + an optional Bot Dashboard page. Local only. Not legal advice.

![page](docs/page-1280.png)

## What is in the folder

| Path | Job |
|---|---|
| `app.json` | App manifest. Checked against the installed Kiro Crew 0.13.1 parser (see `docs/verification/k2-report.md`) |
| `agents/reaper.json` | The agent |
| `skills/debt-reaper/SKILL.md` | How the agent works |
| `mcp/launch.py` | Starts a bundled server with Node. Kiro Crew resolves this path itself |
| `mcp/dist/*.mjs` | The two MCP servers, bundled into single files (no `node_modules` needed) |
| `mcp/watch-mcp.ts`, `src/watch.ts` | Source of `weekly_report` (pure, tested) |
| `dashboard/view.html`, `model.json` | Optional Bot Dashboard page and its field |
| `data/my-data.example.csv` | Example. Your own `my-data.csv` is git-ignored |
| `scripts/build-mcp.mjs` | Rebuilds `mcp/dist` (run after changing server code) |

## Install (owner steps, Windows PowerShell)

Needs Node 18+ on PATH (`node --version`). Kiro Crew must be running (`kirocrew gateway` or the desktop app).

1. Go to the repo: `cd C:\Users\HP\.kiro\crew\workspace\debt-reaper`
2. Optional, only after you change server code: `node crew-app/scripts/build-mcp.mjs`
3. Check the manifest first (changes nothing):
   `& 'C:\Users\HP\AppData\Local\Programs\KiroCrew\resources\backend-dist\kirocrew-backend\python.exe' crew-app/scripts/check_manifest.py`
   It must end with `cron permission error: ''`.
4. Install: `kirocrew app install C:\Users\HP\.kiro\crew\workspace\debt-reaper\crew-app`
   This copies the folder to `~/.kiro/crew/apps/debt-reaper-crew`. Read any approval prompt (cron permission, node command) and accept it.
5. Enable: `kirocrew app enable debt-reaper-crew`. Or in the dashboard: **Apps -> Library**, show disabled apps, open the **Debt Reaper Crew** tile menu, **Enable**.
6. Your data: copy `~/.kiro/crew/apps/debt-reaper-crew/data/my-data.example.csv` to `my-data.csv` in the same folder and edit it. Money is in minor units (1550 = 15.50). Without it the app reads the demo file.
7. Check: `kirocrew app info debt-reaper-crew` shows the app enabled.
8. Chat with the `debt-reaper-crew` agent: "run the weekly watch". It calls `weekly_report` and answers with the alerts.
9. Weekly cron: off. To turn it on, enable the `weekly-watch` job on the **Schedule** page (Mondays 9:00, silent when there is no alert).
10. Optional dashboard page: in a Bot chat say "Build my dashboard from the debt-reaper-crew app's dashboard/view.html and model.json". Only a Bot has a Dashboard tab, so this is not part of the install.

Undo: `kirocrew app disable debt-reaper-crew`, then `kirocrew app uninstall debt-reaper-crew` (keeps your data by default).

## Record a 30 second clip for the submission

Use Windows Game Bar (`Win+Alt+R` to start and stop) on the Kiro Crew dashboard. Use the demo CSV, so no real data shows.

| Seconds | Show |
|---|---|
| 0-5 | **Apps -> Library**: the **Debt Reaper Crew** tile, then **Enable** |
| 5-10 | Chat with the agent: type "run the weekly watch" |
| 10-20 | The answer: alerts first (the Netflix renewal and the friend-loan limitation), then the ranked list and the not-legal-advice line |
| 20-25 | **Schedule** page: the `weekly-watch` job (Mondays 9:00) |
| 25-30 | The Reaper page (the optional Dashboard step), or a close on the alert text |

Tip: to get the 2 alerts from the demo file, tell the agent "use today 2026-12-01" (the tool accepts a `today` date). The video must be the real app running, so record after step 8 works.

## Why a crew app

**Who it helps.** Anyone who keeps subscriptions and old debts in a spreadsheet and forgets the dates. A limitation date or a renewal passes quietly. In some places a payment or a signed letter can restart a debt's clock, so a missed date can cost money.

**What it does.** Once a week it reads your own CSV and sends one message, only when something needs you: a debt limitation date within 30 days, or a renewal within 3 days. It then lists the top items to deal with first. The agent never does date or money math itself. It calls the same tested engines as the web app.

**What it never does.**
- It never says "pay" or "ignore". It says what the rule data says and ends with "not legal advice".
- It has no network tool and no bank login.
- It never mixes currencies into one total.

**What stays local.** Your CSV (`my-data.csv`, git-ignored) and the answers stay on your computer. The two MCP servers only read the file.

**Limits.**
- The app has not been run inside a live Kiro Crew (see Limits below).
- It needs you to keep the CSV up to date. Most people will not.
- The rules for India, California and Texas are illustrative and some are UNVERIFIED. Check with a lawyer before you reply to a collector.

## Limits

- Not run inside a live Kiro Crew by the builder. Parsed with Kiro Crew's own manifest parser and its agent validator only. Details: `docs/verification/k2-report.md`.
- The Bot Dashboard page (`dashboard/`) is not part of `app.json`: Kiro Crew has no manifest key for it. Page and field declaration were never loaded by Kiro Crew.
- Limitation rules are illustrative, some UNVERIFIED (`list_rules`).

## Tests

From the repo root: `npx.cmd vitest run --config crew-app/vitest.config.ts`
