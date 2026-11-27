# Review 1 after R4b: 25 judges + 5-expert panel

Review only. No app code edited, nothing committed. Commit reviewed: `69548ec`.

## What I ran and saw

- `npm.cmd run build` ok (JS 266 kB, 83 kB gzip). `vite preview` on port 4179, stopped after. One chromium, two runs (normal motion, reduced motion) plus one 390x844 run. Script and extra shots are in the TEMP folder `rb1` (not in the repo).
- Normal and reduced: **0 console errors, 0 requests to other hosts.** Reduced motion skips the intro, has no Replay button, and keeps the same headline and verdict text.
- Intro (normal motion): line "You are being haunted by money you cannot see." with "Press any key to skip". By about 4.7 s the graveyard and the $654 USD a year in ghosts + INR 1996 headline are shown. Strong open.
- I looked at the 8 desktop shots in `docs/screenshots` (intro, graveyard, lantern, cancelled, fog before/after, card, table) and my 3 own shots (intro at 4.7 s, phone graveyard, phone fog).

Good now: headline, plain subtitle, lantern light with a ranked list, Cancel Netflix drops the headline from $654 to $468 and the stone reads "Cancelled, $186/yr escaped". Cross the boundary: fog on the Friend loan, bigger Reaper, the Response Card opens in the same 1440x900 frame, with "UNVERIFIED" box, the exact steering sentence, the plain gloss and the restart warning. Table is complete ("ended N days ago", "1 day").

Still wrong (seen on screen):

1. Graveyard: top 40% of the stage is empty sky. The ghost of Meal kit sits on the Hotstar name and its tag ("unused 100d") cuts the word Hotstar. Iron Peak is half behind Netflix. Names still clip ("Iron Peak Gym,...", "Adobe Creative...").
2. Debt Fog (desktop): the page is scrolled about 25 px, so the title is cut at the top. The moon sits over the "Clinic bill" text. The tag "earlier than the scale" overlaps the Old store card text. The year label "2027" is clipped under the demo-date line. A large empty band sits under the fog stage. In the "after" shot the bottom caption runs under the footer.
3. Debt Fog (phone): **the page is about 1946 px wide at 390 px.** That is sideways scroll, and the 5 columns are cut off. The Graveyard on phone has no overflow but has large empty bands between rows.
4. The hero moment is weak on the first barred day: fog is thin (strength 0.5, one day past). The "after" shot shows a pale smear, not a clear wall of fog.
5. Table: the Netflix status reads "Cancelled 2026-12-01 - - $186/yr escaped" (double dash).
6. Lantern list panel covers the moon and the top right of the stage (fine, but it overlaps the stage frame).

## Averages (25 judges, 1 to 10)

| | Impact | Design | Tech+Kiro | Innovation | Presentation/wow | Overall |
|---|---|---|---|---|---|---|
| R4 (boards-r4.md) | 6.4 | 6.8 | 6.5 | 6.4 | 5.9 | 6.4 |
| Now (R4b) | 6.52 | 7.32 | 6.68 | 6.4 | 7.08 | 6.8 |

Scores are my judgement from screens, not measurements. Presentation moved most. No criterion is at 8 yet. Honest ceiling with the fixes below and a good video: about 7.5 to 8 on Design and Presentation, 7 on the rest. Impact and Innovation need proof I cannot add.

## Board A: 25 judges (same identities as R4)

