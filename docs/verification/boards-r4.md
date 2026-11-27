# Boards after R4: 25 judges + 5-expert panel

Review only. No app code edited, nothing committed. Commit reviewed: `8f97c9a`.

## What I ran and saw

- `npm.cmd run build`: ok (JS 258 kB, 81 kB gzip). `vite preview` on port 4179, then stopped.
- One Playwright chromium run (throwaway script in %TEMP%), twice: normal motion and `reducedMotion: reduce`. Steps: first load, Lantern, select and Cancel Netflix, Debt Fog, select Friend loan, Cross the boundary, Reaper, Response Card, Table view.
- Result: 0 console errors in both runs. Both runs gave the same text and verdicts (Friend loan: "Solid ground" before, "Time-barred: a court case to collect this is likely barred. The debt may still exist." after).
- I looked at the 6 repo screenshots and 8 of my own (graveyard, cancelled, fog, cross, table, both motion modes).
- **Not checked:** frame rate, Lighthouse, a real screen reader, a real phone, the demo video (does not exist yet), Kiro features in the video, legal truth of the statute notes (rules are marked UNVERIFIED in the app). Scores are my judgement from screens, not measured results. Personas are simulated viewpoints, not real people.

What I saw that matters:

1. The app looks calm and consistent. Data is honest: every effect names a value.
2. Graveyard stage fills only the top half of a 900 px screen. Stones overlap (Meal kit box covers Hotstar). Names clip ("Iron Peak ...", "Adobe Cr...").
3. The first view shows no headline number and no story. The Lantern is the best part and it is off at first.
4. Debt Fog is taller than the screen. The Reaper and the Response Card need scrolling. The Lantern button sits on top of the "N d left" labels.
5. Phone: stage is mostly empty on the left, the inscription overflows the stone, the card is far below the fold.
6. Reduced motion keeps all data (same text, same verdicts).
7. Table view is complete and clear. "1 days" and "-2891" days read badly.
8. Response Card for a time-barred debt shows the rule and the statute, not a reminder that a payment or a written reply can restart the clock.

## Averages (25 judges, 1 to 10)

| Impact | Design | Technology + Kiro | Innovation | Presentation / wow | Overall |
|---|---|---|---|---|---|
| 6.4 | 6.8 | 6.5 | 6.4 | 5.9 | 6.4 |

Weak spot: Presentation (5.9). It is fixable before Dec 4. Design is the strongest. No criterion is at 8; I expect 7 to 7.5 if the fixes below land and the video works.

## Board A: 25 judges

