---
inclusion: always
---
# Architecture

Three pure engines in `src/engine/` are the source of truth. UI reads from them and never re-implements their logic. No engine function may import React, DOM types, or perform I/O. If a rule lives in the UI, it is a bug.

- Dates are `YYYY-MM-DD` strings. `today` is always passed in. Engines never read the clock.
- Money is `{ minor, currency }`.
- `src/engine/internal/` is private to the engine. Nothing under `src/ui/` may import from it. `scripts/check-ui-imports.mjs` checks this.
- Public engine API: `types.ts`, `config.ts`, `rules.ts`, `renewal.ts`, `limitation.ts`, `priority.ts`, `dates.ts`.
- Tests are the contract. Do not edit a test to make code pass. A spec change needs the conductor's approval and an edit to `docs/formulas.md` first.
