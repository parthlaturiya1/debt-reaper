---
inclusion: always
---
# Accessibility

The accessible table view is the canonical interface. Canvas is decoration. Every interactive element is a focusable button with an accessible name. Reduced-motion freezes animation but never removes data.

- Tombstones, debt blocks and the Reaper are `<button>` elements with an accessible name.
- Canvas and WebGL are `aria-hidden="true"`.
- The "Table view" toggle is visible and reachable in one click from every screen.
- Contrast is at least 4.5:1 for text.
- Keyboard path: Tab to tombstone, Enter opens panel, Tab to Cancel, Enter cancels, focus returns to the inscribed tombstone.
- Cancel is announced: "Netflix cancelled. $186 per year saved."
- axe reports 0 violations on every view.