| # | Judge | Impact | Design | Tech+Kiro | Innov | Pres | Avg | Improved vs R4 | Still disappoints | Fix |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon veteran | 7 | 8 | 8 | 7 | 8 | 7.6 | Intro line + $654 headline hook in 5 s; Cross the boundary lands | Still no Kiro story on screen; ghost over Hotstar text | Add a one-line "Built with Kiro: 6 steering files, 1 hook, specs" in the footer |
| 2 | AWS/Kiro PM | 6 | 8 | 7 | 7 | 7 | 7 | Mapping table + tests visible in repo; 210 tests, axe 0 | Kiro use is invisible in the app and the video does not exist | Footer link or Replay-style "How it was built" line only if data-true; else show in video |
| 3 | Motion designer | 6 | 8 | 7 | 7 | 7 | 7 | Fog roll-in and sweep tied to days past limit; 60 fps measured | On the first barred day fog is thin, so the hero moment looks weak | Make Cross the boundary land on day +10 (or show fog at 0.5 clearly) so the frame reads as fog |
| 4 | Typographer | 6 | 8 | 6 | 6 | 7 | 6.6 | Cormorant headline and count-up numbers look good | Names still clip: "Iron Peak Gym,..." "Adobe Creative..."; "unused 100d" tag cuts the Hotstar name | Give stones wider faces or 3-line names; put ghost tag beside, not over, the name |
| 5 | Game art director | 6 | 7 | 6 | 7 | 7 | 6.6 | Rows and parallax add depth; lantern light is lovely | Top 40% of stage is empty sky; ghost still sits on Hotstar text; Iron Peak hides behind Netflix | Lower the ground so rows use the height; offset ghost x away from face text |
| 6 | Screen-reader auditor | 7 | 8 | 8 | 6 | 7 | 7.2 | Summary headings, legend, label-in-name, focus to card | No real reader test; phone Fog stage is wider than the screen | Run NVDA once and say so; fix the overflow |
| 7 | India consumer-law lawyer | 7 | 7 | 7 | 6 | 7 | 6.8 | Restart warning now in card; UNVERIFIED box next to script; sentence exact | Rule still UNVERIFIED; "In plain words" gloss is fine but not a legal check | Keep UNVERIFIED; add "ask a lawyer" line inside the card |
| 8 | US FDCPA attorney | 7 | 7 | 7 | 6 | 7 | 6.8 | Script does not admit debt; warning shown | No validation-rights line; California rule is for card only | Optional rule-data line "You can ask for written proof of the debt" only if sourced |
| 9 | Debt-stressed 45-year-old | 8 | 7 | 7 | 6 | 7 | 7 | Plain sentence first; details folded; calm text | Dark look still heavy; the fog column text is dense (4 columns of statute names) | Show only the verdict word in columns; statute name only on select |
| 10 | Gen-Z student | 6 | 7 | 6 | 6 | 7 | 6.4 | Intro line is shareable; ghosts are cute | No share moment | Copy a data-true line: "$654/yr in ghosts" (button in headline) |
| 11 | Grandparent | 6 | 6 | 6 | 5 | 6 | 5.8 | Headline is big and clear | Stone text small and small labels (USD) tiny; Table link at top right only | Raise stone font to 15-16 and the legend to 16 |
| 12 | Fintech founder | 7 | 7 | 6 | 6 | 7 | 6.6 | One screen for subscriptions and debts; CSV import | No path to live data (by design) | Say in pitch: local-only by design; show CSV in video |
| 13 | VC | 6 | 7 | 6 | 6 | 7 | 6.4 | Headline number gives a hook | No user or market proof | One slide of honest limits; do not fake users |
| 14 | Security/privacy engineer | 7 | 7 | 8 | 6 | 7 | 7 | 0 foreign requests in my run; footer says data stays on device | CSP not seen | Add a CSP meta tag (S) |
| 15 | Frontend performance engineer | 6 | 7 | 8 | 6 | 7 | 6.8 | 60 fps and Lighthouse 94-96 reported; 83 kB gzip | I did not re-measure fps or Lighthouse | State numbers + machine in README |
| 16 | Data-viz expert (Tufte) | 7 | 7 | 7 | 7 | 7 | 7 | Legend lines; floor 0.6 keeps dim stones readable; every effect names data | Fog stage: "earlier than the scale" tag overlaps the Old store card text; moon overlaps "Clinic bill" | Remove the moon in Fog view; move the scale tag |
| 17 | Film editor (30-s video) | 6 | 8 | 6 | 7 | 8 | 7 | Fog + card fit one 1440x900 frame; Cancel Netflix drops headline $654 -> $468 | Page is scrolled ~25 px so the title is clipped in Fog and Cancel shots; bottom caption collides with footer | Reset scroll on view switch; add bottom padding |
| 18 | Halloween/costume fan | 6 | 8 | 7 | 8 | 8 | 7.4 | Opening line, moon, Reaper bigger, fog sweep | Reaper still small vs stage; no sound (optional) | Larger Reaper cloak shadow or scythe glint tied to boundary |
| 19 | Gimmick skeptic | 7 | 8 | 7 | 7 | 7 | 7.2 | 13 mapping rows; nothing without a value | Moon and trees are static scenery, not data (allowed, labelled) | Keep; do not add more scenery |
| 20 | Non-English speaker | 7 | 7 | 6 | 6 | 7 | 6.6 | "In plain words" line helps | Phrases like "restart the limitation clock" are hard | Short gloss: "Paying can start the clock again" |
| 21 | Mobile-only user | 6 | 6 | 6 | 6 | 5 | 5.8 | Graveyard 3-column grid works; no overflow in Graveyard | Debt Fog page is about 1946 px wide at 390 px (sideways scroll); stage has big empty bands; footer covers rows | Make Fog stage fit width (5 columns -> scroll inside stage or 2 rows) |
| 22 | Teacher | 7 | 7 | 6 | 6 | 7 | 6.6 | Legend and plain gloss teach the idea | Still no "what is time-barred" one-liner | Add one line under verdict (rule data) |
| 23 | Journalist | 7 | 7 | 6 | 7 | 8 | 7 | "$654 a year in ghosts" is the story | Mixed currency shown without totals is fine but long | Keep; lead the video with it |
| 24 | Past Kiroween winner | 6 | 8 | 7 | 7 | 7 | 7 | Cross the boundary is a real hero moment | Not one unforgettable image yet; Graveyard frame is busy | Frame the video on the crossing (before/after side by side) |
| 25 | Judge with 200 entries | 6 | 8 | 6 | 6 | 8 | 6.8 | Subtitle + headline = understood in 10 s | Technology depth not visible in 30 s | Put "210 tests, 0 network, 60 fps" in the first video caption |

