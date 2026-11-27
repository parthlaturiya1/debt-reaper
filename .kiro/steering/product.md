---
inclusion: always
---
# Product

The Debt Reaper renders real financial facts as a graveyard. No decoration without data. Every effect must name its source value. The app is a demo, not legal advice; every legal verdict shows its rule and source.

## Mapping table (the contract)

Any effect not on this table is a bug. No row, no merge. Formulas: `docs/formulas.md`.

| Visual | Encodes | Source value | Formula |
|---|---|---|---|
| Tombstone cracks | proximity to next renewal | days_until_renewal (more cracks = closer) | formulas 2.8 |
| Tombstone moss | annual cost burden | annual_cost (fixed reference, not list total) | formulas 2.9 |
| Ghost opacity | unused duration | days_since_last_use (60+ starts a ghost; linear to 365) | formulas 2.4 |
| Ghost height above ground | sunk cost paid this cycle | prorated_paid_this_cycle | formulas 2.5, 2.6 |
| Fog on a debt | legal enforceability | is_time_barred (fog = likely barred in court) | formulas 3.1 |
| Solid ground | enforceable debt | !is_time_barred | formulas 3.1 |
| Reaper position | the legal boundary | exactly at limitation expiry date on timeline | formulas 3.1 |
| Lantern glow radius | priority | priority_score | formulas 2.10, 3.4 |
| Inscription text | cancelled record | cancelled_at + saved_amount | text only |

### Motion rows (every animation names its data value)

| Motion | Encodes | Source value | Rule |
|---|---|---|---|
| Ghost drift (slow bob and sway) | how long unused | days_since_last_use | amplitude and speed scale with ghost opacity; opacity 0 = no motion |
| Fog flow (slow horizontal drift) | the debt is time-barred | is_time_barred | runs only on fog; solid ground is still |
| Lantern glow pulse | urgency of the top item | priority_score | glow radius = priority; pulse is slow and small |
| Tombstone crack reveal | renewal is near | days_until_renewal | cracks draw in once on first view; final count = formulas 2.8 |
| Cancel burial | the subscription was cancelled | cancelled_at | ghost sinks into the ground, then inscription fades in |
| Reaper settle | the legal boundary | limitation expiry date | Reaper slides to the expiry mark once when a debt is selected |
| Date scrub (Debt Fog) | the chosen "today" | AppState.today | fog and ground change at the boundary date |

Reduced motion freezes every row above. The final state still renders: opacity, height, cracks, fog and inscription keep their values.
