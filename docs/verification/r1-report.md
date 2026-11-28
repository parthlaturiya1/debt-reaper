# R1 report (Day 1: specs, formulas, steering, hooks, stubs, failing tests)

Branch `main`, local commits only, not pushed. No file under `src/ui/` except `.gitkeep`.

## Commits
| sha | what |
|---|---|
| d096af5 | scaffold: Vite, React, TS, Vitest, fast-check; empty `src/ui` and `src/engine/internal` (.gitkeep); MASTER-PROMPT and plan-review added |
| df72b72 | `docs/formulas.md`, `docs/data-spec.md`, six steering files |
| a1056ef | four hooks, git pre-commit script, three EARS specs |
| e2cb1d8 | `src/engine` types, config, rules, stubs, tests |
| see `git log` | this report |

## What exists
- `docs/formulas.md`: every constant and formula with worked examples. The tests use these numbers.
- `docs/data-spec.md`: `AppState`, CSV columns, quoting (RFC 4180 minimal), validation. `demo-data.csv` is left for R2.
- `.kiro/steering/`: product (mapping table plus **motion rows**), architecture, accessibility, legal-safety (with the lead's wording and script rules), scope-guard, and the new **design.md** (palette, type scale, motion principles, easing and duration table for ghost drift, fog flow, lantern glow, crack reveal, cancel burial, reduced motion, quality bar: laptop and phone screenshots, axe 0, 55+ fps, Lighthouse 90+).
- `.kiro/specs/{renewal,limitation,priority}-engine/requirements.md`: EARS requirements with ids R-REN, R-LIM, R-PRI.
- `.kiro/hooks/`: `pre-save-engine.json`, `pre-save-ui.json`, `pre-commit-warn.json`, `decoration-audit.json`.
- `scripts/pre-commit.mjs` (real commit gate; install with `node scripts/pre-commit.mjs --install`) and `scripts/check-ui-imports.mjs` (works, prints ok). The gate is NOT installed, because it would block R1's own commits (tests fail by design).
- `src/engine/`: `types.ts`, `config.ts`, `rules.ts` (real data), `fixtures.ts`, stubs `dates.ts renewal.ts limitation.ts priority.ts` (each throws `not implemented`).

## Decisions applied
All lead decisions applied (date strings and UTC math, boundary `today > expiry`, leap Feb 29 to Feb 28, month-end anchor clamp, DEMO_TODAY 2026-12-01, `Money`, weekly x52, fixed-constant normalization, `UNKNOWN`, three restart flags, `accrualDate/lastPayment/lastWrittenAck`, approved wording, script rules). Added `ceaseContactApplies` and `illustrative` to `JurisdictionRule`.

## Test status (`npx.cmd vitest run`)
- 148 tests in 5 files (individual cases, with `it.each` expanded). 143 fail, 5 pass.
- All 143 failures are `not implemented`. Checked: the 137 unit failures say it directly; the 6 property tests show `Caused by: Error: not implemented`.
- The 5 passing tests check the static rule data (`rules.ts`: ids, years, sourceNote, UNVERIFIED marks). They are data checks, not logic.
- `npx.cmd tsc --noEmit` passes. Playwright not run (not set up).
- Properties (fast-check, 6): annualization linear and monotonic; annualCost sum order-independent; ghost opacity monotonic (strict 60..365); later activity never more time-barred (events and accrual); priority order stable under append; JSON round trip.

## Deviations and flags for the lead
1. **Hook format:** you asked for `*.kiro.hook`. The current Kiro docs ([hooks](https://kiro.dev/docs/hooks/)) say hooks are `.kiro/hooks/*.json` with `"version": "v1"` and PascalCase triggers. A third-party doc says legacy `.kiro.hook` files are silently ignored by Kiro 1.x, so I used the `.json` form. Triggers used: `PostFileSave`, `PreToolUse` (matcher `shell`). The `shell` matcher and the `npm run test:a11y --if-present` command are untested in the IDE.
2. **Commit blocking** is the git script, as decided. `pre-commit-warn.json` is only an agent reminder.
3. **Moss** is normalized by a fixed reference, not "the user's total" (master 3), so order and values stay stable. Written in `formulas.md`.
4. **`'varies'` counts as a restart** in the engine (errs toward ENFORCEABLE so the app never over-claims a time-bar). Please confirm.
5. `design.md` mentions `docs/design-target.png`. That file does not exist yet.
6. Test count is 148 cases against the 60 to 80 asked, because `it.each` expands. Distinct `it` / `it.each` blocks: 116 lines (about 100 distinct).
7. `index.html` and `src/main.tsx` are not created (UI). R3 adds them.

## Unverified items
- **India Art 19 and Art 20 text:** I could not read the Act text (PDF hosts refused or unsupported). Secondary sources say Art 19 is "money lent", 3 years. The start point (loan date vs demand) and the Art 19 vs 20 difference are UNVERIFIED and marked so in `sourceNote`. Sec 18/19 and Contract Act 25(3) points are from the plan review only.
- California CCP 337/360.5 and Texas CPRC 16.004/16.051/16.065 and Fin. Code 392.307: from the plan review and secondary sources, not the statute text. Marked UNVERIFIED.
- FDCPA 1692c(c) cease-contact applies to third-party collectors only; the app sets `ceaseContactApplies` true for US rules without checking whether the creditor is first-party. A US user may need the first-party caveat in R2 wording.
- Kiro hook behavior in the live IDE: not run.
- Not a lawyer review.

