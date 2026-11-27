# G2 report: dev-only MCP server

Commit: `92ea109` (code, config, tests, steering). Report commit follows. Not pushed.

## What was built
- `scripts/mcp/reaper-mcp.ts`: stdio server (official `@modelcontextprotocol/sdk` 1.32.2, `McpServer.registerTool`, zod 4 schemas). All tools are marked read-only. No network, no file writes. Logs go to stderr only.
- `scripts/mcp/tools.ts`: tool handlers. They import `src/engine/*` (and `src/data/csv.ts` to read `demo-data.csv`). No logic is copied.
- `.kiro/settings/mcp.json`: server `reaper`, `npx.cmd --no-install tsx scripts/mcp/reaper-mcp.ts`, no env, no secrets, 4 tools auto-approved (all read-only).
- `.kiro/steering/mcp.md`: when Kiro should call each tool.
- `package.json`: script `mcp`; deps `@modelcontextprotocol/sdk`, `zod`; dev dep `tsx` (runs TS with the engine's extensionless imports). `tsconfig.json` include gets `scripts/mcp`. The web app does not import any of it (the Vite build does not bundle it).

## Tools
| Tool | Input | Output |
|---|---|---|
| `evaluate_debt` | accrualDate, jurisdiction, lastPayment?, lastWrittenAck?, amount?, today? | verdict, expiryDate, daysRemaining, paymentWarning, label, reaperScript, rule (id, label, years, sourceNote) |
| `subscription_costs` | amount, cycle, nextRenewal, lastUsed?, today? | annualCost, daysUntilRenewal, ghostOpacity |
| `rank_priorities` | subscriptions?, debts?, today? (none = `demo-data.csv`) | ranked list: rank, kind, id, score, reason |
| `list_rules` | none | all rules with restart flags and sourceNote |

Errors: bad date or money gives an `isError` result naming the field. Unknown jurisdiction gives verdict `UNKNOWN`, `cannotAdvise: true`, and the list of known rule ids. Duplicate ids in `rank_priorities` are rejected. `today` defaults to the demo date 2026-12-01.

## Use in Kiro IDE (for the video)
1. Open the `debt-reaper` folder in Kiro IDE. Do not switch branches. Do not commit.
2. Run `npm.cmd install` once if `node_modules` is missing.
3. Open the Kiro panel, then the MCP Servers view. `reaper` should show Connected with 4 tools. (Saving `.kiro/settings/mcp.json` reconnects it. If MCP is off, enable it in Settings, search "MCP".)
4. Open Kiro chat and ask: `Is the Friend loan time-barred on 2026-12-25?`
5. Watch the tool call card: `evaluate_debt` with accrualDate 2023-12-15, jurisdiction IN-1963-ART19, today 2026-12-25.
6. Expected answer: TIME_BARRED, expiry 2026-12-15, 10 days past, Art. 19 sourceNote with the UNVERIFIED part.
7. Second clip: ask `Rank my priorities` to see `rank_priorities` return Netflix first ("Unused 94 days, renews in 2 days, $186/yr.").
8. Third clip: ask `Which rules does the app have?` to see `list_rules`.

## Verification
| Check | Result |
|---|---|
| `npx.cmd vitest run tests/mcp src/engine src/data` | 9 files, 182 tests, all pass (10 are new: 9 handler tests, 1 spawn smoke test that lists 4 tools, calls `evaluate_debt`, and checks an error result) |
| `npx.cmd tsc --noEmit` | clean (exit 0), includes `scripts/mcp` |
| `npm.cmd run build` | ok (built in 652 ms) |
| `npm.cmd run check:imports` | ok |
| Full `npx.cmd vitest run` | 227 pass, 2 fail, both in `src/ui` (`app.test.tsx` keyframes check, `reveal.test.tsx` "cracks = renews in 6 d"). That is the other worker's uncommitted UI work in progress. Not touched. |

## Unverified
- Not run inside real Kiro IDE: the exact `mcp.json` was written from the kiro.dev docs, and the spawn test uses the same server but not the IDE launcher. Check step 3 above on the first open.
- `npx.cmd` is Windows only. On Mac or Linux use `npx`.
- `--no-install` needs `npm install` to have run.
- Kiro CLI/IDE may start servers from a different working directory. The path is relative to the workspace root.
- Staged only my paths. `src/engine/renewal.ts` (owner edit) and other workers' files were left alone.
