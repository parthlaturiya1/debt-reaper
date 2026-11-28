# MASTER PROMPT -- The Debt Reaper (owner's brief, verbatim in substance; this file is the contract)

## 1. Identity
Name: The Debt Reaper. Tagline: "Every ghost is a real financial fact."
One-liner: A haunted visualization of subscription creep and time-barred debt collection, where every visual effect is a direct, tested rendering of a real number.
Category: Costume Contest (primary); also Best Student Project, Best Demo.
Form: One polished single-page web app, three views driven by one shared deterministic engine (plus accessible Table view).
Constraint: Solo build, 6 days, ~10 Kiro credits, tight laptop memory, no external users, no paid APIs, no bank integrations.

## 2. Problem
Trap 1 -- Subscription creep: free trials convert silently, annual plans auto-renew, households cannot name total recurring spend.
Trap 2 -- Time-barred debt: in most jurisdictions a debt becomes unenforceable after a limitation period (India: 3 years for simple contract money, Limitation Act 1963; many US states 3-6 years). Collectors still pursue; in several jurisdictions a small payment can RESTART the clock.
Frame: the user is haunted by money they cannot see; the app makes it visible, then hands them the sentence that ends the haunting.
Scope honesty: demo-grade ruleset, NOT a legal service. Persistent visible disclaimer; show the rule and source for every verdict. Never tell a user to ignore a debt without showing the rule that produced the verdict.

