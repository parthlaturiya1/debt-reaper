# R2 report (Day 2: engines, CSV, demo data)

Date: 2026-11-27. Local commits only. Not pushed. Branch stayed `main`.

## Results

| Check | Result |
|---|---|
| `npx.cmd vitest run` | 6 files, **169 passed**, 0 failed (148 existing + 21 new in `src/data/csv.test.ts`) |
| `npx.cmd tsc --noEmit` | clean, 0 errors |
| `node scripts/check-ui-imports.mjs` | ok |
| `src/ui` | only `.gitkeep` |
| Existing tests edited | none (`git diff 08086d0 -- src/engine/*.test.ts` is empty) |
| Playwright / dev server | not run (as instructed) |

## Commits (local, on main, after R1 `08086d0`)

| sha | what |
|---|---|
| `416c0e2` | `dates.ts`, `renewal.ts`, `limitation.ts`, `priority.ts` implemented |
| `e07ae1d` | `src/data/csv.ts`, `src/data/csv.test.ts`, `src/data/raw.d.ts`, `demo-data.csv` |
| `eac0569` | `.kiro/hooks`: unanchored path matchers, BOM removed |
| (this report) | `docs/verification/r2-report.md`, committed after these three |

## What was built

- `src/engine/dates.ts` was also a stub, and the tests need it. It was not on the item list but nothing else passes without it. Pure UTC day math, strict `YYYY-MM-DD` check, Feb 29 and month-end clamping as in formulas.md section 0.
- Engines import only `types`, `config`, `dates` and each other. No React, DOM, fetch or `Date.now`.
- `src/data/csv.ts`: `parseCsv` (RFC 4180 minimal, quotes, `""`, line breaks in quotes, blank lines skipped, real line numbers), `importCsv` (validates per data-spec, bad rows reported with line number and skipped, unknown columns ignored, duplicate ids rejected), `exportCsv`, `toCsv`. Round trip is tested.
- `demo-data.csv` at repo root, 9 subscriptions and 5 debts, at `DEMO_TODAY` 2026-12-01:

| id | case | result |
|---|---|---|
| `sub-netflix` | $15.50/mo, unused 94 days, renews in 2 days | $186/yr |
| `debt-card` | CA, accrual 2023-03-01 | ENFORCEABLE, 90 days |
| `debt-store` | CA, accrual 2015-01-01 | TIME_BARRED |
| `debt-loan` | IN, accrual 2023-12-15, restart by payment true | ENFORCEABLE, 14 days, `paymentWarning` true |
| `debt-medical` | jurisdiction `US-NY-UNLOADED` | UNKNOWN |
| `debt-old-loan` | IN, payment 2023-06-10 restarts clock | TIME_BARRED, expiry 2026-06-10 |

Rows with commas and quotes (`"Iron Peak Gym, Downtown"`) exercise the parser.

## Spec questions

None blocking. All 148 tests matched formulas.md. Small points, each read the way formulas.md says:

1. `verdictLabel` for ENFORCEABLE is free text per formulas 4.3. Chosen: `Enforceable. Limitation ends in N days.` (`today`, `in 1 day`). It does not start with "Time-barred" and shows days remaining.
2. `lanternReason` UNKNOWN uses a single hyphen-free sentence (`No rule loaded for this jurisdiction. This app cannot advise you.`), while `verdictLabel` UNKNOWN uses ` -- `. The two texts differ on purpose in formulas.md 4.2 vs 4.3. A future cleanup could unify them.
3. Property test "later activity never makes a debt more time-barred" passes. It relies on events being applied oldest first and on an event never being earlier than the current period start. Both hold in the code.
4. formulas.md 4.2 shows the rupee sign as a damaged character in one place. The test file uses U+20B9. The code uses U+20B9.
5. Weekly x52 and the 30-day month are decrees in formulas.md. Not questioned.

## Hook format check (task 4)

Source: [Kiro hooks docs](https://kiro.dev/docs/hooks/) and [hook types](https://kiro.dev/docs/hooks/types/), read today.

- The current format is `.kiro/hooks/<name>.json` with `"version": "v1"` and a `hooks` array. Triggers are PascalCase (`PostFileSave`, `PreToolUse`). Action types are `command` and `agent`. `timeout` is in seconds. This matches our four files. **The `.kiro.hook` extension with `when/then` is the older IDE 0.x style. No rename needed.**
- Fixes made (`eac0569`):
  - `pre-commit-warn.json` had a UTF-8 BOM. Node `JSON.parse` rejects it. BOM removed. All four files now parse.
  - Matchers `^src/...` were anchored. The docs say the matcher is a regex on the file path but do not say whether the path is relative or absolute. The `^` would fail on an absolute path. Removed the `^`. Meaning is unchanged for relative paths.
- Not verified: what exact path string Kiro passes to the matcher; whether `npm run ...` works in the hook shell on this PC (PowerShell blocks `npm.ps1`; the commands say `npm`, not `npm.cmd`). Not changed.
- Not verified: the pre-commit hook cannot block a commit by itself. The doc comment already says the git script is the real block.

## India Limitation Act (task 4)

- Could not read the official text. The indiacode.gov.in PDF returned HTTP 401. The Bombay High Court PDF failed with an SSL error. Indian Kanoon returned nothing.
- Secondary sources agree that Art. 19 covers money payable for money lent, period 3 years, running from when the loan is made ([example](https://prayug.s3.ap-south-1.amazonaws.com/1696844332754_SUBJECTIVE.pdf)). That matches the rule (3 years). This is not official text.
- Art. 20 text was not confirmed from any source.
- **`rules.ts` `sourceNote` left unchanged.** It already says UNVERIFIED, and a test requires that word. Nothing was upgraded to verified.

## What I could not verify

- Official wording of Limitation Act Art. 19 and 20. Cal. CCP 337/339/360.5 and Tex. 16.004/16.065 were not checked.
- Hook matcher path form (relative vs absolute) and the hook shell's `npm` resolution.
- Browser behaviour, a11y, animation: no UI exists yet and Playwright was not run.
- CI on GitHub: nothing pushed.

## Risks

- `demo-data.csv` is a new shared contract for the UI. The UI should load it through `importCsv`, not hard-code rows.
- `src/data/raw.d.ts` declares `*?raw` imports for the test. If the UI adds `vite/client` types, the two declarations may clash. Delete `raw.d.ts` then.
- Git warns that LF will become CRLF on these files (autocrlf). No content effect.