## Board B: panel debate

- **Design:** The scene now has a story, but the stage wastes its top 40% and the ghost tag collides with names. Fix layout first. The moon in Debt Fog covers data text. Remove it there.
- **Engineering:** Do not add features. Overlap and width are CSS and position math. The phone overflow in Debt Fog is a real bug (scrollWidth > viewport). Fix it before the video. Scroll reset on view switch is one line.
- **Legal:** Better. The restart warning and the UNVERIFIED box are in. Keep the exact sentence. A "ask a lawyer" line is fine if it lives in rule data. The plain gloss must never replace the sentence. Humour stays out of verdicts.
- **Accessibility:** axe is 0 in the report (not re-run by me). Check the 2x phone shot: small text (USD tags, legend) is small. Sideways scroll hurts keyboard and low-vision users. Real NVDA test is still missing.
- **Story/demo:** The first 10 s now work (line, count-up, $654). The wow is the crossing, and it needs a clear fog frame. Film it at +10 days past the date, not day +1. Make sure the title is not cut and the card is on screen.
- **Open disagreement:** Story wants fog at full strength on the crossing. Engineering and the mapping table say strength is 0.5 on the first day and 1.0 after 30 days. Agreed: do not change the formula. Let "Cross the boundary" jump to a few days past (data-true: strength is then higher), or show the fog layer more visibly at 0.5. Needs the lead's ruling because it changes what the button does.

## Ranked must-fix list (max 12)

Rule check: V = new view, D = decoration without data, M = reduced motion keeps data, L = legal wording, E = new engine.

