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
| Headline "$X a year in ghosts" | total yearly cost of ghosts | sum of annual_cost where ghost opacity > 0, per currency, no conversion | formulas 2.4, 2.1 (sum only) |
| Lantern light on nearby stones | priority and distance | priority_score sets the radius; light = 1 - distance / radius; floor opacity 0.6 | formulas 2.10, 3.4 |
| Fog strength on a debt (opacity and roll-in) | days past the limitation date | -days_remaining: 0.5 on the first barred day, 1.0 after 30 days; 0 on solid ground. The strength value and this formula are unchanged. Fog opacity on screen follows the fog wall curve: opacity = 1 - (1 - strength)^2 (F2, lead ruling), so +10 d past (strength 0.67) shows 0.89 and a fully barred debt (1.00) is solid | formulas 3.1 |
| Reaper size (static) | none, emphasis only | same boundary as Reaper position; size is fixed and never animated | static |
| Response Card restart warning | restart risk | JurisdictionRule.restartWarning (rule data, shown for TIME_BARRED) | rule data |
| Currency code beside amounts | which currency the number is in | Money.currency | text only |
| Reveal annotation (overlay) | the source value and number of one effect, as text | the same value as the effect it labels (days_until_renewal, annual_cost, days_since_last_use, priority_score, days past the limitation date, limitation expiry date) | text only; shown only while "Reveal the data" is on (button or key R); never a new view. F2: in the Graveyard the notes of one stone stack in a column above it (the row step grows to make room); the fog note also names the fog opacity from the wall curve |
| Cited fact line (under the headline) | none: one sourced fact for context | docs/research/impact.md fact 1, status VERIFIED there: C+R Research 2022, 1,000 US consumers, $86 guessed vs $219 itemised; a "source" link opens that page | text only; never a claim about law or our users |
| Legal-help line (time-barred side panel) | none: rule-data text | `LEGAL_HELP_LINE` in `src/engine/rules.ts` ("Get free legal help before you reply."); no organisation is named | rule data |
| Quick-add drawer (Haunt yourself) | none: a form, not an effect | the typed values only, checked in `src/app/haunt.ts` and passed to the engines unchanged; a debt with no loaded rule gets verdict UNKNOWN ("cannot advise") | text only; never a new view |
| Saved picture (Save my graveyard, PNG) | the same numbers as the screen | headline sum, annual_cost per stone, ghost opacity and height, renewal-date position (`subVMs`, `placeStones`, `ghostTotals`); drawn locally to a canvas, no network | static picture; file name `debt-reaper-graveyard-YYYY-MM-DD.png` |
| Judge tour caption and end card | the real numbers of the step it names | headline sum before and after the cancel, top Lantern reason, count of time-barred debts, days left and days past at the crossing (all from the engines on the demo data) | text only; plays the existing effects, adds none; end card text is the tagline |
| Ghost-to-stone line (only when a ghost is lifted clear of a stone above) | which stone owns this ghost | the same stone's own unused days (days_since_last_use) and paid-this-cycle height, nothing new; line length is layout only | static, thin dashed line; also drawn in the saved picture |
| Static scenery (moon, hills, dead trees) | none: static background | none | static, never animated |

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
| Fog roll-in (Cross the boundary) | the debt just became time-barred | days past limitation date | fog slides over the block once and the Response Card opens; end state = fog strength row |
| Fog sweep across the stage | the crossing moment | fog strength of the selected debt | plays once for about 1 s after Cross the boundary; opacity = fog strength |
| Ghost motes (3 small wisps per ghost) | how long unused | days_since_last_use | opacity = ghost opacity; no ghost, no motes |
| Camera parallax (pointer) | stone row depth (renewal-date packing) | lane index | moves layers by depth only; no data value changes with the pointer; off under reduced motion |
| Opening: stones rise in order | renewal order | days_until_renewal | stone n rises after stone n-1; skipped under reduced motion |
| Opening: headline count-up | total yearly cost of ghosts | headline sum | counts 0 to the real value once; skipped under reduced motion |
| Headline count-down (cancel) | money that escaped | cancelled item's annual cost | headline falls from the old sum to the new sum in about 0.8 s; instant under reduced motion; the lantern re-points to the next ranked item |
| Crossing before/after wipe (Cross the boundary) | the same debt on day 0 and now | days past the limitation date (before: days left on the start date; after: days past) | the day-0 ground state is swept away by a gold line to show the fog for about 1 s; one large banner over the stage states both numbers ("Before 14 days left to After 10 days past", F2) for about 1 s at 2x; skipped under reduced motion |
| Ghost rises past a stone above it | no new meaning | none (layout only) | only moves a ghost up so it does not cover another stone's name or touch another ghost (F2: `src/ui/layout.ts`); the row step is the largest that fits the stage, so the rows fill it |
| Reveal annotations draw in (Reveal mode) | the same source value as the effect they label | each note's own row (see Reveal annotation) | thin gold leader line and tag draw in one after another (about 90 ms apart); instant under reduced motion; the notes stay |
| New stone rises (Haunt yourself) | the new item's renewal date | days_until_renewal of the added subscription; same rise as an opening stone, plays once on add | skipped under reduced motion; ghost, headline and Lantern rank follow the existing rows |
| Tour step changes (caption fade, end card fade-in) | none: story order only | the step's own captioned number | skipped under reduced motion; reduced motion plays stepped slides with a Next button || Copy this line (headline button) | the headline sum as text | headline sum | copies "$654 USD a year in ghosts"; no network |
| Raised ghost names its stone (F4) | the stone under it | stone name, unused days | a ghost lifted over another row shows its stone's name above "unused Nd"; no motion |
| Fog for a debt older than the scale (F4) | the same fog as any time-barred debt | days past the limitation date (fog strength) | block drawn clipped at the top edge down to the Reaper, with the "earlier than the scale" chip; no motion |
| Tour end card facts and open drawer (F4) | measured proof numbers | numbers generated at build time from the latest docs/verification reports (scripts/gen-proof.mjs to src/app/proof.generated.json) | fade-in with the end line on a solid panel; the Haunt yourself drawer stays closed behind it and opens on Done; skipped under reduced motion |

Reduced motion freezes every row above. The final state still renders: opacity, height, cracks, fog and inscription keep their values.