## 3. Core design rule (steering, day one)
NO DECORATION WITHOUT DATA. Every visual effect names the single data value it renders. If it cannot, it does not ship.
Mapping table (the contract):
| Visual | Encodes | Source value |
| Tombstone cracks | proximity to next renewal | days_until_renewal (more cracks = closer) |
| Tombstone moss | annual cost burden | annual_cost (normalized to user's total) |
| Ghost opacity | unused duration | days_since_last_use (60+ starts a ghost; scales to 365) |
| Ghost height above ground | sunk cost paid this cycle | prorated_paid_this_cycle |
| Fog on a debt | legal enforceability | is_time_barred (fog = unenforceable) |
| Solid ground | enforceable debt | !is_time_barred |
| Reaper position | the legal boundary | exactly at limitation expiry date on timeline |
| Lantern glow radius | priority | priority_score |
| Inscription text | cancelled record | cancelled_at + saved_amount |
Any effect not on this table is a bug.

## 4. Views
4.1 Graveyard of Subscriptions: dark wide canvas; each active subscription is a tombstone on a horizontal time axis (left = today, right = furthest renewal). Tombstones are keyboard-focusable BUTTONS. Click opens side panel: name, cost, cycle, next renewal, days since last use, annual cost, actions Cancel and "Keep, but remind me". Cancel does not delete: ghost is buried, tombstone stays with inscription "Cancelled 2026-12-03 -- $186/yr escaped". Ghost rises when days_since_last_use >= 60 (opacity/height per table). Lantern bottom-right: button "What should I deal with first?" dims everything except the top-priority item, draws a line to it, one-sentence reason: "Unused 94 days, renews in 2 days, $186/yr."
4.2 Debt Fog: vertical timeline of debts; block from last_activity_date to limitation_expiry_date. If today > expiry: block renders as FOG the cursor passes through (no hover-trap, no blocking modal), label "Time-barred in [jurisdiction]. You are not legally required to pay this." Else solid ground with days remaining. Reaper stands exactly at expiry boundary of selected debt. Clicking Reaper opens Response Card: short copyable script ("This debt is time-barred under [statute]. Please cease contact."), one-line explanation, link to rule entry. Within 30 days of expiry: warning "Do not make a partial payment without reading this first -- in some jurisdictions a payment can restart the limitation clock."
4.3 Lantern (unified priority): ranked list merging both domains. Subscription priority = annual_cost_normalized x (days_since_last_use/60) x urgency_multiplier. Debt priority = amount_normalized x risk_weight x proximity_to_expiry_multiplier. urgency_multiplier high when renewal within 3 days. risk_weight higher for enforceable than time-barred. Pure function with property tests. Same component as 4.1's Lantern, reused, NOT a fourth screen.

## 5. Engines (pure TS in src/engine/, no React/DOM/fetch, run headless under Vitest)
5.1 src/engine/renewal.ts
```ts
export type Cycle = 'weekly' | 'monthly' | 'quarterly' | 'yearly';
export interface Subscription { id: string; name: string; amount: number /* minor units, integer */; cycle: Cycle; nextRenewal: string /* ISO */; lastUsed: string | null /* null = never */; }
export function annualCost(s: Subscription): number;
export function daysUntilRenewal(s: Subscription, today: Date): number;
export function daysSinceLastUse(s: Subscription, today: Date): number;
export function ghostOpacity(s: Subscription, today: Date): number; // 0..1, 0 if <60 days
export function ghostHeight(s: Subscription, today: Date): number;  // 0..1
```
Invariants: monthly $10 => annualCost exactly 12000 minor units; weekly x52, quarterly x4, yearly x1. annualCost monotonic non-decreasing in amount. ghostOpacity 0 for <60 days, 1 for >=365, strictly increasing between. daysUntilRenewal never negative for future renewal and handles month-end (Jan 31 -> Feb 28/29). Sum of annualCost order-independent.

5.2 src/engine/limitation.ts
```ts
export interface JurisdictionRule { id: string; label: string; years: number; paymentRestartsClock: boolean; sourceNote: string; }
export interface Debt { id: string; label: string; amount: number; lastActivity: string /* last payment OR written acknowledgement */; jurisdiction: string /* rule id */; }
export type Verdict = 'ENFORCEABLE' | 'TIME_BARRED';
export interface LimitationResult { verdict: Verdict; expiryDate: string; daysRemaining: number /* negative if expired */; rule: JurisdictionRule; paymentWarning: boolean /* within 30 days of expiry AND rule.paymentRestartsClock */; }
export function evaluateDebt(d: Debt, today: Date, rules: JurisdictionRule[]): LimitationResult;
```
Ruleset (small, honest, cited): IN-1963-SIMPLE-CONTRACT (India, Limitation Act 1963, 3 yrs, paymentRestartsClock true); two or three US state entries with differing years, labelled illustrative, cited to state statute; a DEFAULT entry returning UNKNOWN handling -- never guess. Missing jurisdiction shows "No rule loaded for this jurisdiction -- this app cannot advise you."
Invariants: expiryDate = lastActivity + years (leap years right). Verdict flips exactly once, at the millisecond boundary between today <= expiryDate and today > expiryDate. daysRemaining sign consistent with verdict across a swept range. paymentWarning true only when 0 < daysRemaining <= 30 AND paymentRestartsClock. Unknown jurisdiction never returns ENFORCEABLE.

5.3 src/engine/priority.ts: pure functions, stable total ordering. No ties unordered (tie-break by id); adding an item never changes relative order of existing items.

## 6. Test plan (the product)
6.1 Unit: one test file per engine function; 60-80 unit tests across engines.
6.2 Property (fast-check + Vitest): annualization linear in amount; ghost opacity monotonic in daysSinceLastUse; limitation verdict monotonic in lastActivity (later activity never makes a debt MORE time-barred); priority is total order stable under append; JSON round-trip preserves engine outputs.
6.3 Accessibility: axe-core on all three views in CI, zero violations. Every tombstone, debt block and the Reaper is a <button> with accessible name. Keyboard path: Tab to tombstone -> Enter opens panel -> Tab to Cancel -> Enter cancels -> focus returns to the (now inscribed) tombstone. Canvas/WebGL decorative only (aria-hidden="true"); accessible table view is source of truth, reachable via visible "Table view" toggle. Contrast >= 4.5:1. prefers-reduced-motion: reduce freezes ghost/fog animation; opacity values still render. Screen-reader announcement on cancel: "Netflix cancelled. $186 per year saved."
6.4 One e2e (Playwright): load demo data -> Lantern -> cancel highest-priority subscription -> inscription appears -> switch to Debt Fog -> select a time-barred debt -> Reaper panel shows statute and copyable script.

## 7. .kiro/steering/ (five files)
product.md: "The Debt Reaper renders real financial facts as a graveyard. No decoration without data. Every effect must name its source value. The app is a demo, not legal advice; every legal verdict shows its rule and source."
architecture.md: "Three pure engines in src/engine/ are the source of truth. UI reads from them and never re-implements their logic. No engine function may import React, DOM types, or perform I/O. If a rule lives in the UI, it is a bug."
accessibility.md: "The accessible table view is the canonical interface. Canvas is decoration. Every interactive element is a focusable button with an accessible name. Reduced-motion freezes animation but never removes data."
legal-safety.md: "Never render a TIME_BARRED verdict without displaying rule.label and rule.sourceNote. Never display advice for a jurisdiction with no loaded rule; show 'cannot advise' instead. Always show the payment-restart warning when paymentWarning is true. Never store or transmit user debt data off-device."
scope-guard.md: "No bank integrations. No Plaid, no OAuth to financial institutions, no scraping. Data is entered manually or imported from CSV. No new views beyond Graveyard, Debt Fog, Lantern, and Table. If a feature is not in the master prompt, it is out of scope until submission."

## 8. .kiro/hooks/
pre-save-engine.md: on save in src/engine/**, run `vitest run src/engine`.
pre-save-ui.md: on save in src/ui/**, run `vitest run` plus the axe check.
pre-commit.md: block commit if any engine test fails, axe reports a violation, or a file under src/ui/ imports from src/engine/internal/.
decoration-audit.md: checklist hook: every new visual effect needs a row in the mapping table in product.md with its source value. No row, no merge.

## 9. Tech stack
Vite + React + TypeScript (no server). Vitest + fast-check. Playwright (one e2e). @axe-core/playwright. Rendering: CSS + SVG for tombstones and fog; Three.js ONLY for ghost layer and only if day 3 goes well; demo must not depend on WebGL. Persistence: localStorage; CSV import via plain <input type="file"> with a ~30-line parser. No backend, no API keys, no external calls. Seed data: demo-data.csv with 9 subscriptions and 5 debts spanning all verdict states.

## 10. 30-second demo (owner films it)
0-3s dark screen, line "You are being haunted by money you cannot see." 3-8s Graveyard, one tombstone "Netflix -- renews in 2 days -- $186/yr", ghost rises, opacity tied to on-screen number "unused 94 days". 8-13s press Lantern: all dims except that tombstone, one-sentence reason. 13-17s Cancel: ghost buried, inscription "$186/yr escaped", Lantern re-points. 17-24s Debt Fog: solid ground becomes fog as date crosses boundary, Reaper on the line. 24-29s click Reaper: response card with statute, source note, copyable script, payment-restart warning visible. 29-30s title card "Every ghost is a real financial fact." + repo URL. The demo must run with pre-loaded data; no live typing.

## 11. Build order (do not reorder)
Day 1 specs only, no UI (EARS-style requirements in .kiro/specs/, five steering files, mapping table, test invariants as FAILING tests; touching src/ui/ = failed day 1). Day 2 engines green. Day 3 Graveyard accessible-first: table view first, then SVG tombstones from same data, then ghost layer, run axe, fix before fog. Day 4 Debt Fog + Reaper + Lantern, then the single Playwright flow. Day 5 film (owner). Day 6 submit: README (problem, mapping table, Kiro artifacts specs/steering/hooks, test counts, disclaimer, licence, "Kiro features used"), Kiro in Built With, no API keys, public repo, OSI licence. Deadline Fri Dec 4 2:00 PM PT / Sat Dec 5 3:30 AM IST; submit Thursday.

## 12. Submission checklist
Public repo, MIT/Apache-2.0, no keys/.env; .kiro/specs, steering, hooks committed; README names Kiro features; persistent visible disclaimer; accessible table view reachable in one click from every screen.

## 13. Non-goals (refuse)
No bank integration, accounts, cloud sync, mobile app, LLM calls in product, fourth view, new engine after day 2, refactor after day 4, new idea after day 1.
