# K2: crew-app checked against the real Kiro Crew app format

Date 2026-11-28. Scope: `crew-app/**` and this file. Nothing was installed, enabled or written under `~/.kiro/crew`. No session or cron was started.

## Real schema sources (all read-only)

Installed Kiro Crew is **0.13.1** (`kirocrew --version`). No kiro.dev page was needed: the installed Python package holds the parser itself.

| Source | What it gave |
|---|---|
| `C:\Users\HP\AppData\Local\Programs\KiroCrew\resources\backend-dist\kirocrew-backend\Lib\site-packages\kiro_crew\apps\manifest.py` | `_KNOWN_FIELDS` (the real top-level keys), cron grant rule `CRON_PERMISSION_REQUIRED_ERROR` |
| `...\apps\manifest_sections.py` | `CronEntry`, `UIConfig/UIPage`, `Permissions`, `Dependencies` fields |
| `...\apps\bridges_mcp.py` | How `mcpServers` are registered (`resolve_stdio_command`, `_resolve_app_launcher_arg`: only a relative `.py` launcher is made absolute; `node` is not) |
| `...\apps\bridges_agents.py`, `agent_template_values.py` | Agent files, placeholders, how app MCP servers merge into the app's agents |
| `kirocrew app --help`, `app install -h`, `app init -h` | Commands: `install`, `enable`, `disable`, `info`, `uninstall`, `init` |
| `kirocrew agent validate [path]` and `--print-schema` | Offline agent-spec validator |
| `kirocrew app init demo --ui --cron --backend` (scaffold run in the sandbox scratch folder) | Official layout and a sample cron |
| `~/.kiro/crew/apps/{mochi,personal-shopper,auto-improvement,ops-mission-control}/app.json` | Real shipped manifests (crons have no `agent` and `"enabled": false`; MCP via relative `python3` launcher) |
| `~/.kiro/crew/skills/dashboard/SKILL.md`, `GALLERY.md`, `gallery/*/package.json` | Dashboard model shape: `{"types": {name: {type, label, description, source?}}}` |

## What each guess became

| Item | Before (K1 guess) | After (real) | Evidence |
|---|---|---|---|
| `app.json` `dashboard` key | `{view, model}` | **Removed.** Not in `_KNOWN_FIELDS`; it would be kept as an ignored extra. A Dashboard tab belongs to a Bot, not an app | manifest.py `_KNOWN_FIELDS`; dashboard SKILL.md ("One page per Bot") |
| `app.json` `mcpServers` | `npx tsx __REPO__/...`, `cwd`, hand-edited path | `python3 mcp/launch.py <name>` (relative `.py`, which Kiro Crew resolves to the installed path). No `cwd`, no `__REPO__` | bridges_mcp.py `_resolve_app_launcher_arg`; auto-improvement app.json uses the same form |
| MCP code location | servers imported the repo (`scripts/`, `src/engine`, `node_modules`) which is not copied on install | Both servers bundled to `mcp/dist/*.mjs` (esbuild); `demo-data.csv` copied to `crew-app/` | install copies only the app folder; test runs the bundles from a temp folder |
| `app.json` `dependencies` | none | `{"commands": ["node"]}` | `Dependencies.commands` |
| `app.json` `crons[0]` | fields as guessed | Fields are all real (`name`, `cron_expr`, `message`, `persistent_session`, `silent`, `enabled`). `permissions.cron: true` is required and present. Message no longer mentions the dashboard | `CronEntry`; `cron_permission_error` returns `''` |
| `app.json` `configuration`, `__REPO__` text | "replace `__REPO__`" | install-then-copy-CSV text | |
| `agents/reaper.json` `mcpServers` | two `npx` servers with `__REPO__` | `{}`. App servers merge into the app's agents (visible in `~/.kiro/agents/auto-improvement--*.json`) | bridges_agents.py; real rendered agent files |
| `agents/reaper.json` `tools` | six `dashboard_*` tools | `[]` (same as scaffold). Dashboard tools are a Bot feature | scaffold sample agent |
| `agents/reaper.json` `skills` | list | unchanged. The validator reports `skills: unknown field` for it, and reports the same for the shipped `personal-shopper` agent, so it is a known, accepted key | `kirocrew agent validate` on both files |
| SKILL.md dashboard section | always build a page | optional, only in a chat that has `dashboard_*` tools, never in the cron; says to stop in one line when the tools are missing | dashboard SKILL.md |
| `src/io.ts` | found the app folder with a fixed `..` | walks up to `app.json`, so it works from `mcp/dist` and when installed; also checks `<app>/demo-data.csv` | tests |
| `dashboard/model.json` | `{"types": {"reaper_report": {...,"agentic": true}}}` | unchanged. The shape matches `gallery/*/package.json` (`types`, `type`, `label`, `description`). `agentic` is read from SKILL.md prose only | still unverified |

## Checks run

- `npx.cmd vitest run --config crew-app/vitest.config.ts`: 19 tests pass (13 old plus 5 schema tests in `tests/schema.test.ts` and 1 test that runs the bundles with plain `node` from a temp folder).
- Kiro Crew's own parser: `python.exe crew-app/scripts/check_manifest.py` (with the Python in the Kiro Crew install) parses `app.json`: name, 1 cron (disabled), 2 MCP servers, extras `configuration, defaultEnabled, highlights, useCases` (the same extras `personal-shopper` carries), `cron permission error: ''`.
- `kirocrew agent validate crew-app/agents/reaper.json`: only `skills: unknown field` (same as the shipped app).
- `python crew-app/mcp/launch.py watch-mcp` starts the server ("reaper-watch ready").

## Still unverified

1. **Never installed or enabled.** The owner does this. `kirocrew app install` may show approval prompts I could not see.
2. `python3` in the manifest: Kiro Crew swaps it for its own Python on Windows (per `resolve_stdio_command` docs), but I did not run that path. If the tools do not appear, check `kirocrew logs`.
3. `launch.py` finds `node` on PATH or in `Program Files\nodejs`. If Kiro Crew starts MCP servers with a cleared PATH and Node is elsewhere, it exits with a clear message.
4. Whether an app agent gets its app's MCP tools automatically with `tools: []`. Shipped apps suggest yes (merged `mcpServers` in their rendered agent files), but not run.
5. The cron has no `agent`, like shipped crons, so it runs on the default agent using the app's merged MCP tools (global registration `debt-reaper-crew:*`). Not fired.
6. Dashboard page and model: the model shape matches the gallery, but a page is only accepted by `dashboard_save` in a Bot chat, and the `agentic` flag and save were never run. The page is not a manifest feature.
7. App "Library" tile has no icon or hero image (optional keys `iconPath`, `heroImage`; none shipped).
8. Bundles are 1.3 MB each and checked into git. Rebuild with `node crew-app/scripts/build-mcp.mjs`.
9. No kiro.dev page about Crew app submissions was read; the prize rules were not checked.

## Install steps

See `crew-app/README.md` (10 steps, undo line, and a 30 second recording script).