| # | Judge | Impact | Design | Tech+Kiro | Innov | Pres | Expected | Disappointed | Fix |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon veteran | 7 | 7 | 8 | 7 | 6 | A finished demo with a clear hook | Great look but first 10 s shows no story, only tombstones | Open on Netflix: lantern, cancel, "$186 escaped" in the first 10 s |
| 2 | AWS/Kiro PM | 6 | 7 | 7 | 6 | 6 | Kiro used deeply: specs, hooks, steering, in the product story | Kiro work is invisible in the app | Show steering file + hook + spec in the video; list Kiro features in the description |
| 3 | Motion designer | 6 | 7 | 7 | 7 | 6 | Motion that tells a story | Ghost drift is subtle; no hero motion when a debt crosses to fog | Make the fog form slowly as the date slider moves (opacity tied to days past expiry) |
| 4 | Typographer | 6 | 8 | 6 | 6 | 6 | Serif title with sober data type | Tombstone names clip ("Iron Peak ...", "Adobe Cr..."); mixed $ and ₹ glyphs unlabeled | Wrap names to 2 lines or use full name in tooltip; print currency code |
| 5 | Game art director | 6 | 7 | 6 | 7 | 6 | A readable scene, depth, silhouette | Stones overlap and hide Hotstar/Spotify text; scene fills only the top 45% of the screen | Space stones on rows so none overlap; let the stage fill the viewport |
| 6 | Screen-reader auditor | 7 | 8 | 8 | 6 | 6 | Real buttons, names, live messages | Could not run a real reader; stage with 10+ buttons has no group summary | Add a one-line summary heading per view (X renew soon, Y unused); test with NVDA |
| 7 | Indian consumer-law lawyer | 6 | 7 | 6 | 6 | 6 | Limitation Act wording, not "you need not pay" | Art. 19 rule is UNVERIFIED and "Sec. 18/19" notes are dense; no mention that India limitation can be revived by acknowledgment in the card itself | Put payment/acknowledgment warning into the Response Card for TIME_BARRED, not only ENFORCEABLE |
| 8 | US FDCPA attorney | 6 | 7 | 6 | 6 | 6 | Care about "do not admit the debt" and validation rights | Card has no line on debt validation or mention that partial payment can revive in some states | Add rule-sourced warning text to the card; keep "UNVERIFIED" visible near the script |
| 9 | Debt-stressed 45-year-old | 8 | 6 | 6 | 6 | 6 | Calm, clear, tells me what to do first | Dark gothic look is scary when I am already scared; fog text is a wall | Lead the Fog panel with one plain sentence and next step; keep legal notes under "Details" |
| 10 | Gen-Z student | 6 | 7 | 6 | 6 | 7 | Fast, funny, shareable | No share moment; ghosts are cute but no humour in copy | Add a data-true share line: "Netflix ghost: 94 days unused, $186/yr" via Copy button |
| 11 | Grandparent | 6 | 5 | 6 | 5 | 5 | Big readable text, clear buttons | Text on stones is small and dim; sideways scroll is hard | Raise stone text contrast and size; make Table view link visible on first screen |
| 12 | Fintech founder | 7 | 6 | 6 | 6 | 6 | A real wedge: one view for subscriptions and old debts | No path to real data except CSV | Say in the pitch: CSV only on purpose, data never leaves device; show CSV import in video |
| 13 | VC | 5 | 6 | 6 | 6 | 5 | Market size and a reason to exist after the contest | One screen of demo data only; no user story with a number | Open with one real total: "$X/yr unused across 3 ghosts" computed from the demo |
| 14 | Security/privacy engineer | 7 | 7 | 8 | 6 | 6 | No network, local-only data | Clipboard + localStorage fine; could not verify no network calls beyond my 0 console errors | Add a visible "0 network requests" proof in video; publish CSP meta |
| 15 | Frontend performance engineer | 6 | 7 | 7 | 6 | 6 | 60 fps, small bundle | JS 81 kB gzip is good; fps and Lighthouse not measured by anyone | Measure fps and Lighthouse once; put numbers in README |
| 16 | Data-viz expert (Tufte) | 7 | 6 | 7 | 7 | 6 | High data-ink, every mark tied to data | Dimmed stones (25%) lose data; sqrt axis is not explained; fog height means "clock span" with no legend | Add a one-line legend per view; keep dimmed stones at readable contrast |
| 17 | Film editor (30-s video) | 6 | 7 | 6 | 7 | 5 | A moment that cuts well | Fog view needs scroll to see Reaper and the card; Response Card sits below the fold | Fit Fog + panel in 900 px; scroll the card into view on open |
| 18 | Halloween/costume fan | 6 | 8 | 6 | 8 | 7 | Haunted, atmospheric, costumed UI | Ghosts and Reaper are tiny; no sound or glow moment | Make Reaper larger and let the fog reach him on Cross the boundary |
| 19 | Gimmick skeptic | 7 | 7 | 7 | 7 | 6 | Gimmick must carry data | Here every effect names a value: good. The lantern line is still hard to read | Label the lantern line "top pick: Netflix" and keep the table link |
| 20 | Non-English speaker | 6 | 6 | 6 | 6 | 6 | Short sentences, symbols | Legal sentences are long; "Time-barred" is an unknown word | Add a 6-word plain gloss under the verdict: "Courts likely will not hear this case" |
| 21 | Mobile-only user | 6 | 5 | 6 | 6 | 5 | Works with one thumb | Graveyard stage mostly empty on phone; stone text overflows the inscription; Lantern button covers content | Fit stones into phone width with 2 rows; shorten inscription to "Cancelled. $186/yr saved." |
| 22 | Teacher | 7 | 7 | 6 | 6 | 6 | Teaches a real idea (limitation, creep) | No short explainer of what time-barred means | One "What is this?" line under the title |
| 23 | Journalist | 7 | 7 | 6 | 7 | 6 | A story hook with numbers | Headline number missing | Add one total line at top: "$X a year in ghosts" (sum of ghost-strength items) |
| 24 | Past Kiroween winner | 6 | 7 | 7 | 7 | 6 | Memorable single image | Looks good, not yet unforgettable; Reaper is secondary | Make "Cross the boundary" the hero: fog rolls in, Reaper steps, card appears |
| 25 | Judge with 200 entries today | 6 | 7 | 6 | 6 | 5 | Understand in 30 s | Subtitle does not say who it is for or what it does | Subtitle: "See what you pay for and owe, as a graveyard"; keep tagline |


## Board B: panel debate (design, engineering, legal, accessibility, story)

- **Design lead:** The scene is the product, and it uses half the screen. Overlap and clipped names are the first thing a judge sees. Fill the stage, stop overlaps. Keep the palette. Agreed.
- **Engineering lead:** Do not add features. Layout changes (stage height, stone rows, scroll-into-view) are CSS and one position function. No engine edits. Measure fps and Lighthouse once, because three judges asked and nobody has numbers. Agreed.
- **Legal:** The wording is right. Two gaps: the Response Card never says a payment or written reply can restart the clock for a time-barred debt, and the rules are UNVERIFIED. Do not weaken "The debt may still exist." Any new warning text must come from the rule, not the UI (steering). If the rule has no such text, add it to the rule data, not the engine logic. Debate: Story wanted a funnier script. Legal refused any change to the script text. Agreed: humour only in UI chrome, never in the script or verdict.
- **Accessibility:** Reduced motion keeps data: good. Need a group summary per view, readable contrast on dimmed stones (25% opacity can fail contrast; axe passed only on the default state), and the card must receive focus when it opens (it does). Phone: sideways scroll for 10 buttons is hard. Agreed to a summary line and a contrast floor.
- **Story/demo director:** A judge decides in 10 s. Today the first 10 s show a pretty graveyard and no point. The wow is already in the app: cancel Netflix, then cross the boundary. Cut the video around those two. The Response Card must be on screen without scrolling. Agreed: first-view headline number plus the two hero moments.
- **Disagreement left open:** Design wanted Reaper larger; Engineering said it risks the 55 fps bar. Agreed: scale the static size, not the animation.