| # | What | Why it raises the score | Effort | Files (likely) | Rule check |
|---|---|---|---|---|---|
| 1 | Phone Debt Fog: stage and 5 columns must fit 390 px (scroll inside the stage, or smaller columns). Verify `scrollWidth <= innerWidth`. | Mobile, a11y and Design judges; sideways scroll reads as broken | M | `src/ui/FogView.tsx`, `src/ui/styles/*` | none |
| 2 | Scroll to top on view switch and on Cancel; keep the title visible in every shot. Add bottom padding so captions do not sit under the footer. | Every screenshot and the video are cleaner | S | `src/app/App.tsx`, styles | none |
| 3 | Graveyard: use the full stage height (lower the ground or stretch row spacing) and move ghosts so tag and body never cover a name. | Design, Presentation (art director, typographer, Tufte) | M | `GraveyardView.tsx`, `Tombstone.tsx` | none (x still renewal date) |
| 4 | Make the crossing read as fog: Cross the boundary jumps to about +10 days past the limit date (fog strength about 0.67, data-true), or show the first-day fog with a clearer edge. Lead rules. | The hero moment of the video | S | `FogView.tsx` (button target date) | D ok (strength row exists); M: end state same |
| 5 | Debt Fog clean-up: hide the moon in this view, move the "earlier than the scale" tag, show the full "2027" label, remove the empty band under the stage (fit stage height to viewport). | Design 8 | S | `FogView.tsx`, styles | none (moon is static scenery) |
| 6 | Stone names: wider faces or 3-line names so "Iron Peak Gym, Downtown" and "Adobe Creative Cloud" show whole. | Typography; name is the first thing read | S | `Tombstone.tsx`, styles | none |
| 7 | Table status typo "- -" to one dash or a word ("Cancelled 2026-12-01: $186/yr escaped"). | Polish | S | table view, cancel text | none |
| 8 | Raise the smallest text (USD tags, legend, stone cost line) to 14 px or more on phone. | Grandparent, a11y, mobile | S | styles | none |
| 9 | Headline Copy button: "$654 USD a year in ghosts" to the clipboard (a data line only). | Shareable moment (Gen-Z, journalist) | S | `GraveyardView.tsx` | D ok (text from the sum); add row if it is a visible control |
| 10 | Plain gloss: "Paying can start the clock again" under the restart warning, from rule data. | Non-English, teacher, legal | S | `rules.ts` (data only) | L: text from rule; lawyer sign-off |
| 11 | Add a CSP meta tag and show "0 network requests" proof in the video. | Security persona; Tech score | S | `index.html` | none |
| 12 | Video and write-up: open on the intro line, cancel Netflix ($654 to $468), cross the boundary, then Kiro proof (steering, hook, specs, 210 tests, 60 fps, Lighthouse 94-96 with machine named). | Tech+Kiro and Presentation; the app hides how Kiro was used | M | video, `README.md` | none |

## Good to unforgettable (3 ideas, data-true, inside existing views)

1. **Before/after split on the crossing.** Show the Friend loan column at day 0 and at day +N side by side for one second, with the gold date line moving. Uses the same days-past-limit value. No new view.
2. **Headline that falls.** On each cancel, the $654 headline counts down by that item's yearly cost (already true: $654 to $468) and the lantern moves to the next item. One continuous "money you cannot see becomes money you saved" thread.
3. **Lantern across both worlds.** One lantern list that ranks subscriptions and debts together, and light that jumps from the Graveyard to the Fog column. The priority score already exists for both.

## Limits

- Judges are simulated viewpoints, not real people. Scores are mine.
- Not checked: real phone, real GPU fps, screen reader, Lighthouse and axe (I used the R4b report's numbers, not mine), the demo video (does not exist), legal truth of the rules (UNVERIFIED in the app), the intro on a slow device, the pointer parallax feel, the lantern pulse, the cancel burial motion (stills only).
- My phone shot is a full-page capture, so the fixed footer appears in the middle of the page in it. That is a capture effect, not a bug.
- I did not click Table view in my own run; I used the repo screenshot.
