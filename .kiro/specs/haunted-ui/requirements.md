# Requirements: haunted UI (`src/ui/*`, `src/app/*`)

Numbers come only from the three engines (`.kiro/steering/architecture.md`). Wording rules: `.kiro/steering/legal-safety.md`. Access rules: `.kiro/steering/accessibility.md`. Look: `.kiro/steering/design.md`, `docs/design-direction.md`.

## Graveyard

- R-UI-1: THE Graveyard SHALL draw one tombstone per active subscription as a `<button>` with an accessible name that holds the name, the renewal text and the yearly cost.
- R-UI-2: THE tombstone SHALL show `crackCount` cracks, moss from `mossLevel`, a ghost with opacity from `ghostOpacity` and height from `ghostHeight`, all read from the engine.
- R-UI-3: THE cracks SHALL never cross the name or cost text.
- R-UI-4: THE headline SHALL show the yearly cost of all active ghosts per currency, with no currency conversion.
- R-UI-5: WHEN the user cancels a subscription, THE app SHALL bury its stone, count the headline down by that item's yearly cost, and announce "<name> cancelled. $N per year saved." in a live region.
- R-UI-6: WHEN a stone is cancelled from the keyboard, THE focus SHALL return to the inscribed stone.
- R-UI-7: WHEN the user chooses "Keep, but remind me", THE app SHALL mark the stone and announce it.
- R-UI-8: THE layout SHALL keep every ghost clear of every stone and every other ghost, at stage widths 1280, 1440 and 1920.

## Debt Fog

- R-UI-9: THE Debt Fog SHALL show a time-barred debt as fog, an enforceable debt as solid ground with days left, and an unknown-place debt as "cannot advise".
- R-UI-10: THE fog strength SHALL come from days past the limitation date, and the picture SHALL use the fog wall curve `1 - (1 - strength)^2`.
- R-UI-11: WHEN the user moves the demo date across a debt's expiry, THE block SHALL change from solid ground to fog.
- R-UI-12: WHEN the user opens the Reaper on a time-barred debt, THE Response Card SHALL show the engine's script, the rule label, the source note, the restart warning from rule data, the word UNVERIFIED where the rule has it, and the legal-help line.
- R-UI-13: THE Response Card SHALL offer a copy button that writes the script and confirms it.

## Lantern

- R-UI-14: THE Lantern SHALL be one shared component for both views and SHALL rank subscriptions and debts together with `rankItems`.
- R-UI-15: WHEN the Lantern is on, THE top item SHALL be lit, other items SHALL dim by distance, and the engine's `lanternReason` SHALL be shown in a live region.
- R-UI-16: WHEN the top item is cancelled, THE Lantern SHALL move to the next item.

## Table view

- R-UI-17: THE Table view SHALL list every subscription and debt from the engines and SHALL be reachable in one click from every view.
- R-UI-18: THE Table view SHALL print currency codes and "ended N days ago" for time-barred debts.

## Reveal mode

- R-UI-19: WHEN Reveal mode is on, THE app SHALL show a note beside each visual effect that names its source value and number.
- R-UI-20: EVERY note SHALL map to a row of the mapping table in `.kiro/steering/product.md`, and every effect SHALL have a note.
- R-UI-21: WHEN the user presses `R` outside a text field and without a modifier key, THE app SHALL toggle Reveal mode and announce the count of notes once.

## Opening and tour

- R-UI-22: THE app SHALL play an opening line, then raise the graveyard and count the headline up, and ANY key or click SHALL skip it.
- R-UI-23: THE app SHALL offer "Replay intro".
- R-UI-24: WHEN the user starts "Take the 30-second tour", THE app SHALL show demo data in memory only, caption each step with numbers from the engines, stop on `Esc`, and restore the user's own data afterwards without overwriting storage.

## Haunt yourself, import, export

- R-UI-25: WHEN the user adds a subscription or a debt in the quick-add drawer, THE app SHALL validate every field, show one message per bad field, add nothing on error, and save a good entry on this device.
- R-UI-26: WHEN the user picks a place with no loaded rule, THE debt SHALL show "cannot advise".
- R-UI-27: WHEN the user imports a CSV, THE app SHALL show how many rows were imported and skipped, and SHALL keep the data on this device.
- R-UI-28: WHEN the user chooses "Clear my data", THE app SHALL remove stored data and show the demo again.
- R-UI-29: WHEN the user chooses "Save my graveyard", THE app SHALL draw a PNG with the headline, the date, the tagline and the disclaimer, named `debt-reaper-graveyard-YYYY-MM-DD.png`, and SHALL not upload anything.

## Accessibility and motion

- R-UI-30: THE app SHALL report 0 axe violations on the Graveyard, Debt Fog, Table view, the open panel, the quick-add drawer and the Response Card.
- R-UI-31: THE decorative scenery and fog wipe SHALL be `aria-hidden`, and the Table view SHALL carry every value the pictures show.
- R-UI-32: WHILE the system asks for reduced motion, THE app SHALL turn every animation off, skip the opening, show every data value, and reach the same end state.
- R-UI-33: THE app SHALL animate only `transform`, `opacity` and `stroke-dashoffset`.
- R-UI-34: THE UI and app code SHALL import nothing from `src/engine/internal/`.
- R-UI-35: THE app SHALL set text no smaller than 14 px, except the phone disclaimer bar.

## Legal-safety wording

- R-UI-36: THE app SHALL show a persistent disclaimer on every view: demo-grade rules, not legal advice.
- R-UI-37: THE screen SHALL show a time-barred verdict as "Appears time-barred: a court case to collect this is likely barred. The debt may still exist." and the Table view MAY keep the engine's exact sentence.
- R-UI-38: THE app SHALL NOT write "not legally required to pay" or "you do not have to pay", and SHALL NOT show a double dash in visible text.
- R-UI-39: THE legal-help line SHALL appear only on time-barred debts.
- R-UI-40: THE app SHALL show the payment-restart warning whenever the engine sets `paymentWarning`, and SHALL offer no script then.
- R-UI-41: THE app SHALL keep all debt data on the device (local storage only) and the page's CSP SHALL allow no request to another host.

## Facts and speed

- R-UI-42: THE headline SHALL carry one cited fact with a source link, and the page SHALL make no FTC or click-to-cancel claim.
- R-UI-43: THE first run SHALL play at speed 2x, and the user SHALL be able to switch to 1x.
