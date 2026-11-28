---
inclusion: always
---
# MCP tools (dev only)

The `reaper` MCP server (`scripts/mcp/reaper-mcp.ts`, config `.kiro/settings/mcp.json`) wraps the real engines in `src/engine/`. It is read-only, has no network, and the web app never depends on it. Do not copy engine logic into answers; call the tool.

When to call:
- Before changing or relying on a jurisdiction rule: call `list_rules`.
- To verify any claim about a debt (time-barred, days left, restart warning): call `evaluate_debt`. Example: "Is the Friend loan time-barred on 2026-12-25?" uses accrualDate 2023-12-15, jurisdiction IN-1963-ART19.
- To check a subscription number shown in the UI or demo (annual cost, days to renewal, ghost opacity): call `subscription_costs`.
- To check the lantern order or a reason line: call `rank_priorities` (no arguments ranks `demo-data.csv`).

Rules:
- If `evaluate_debt` returns UNKNOWN, say the app cannot advise. Do not guess a verdict.
- Rules are illustrative, not legal advice. Quote `sourceNote` when it says UNVERIFIED.
- If a tool result disagrees with a test or `docs/formulas.md`, report it. Do not edit a test to match.
- `today` defaults to the demo date. Pass it when the question names a date.
