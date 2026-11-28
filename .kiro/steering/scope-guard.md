---
inclusion: always
---
# Scope guard

No bank integrations. No Plaid, no OAuth to financial institutions, no scraping. Data is entered manually or imported from CSV. No new views beyond Graveyard, Debt Fog, Lantern, and Table. If a feature is not in the master prompt, it is out of scope until submission.

- The Debt Fog date input is part of Debt Fog. It is not a new view.
- No new engine after day 2. No refactor after day 4. No LLM calls in the product.
- Day 1 is docs, specs, stubs and failing tests only. Nothing under `src/ui/` except `.gitkeep`.
