# Debt Reaper Crew

A Kiro Crew app: agent + skill + two MCP servers + optional weekly cron + haunted dashboard page. Local only. Not legal advice.

![page](docs/page-1280.png)

## What is in the folder

| Path | Job |
|---|---|
| `app.json` | App manifest (modelled on the apps in `~/.kiro/crew/apps`) |
| `agents/reaper.json` | The agent |
| `skills/debt-reaper/SKILL.md` | How the agent works |
| `mcp/watch-mcp.ts` | New MCP server, tool `weekly_report` |
| `src/watch.ts` | Alert and report logic (pure, tested) |
| `dashboard/view.html`, `model.json` | The Dashboard page and its field |
| `scripts/reaper-watch.ts` | Same report from a terminal |
| `data/my-data.example.csv` | Example. Your own `my-data.csv` is git-ignored |

It reuses `scripts/mcp/reaper-mcp.ts` and `src/engine` unchanged.

## Install (step by step)

You need Node and `npm.cmd install` done once in the repo root.

1. Copy your data. In PowerShell, in the repo root:
   `Copy-Item crew-app\data\my-data.example.csv crew-app\data\my-data.csv`
   Then edit it. Columns are the same as `demo-data.csv`. Money is in minor units (1550 = 15.50).
2. Point the app at the repo. In `crew-app\app.json` and `crew-app\agents\reaper.json`, replace `__REPO__` with the full repo path, using forward slashes. One command:
   `(Get-Content crew-app\app.json -Raw).Replace('__REPO__', (Get-Location).Path.Replace('\','/')) | Set-Content crew-app\app.json`
   Run the same for `crew-app\agents\reaper.json`.
3. Test it first, no Kiro needed:
   `npx.cmd tsx crew-app/scripts/reaper-watch.ts`
4. Put the app in Kiro Crew. The installed apps live in `~/.kiro/crew/apps/<name>/`. Copy the `crew-app` folder there as `debt-reaper-crew`. If your Kiro Crew has the CLI, use `kirocrew app install` (see `kirocrew app --help`). 
5. In Kiro Crew open **Apps -> Library**, show disabled apps, open the **Debt Reaper Crew** tile menu and choose **Enable**.
6. Start the `debt-reaper-crew` agent and say: "run the weekly watch". It builds and applies the Dashboard page.
7. Weekly cron: it is off. To turn it on, enable the `weekly-watch` job in the Schedule page. It runs Mondays at 9:00 and stays silent when there is no alert.

## Limits

- Not tried inside a live Kiro Crew. The manifest keys follow the installed apps; the dashboard field declaration (`agentic`) is a best reading of the skill docs. If the field is refused, the agent adapts it from `dashboard_types`.
- It does not install itself. Steps 2 and 4 are manual.
- Limitation rules are illustrative, some UNVERIFIED (`list_rules`).

## Tests

From the repo root: `npx.cmd vitest run --config crew-app/vitest.config.ts`