## Ranked must-fix list (max 12)

Rule check column: V = new view, D = decoration without data, M = reduced-motion data, L = legal wording, E = new engine. "none" = breaks nothing.

| # | What | Why it raises the score | Effort | Files | Breaks a rule? |
|---|---|---|---|---|---|
| 1 | Fit Debt Fog and its panel in one 900 px screen. Scroll the Response Card into view when it opens. Move the Lantern button off the columns. | Presentation and Design. The video can show Reaper and card in one shot. Film editor, fan and veteran all hit this. | M | `src/ui/FogView.tsx`, `src/ui/styles/*`, `src/ui/ResponseCard.tsx` | none |
| 2 | Graveyard: fill the stage height and lay stones on rows so none overlap. Show full names (wrap to 2 lines). | Design and Presentation. Fixes clipped and hidden stones. | M | `src/ui/GraveyardView.tsx`, `src/ui/Tombstone.tsx`, styles | none (x stays the renewal date) |
| 3 | One headline line at the top of Graveyard: "$X a year in ghosts" (sum of annual cost for items with ghost strength above 0). | Impact and Pres. Journalist, VC, 200-entries judge want a number in 3 s. | S | `src/ui/GraveyardView.tsx` (sum of existing values) | D: ok, it names data. E: no, it is a sum, not an engine. Mark in product.md. |
| 4 | Subtitle in plain words: who it is for and what it does. | The 30-second test the organiser set. | S | `src/app/App.tsx` | none |
| 5 | Phone: fit stones to width (2 rows), shorten inscription, keep the Lantern button clear of content. | Design for mobile-only, Gen-Z, grandparent judges. | M | `GraveyardView.tsx`, `Tombstone.tsx`, styles | none |
| 6 | Fog panel: lead with one plain sentence ("Courts likely will not hear this case. The debt may still exist.") and put the long source note under a "Details" toggle that is open for the first-time legal reader. | Debt-stressed, non-English, teacher judges. Less wall of text. | S | `src/ui/FogView.tsx` | L: keep the exact steering sentence visible; add the gloss next to it, never replace it |
| 7 | Contrast floor for dimmed stones (raise from 25%) and re-run axe with the Lantern on. | Accessibility and Tufte: dimmed stones lose data. | S | styles, `e2e/demo.spec.ts` | D: ok (still rank-driven) |
| 8 | A per-view summary line for screen readers and a short legend for the sqrt axis and fog height. | Accessibility and data-viz scores. | S | views, styles | D: legend names data; no new view |
| 9 | Legal: ask whether the Response Card for TIME_BARRED should show the rule's payment/acknowledgment warning. If the rule text exists, show it. Keep UNVERIFIED next to the script. | Both lawyers. Credibility. | S | `ResponseCard.tsx`, rule data `src/data/*` | L: text must come from the rule. May need a data field, not a new engine. Legal to sign off. |
| 10 | Make fog form with the slider and "Cross the boundary": tie fog opacity ramp to days past expiry, and make the Reaper larger (static size). | Wow. The hero moment of the video. | M | `FogView.tsx`, styles | D: ok if opacity is tied to days past expiry. M: end state must still hold. |
| 11 | Measure frame rate and Lighthouse once and put numbers in README and `r5` report. | Technology score and honesty. Nobody has measured. | S | `docs/verification/*` | none |
| 12 | Video: open on cancel Netflix and Cross the boundary, show a steering file, a hook and a spec, name Kiro features in the description. | Technology+Kiro and Presentation. Organiser rule. | M | video, `README.md` | none |

Small polish (not ranked): "1 days" to "1 day"; "-2891" to "ended 2891 days ago"; print currency code next to the amount ($ and â‚¹ appear in one list with no conversion).

## Three wow moments (data-true, inside existing views)

1. **Cancel Netflix.** Lantern points to Netflix (94 days unused, renews in 2 days, $186). Cancel. The ghost sinks, the stone gets "Cancelled 2026-12-01 - $186/yr escaped", the lantern moves to the Meal kit box. Every step uses a real value.
2. **Cross the boundary.** On the Friend loan the ground becomes fog on the exact day the limitation ends (2026-12-15). The Reaper stands on that line. Open the card: the script names the statute and does not admit the debt.
3. **The same lantern in both worlds.** A subscription and a debt are ranked on one list (the Lantern jumps from Graveyard to Fog). One idea: "everything you owe attention to, in one order."

## Limits of this review

Scores come from a simulated panel reading screens and one scripted click-through. No real users, no screen reader, no fps or Lighthouse, no video, no legal check of the statutes. The averages are for ranking fixes, not a prediction of the contest result.

