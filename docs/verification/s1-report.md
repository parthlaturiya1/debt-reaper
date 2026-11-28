# S1 report: Kiro specs completed

Format checked first against [Kiro specs docs](https://kiro.dev/docs/specs/): a spec holds `requirements.md` (EARS), `design.md` (architecture, components, data, error handling, testing) and `tasks.md` (trackable checkbox tasks). Content was written from the code and tests in this repo, not invented. No code, test, steering, hook or `package.json` file was changed. `src/engine/renewal.ts` (owner's uncommitted edit) was not touched or staged.

## Files written

| Spec | requirements.md | design.md | tasks.md |
|---|---|---|---|
| `.kiro/specs/renewal-engine/` | existing | new | new |
| `.kiro/specs/limitation-engine/` | existing | new | new |
| `.kiro/specs/priority-engine/` | existing | new | new |
| `.kiro/specs/haunted-ui/` | new (R-UI-1..43, EARS) | new | new |

## Task counts (checkboxes, sub-tasks included)

| Spec | Done `[x]` | Open `[ ]` |
|---|---|---|
| renewal-engine | 12 | 1 |
| limitation-engine | 11 | 1 |
| priority-engine | 9 | 2 |
| haunted-ui | 22 | 2 |
| Total | 54 | 6 |

Each `[x]` names the code file and the test file. F3 features (quick-add, Judge tour, PNG export) exist in `src/` (commit 4116aaf) with tests in `src/ui/f3.test.tsx`, so they are marked done.

## Requirements not implemented or not fully tested

| Requirement | Gap |
|---|---|
| R-REN-4 | `addMonthsClamped` exists and is tested, but no function advances a renewal by one cycle. |
| R-PRI-10 | JSON round trip is tested for `evaluateDebt`, `annualCost`, `ghostOpacity`. Not for `rankItems`, `subscriptionPriority`, `lanternReason`. |
| R-PRI-4 | Edge days 30, 31, 90, 91 are not tested one by one (12 and 90 are). |
| R-LIM-15 | Rules are still `illustrative` and `UNVERIFIED`. No statute check done. |
| R-UI-43 | Default speed 2x exists. No UI control switches to 1x, although earlier notes expect a speed pill. |
| R-UI-19/20 | Reveal mode on a large imported CSV was not screenshot-checked (`f2-report.md`). |
| R-UI-29 | PNG export is tested with a canvas stub. A real browser download was not checked. |
| R-UI-35 | Phone disclaimer is 13 px (`f2-report.md`). |

Also noted: `rankItems` adds a third tie-break by item kind that R-PRI-6 does not mention. Lighthouse performance ranged 87 to 95 across runs.

## Not checked

I did not run the test suite in this session. The `[x]` marks come from reading the test names and bodies. Repo state when written: HEAD `4116aaf`, other files modified by another worker.
