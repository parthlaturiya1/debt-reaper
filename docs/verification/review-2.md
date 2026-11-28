# Review 2: 25 judges (Board A), panel (Board B), 6 senior judges (Board C)

Review only. No app code edited, nothing committed. Commit reviewed: `de35382`. Scores are my judgement from screens and one run, not measurements.

## What I ran

- `npm.cmd run build` ok (JS 272 kB, 85 kB gzip). `vite preview` on 127.0.0.1:4179, stopped after. One chromium, three runs from a throwaway script outside the repo: normal motion 1440x900, reduced motion 1440x900, 390x844.
- Flow per run: intro, Graveyard, Cancel Netflix, Reveal (key R), Debt Fog, Cross the boundary, Response Card, Table view.
- **Console errors: 0 in all 3 runs. Requests to other hosts: 0 in all 3 runs.**
- Headline: `$654` before, `$468` after cancelling Netflix (read from page text). At 300 ms it already read `$468`, so I could not see a count-down in my run. Not verified as an animation.
- Reveal key R: `aria-pressed=true` in all 3 runs.
- Width: `scrollWidth` 1440 on desktop and 390 on phone, in Graveyard and in Debt Fog. The review-1 sideways-scroll bug (1946 px) is gone.
- Scroll: after Cross the boundary `scrollY` is 0 on desktop (title not cut). On phone it is 240 because the stage sits below a tall header.
- Crossing: demo date moves to 2026-12-25, label "Before: 14 days left / After: 10 days past" shows in frame, Reaper on the line.
- Reduced motion: same text and values as normal. Table row reads `Cancelled 2026-12-01: $186/yr escaped` (double dash fixed).
- I looked at all 24 images in `docs/screenshots` (key ones in detail: graveyard, both reveals, crossing, response card, phone fog) and my own 24 shots.

## What improved since review 1

1. Phone Debt Fog fits the screen (390 px).
2. Title no longer cut; scroll resets.
3. Cross the boundary lands at +10 days (strength-true).
4. Table dash fixed; "Paying can start the clock again" gloss added.
5. Reveal mode: 21 notes in the Graveyard, each names its number; test maps each to a `product.md` row.
6. Copy this line, Cancelled stone with inscription, moon gone from Debt Fog.
7. Dev MCP server (4 read-only tools), 229 tests, Lighthouse 93 to 95 (reported by G1, not re-run by me).

## What still disappoints (seen on screen)

1. Graveyard: top 35% is empty sky. Two ghost tags ("unused 294d", "unused 100d") collide above Hotstar and Dropbox. Names still clip ("Iron Peak Gym,...", "Adobe Creative...").
2. Fog at +10 days is a pale grey smear on the Friend loan column; the oldest debt (2891 days, strength 1.00) is a thin smear too. Data says "very foggy", picture says "slightly misty".
3. Reveal (desktop Graveyard): tags overlap each other and the Adobe name; the last tag is cut at the right edge. Reveal in Fog covers the column text.
4. Phone first screen is header buttons only; the stage starts below the fold. Stone names clip on phone.
5. Verdict text still has "--" ("this first -- in some jurisdictions").
6. Debt Fog: "earlier than the scale" tag still has a grey bar behind it and overlaps the Old store card's year area.
7. Kiro use is invisible in the app. No video, no real-user quote exists.

## Averages

| | Impact | Design | Tech+Kiro | Innovation | Presentation | Overall |
|---|---|---|---|---|---|---|
| R4 (boards-r4.md) | 6.40 | 6.80 | 6.50 | 6.40 | 5.90 | 6.40 |
| Review 1 (A) | 6.52 | 7.32 | 6.68 | 6.40 | 7.08 | 6.80 |
| **Now, Board A (25)** | 6.64 | 7.48 | 7.28 | 6.80 | 7.24 | 7.09 |
| **Now, Board C (6 senior)** | 6.17 | 7.17 | 6.67 | 6.83 | 6.50 | 6.67 |
| Now, A and C together (31) | 6.55 | 7.42 | 7.16 | 6.81 | 7.10 | 7.01 |
| Gap to 8, Board A | 1.36 | 0.52 | 0.72 | 1.20 | 0.76 | 0.91 |
| Gap to 8, Board C | 1.83 | 0.83 | 1.33 | 1.17 | 1.50 | 1.33 |

Board A moved up mostly on Tech+Kiro and Innovation (Reveal, MCP). Board C is harsher on Presentation and Tech because it asks for proof, not code.

## Board A: 25 judges (same identities as review 1)

Scores: Impact / Design / Tech+Kiro / Innovation / Presentation. "R1" is the review-1 average of those five.

| # | Judge | I | D | T | N | P | Avg | R1 | Improved | Still disappoints | Fix |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon veteran | 7 | 8 | 8 | 8 | 8 | 7.80 | 7.60 | Reveal mode shows every effect has a number; crossing is clear | No Kiro story on screen; no video yet | Film the 90 s video (see C1) |
| 2 | AWS/Kiro PM | 7 | 8 | 8 | 7 | 7 | 7.40 | 7.00 | MCP server (4 read-only tools), 229 tests, steering mapping | All Kiro proof lives in the repo; nothing in the app or a video | Screen-record the MCP call in Kiro IDE |
| 3 | Motion designer | 6 | 8 | 8 | 7 | 8 | 7.40 | 7.00 | Cross jumps to +10 d; Reveal tags draw in 90 ms apart | Fog at +10 d is still a pale smear, not a wall | Raise fog opacity/contrast from the same strength value |
| 4 | Typographer | 6 | 8 | 7 | 6 | 7 | 6.80 | 6.60 | Table dash fixed; Copy this line is clean | "Iron Peak Gym,..." and "Adobe Creative..." still clipped | 3-line names or wider stone face |
| 5 | Game art director | 6 | 7 | 7 | 7 | 7 | 6.80 | 6.60 | Cancelled stone with gold ring reads well | Top 35% of the Graveyard is empty; two ghosts overlap and sit on Hotstar | Spread rows over the full height; offset ghost x |
| 6 | Screen-reader auditor | 7 | 8 | 8 | 7 | 7 | 7.40 | 7.20 | Reveal has aria-pressed, live region, real text; axe 0 reported | No real NVDA run (still) | Run NVDA once and write the result |
| 7 | India consumer-law lawyer | 7 | 8 | 7 | 6 | 7 | 7.00 | 6.80 | Card has UNVERIFIED box, restart warning, "paying can start the clock again" | Verdict "Time-barred" on screen is firm while the rule is unverified; "--" in warning text | Replace "--" with a comma; add "ask a lawyer" line from rule data |
| 8 | US FDCPA attorney | 7 | 7 | 7 | 6 | 7 | 6.80 | 6.80 | Script does not admit the debt | No "ask for written proof" line; only 2 US rules | Optional sourced validation line |
| 9 | Debt-stressed 45-year-old | 8 | 7 | 7 | 6 | 7 | 7.00 | 7.00 | Plain sentence first; calm tone | Fog columns still dense; dark and heavy | Show only verdict word per column; detail on select |
| 10 | Gen-Z student | 7 | 7 | 7 | 7 | 8 | 7.20 | 6.40 | Copy this line gives a share moment; Reveal is fun to show | No sound; Reveal clutter | Keep; do not add more |
| 11 | Grandparent | 6 | 6 | 6 | 5 | 6 | 5.80 | 5.80 | Headline is large | USD tags, tag text and Reveal notes are tiny | Raise smallest text to 14 px+ |
| 12 | Fintech founder | 7 | 7 | 7 | 7 | 7 | 7.00 | 6.60 | One screen for subscriptions and debts; MCP tools look like an API | No live-data path (by design) | Say "local-only by design" in the video |
| 13 | VC | 6 | 7 | 7 | 6 | 7 | 6.60 | 6.40 | Headline hook; Reveal feels like a product | No users, no market proof | Honest limits slide; do not fake users |
| 14 | Security/privacy engineer | 7 | 7 | 8 | 6 | 7 | 7.00 | 7.00 | My run: 0 console errors, 0 foreign requests, all 3 runs | CSP not checked by me | Add CSP meta tag |
| 15 | Frontend performance engineer | 6 | 7 | 8 | 6 | 7 | 6.80 | 6.80 | Reported fps 59-60 (quiet) and Lighthouse 93-95; cause of 53 fps was machine load | I did not re-measure; software rendering only | Put numbers and machine in README |
| 16 | Data-viz expert (Tufte) | 8 | 8 | 8 | 8 | 7 | 7.80 | 7.00 | Reveal mode is the best data-ink move: each mark names its number | Reveal tags overlap and clip at right edge | Fix tag collisions |
| 17 | Film editor (30-s video) | 6 | 8 | 7 | 8 | 8 | 7.40 | 7.00 | Title no longer cut (scrollY 0); crossing before/after label in frame; card fits one frame | Phone first screen is all buttons | Compact phone header |
| 18 | Halloween/costume fan | 6 | 8 | 7 | 8 | 8 | 7.40 | 7.40 | Intro line, Reaper, moon | Reaper still small; no sound | Larger Reaper at the crossing |
| 19 | Gimmick skeptic | 7 | 8 | 8 | 8 | 7 | 7.60 | 7.20 | Reveal proves nothing is decoration; test maps every effect to a row | Moon/trees static (labelled) | No more scenery |
| 20 | Non-English speaker | 7 | 8 | 7 | 6 | 7 | 7.00 | 6.60 | "Paying can start the clock again" is clear | "Time-barred", "limitation date" still hard | Gloss "time-barred" in 5 words |
| 21 | Mobile-only user | 6 | 7 | 7 | 6 | 6 | 6.40 | 5.80 | Fog fits 390 px (scrollWidth 390); stage scrolls inside | First screen is 6 buttons; stage is below the fold; names clip | Compact header so stones show first |
| 22 | Teacher | 7 | 7 | 7 | 7 | 7 | 7.00 | 6.60 | Reveal teaches "effect = number" | No one-line "what is time-barred" | One line from rule data |
| 23 | Journalist | 7 | 7 | 7 | 7 | 8 | 7.20 | 7.00 | $654 then $468 is the story; Copy this line | No third-party proof | Lead with the number in the video |
| 24 | Past Kiroween winner | 6 | 8 | 7 | 8 | 8 | 7.40 | 7.00 | Crossing + Reveal are two memorable moments | Still no single poster image | Frame the crossing before/after |
| 25 | Judge with 200 entries | 6 | 8 | 7 | 7 | 8 | 7.20 | 6.80 | Understood in 10 s; Reveal rewards a second look | Tech depth is not visible in 30 s | First caption: 229 tests, 0 network, 60 fps |

## Board B: panel debate (5 experts)

- **Design:** Reveal made the idea readable, but the first frame is still uneven: empty sky, two ghost tags colliding, fog too pale. Do layout and fog strength first. No new scenery.
- **Engineering:** The overflow and scroll bugs are fixed and tested (scrollWidth 390). Remaining work is CSS and position math. Do not add features. Reveal tag collisions need a simple placement rule (push tags apart), not a new engine.
- **Legal:** Better: UNVERIFIED box, restart warning, plain gloss. Two risks: the on-screen verdict "Time-barred" reads firmer than an unverified rule; and "--" in the warning. Wording must stay in rule data. A "get legal help" line is allowed only if sourced.
- **Accessibility:** Reveal is accessible (real text, live region, aria-pressed). Still open: small text (USD tags, Reveal notes), no real NVDA run, phone header is long before the content.
- **Story/demo:** The 10-second open works and the crossing is better at +10 days. The film needs: intro line, $654 to $468, Reveal on for 3 seconds, crossing before/after, card, then Kiro proof. Without Kiro proof on camera Tech stays near 7.
- **Disagreement and ruling needed:** Story wants fog almost opaque at +10 days. Engineering says strength is 0.67 there and the mapping table fixes the meaning. Agreed middle: do not change strength, change how strength maps to opacity/blur (same value, stronger curve). The lead must approve because it changes a visual row in `product.md`.

## Board C: 6 senior judges

| # | Judge | I | D | T | N | P | Avg | Single change that moves the score toward 8+ |
|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon head judge (10 yrs) | 6 | 7 | 7 | 7 | 7 | 6.80 | A 90-second video that opens on the $654 line and ends on the crossing. Without a video I score Presentation 6. |
| 2 | AWS Kiro product lead | 6 | 7 | 6 | 7 | 6 | 6.40 | Visible proof Kiro built it: a recording of spec to code, a hook firing, and the MCP tool answering in the IDE. Repo files alone do not move Tech. |
| 3 | Apple Design Award-level designer | 6 | 7 | 6 | 7 | 7 | 6.60 | One composed hero frame: fill the empty sky, no ghost on a name, and a fog wall you can feel. Design stays 7 until the frame is clean. |
| 4 | Principal frontend engineer | 6 | 7 | 8 | 6 | 6 | 6.60 | Run on a real GPU and a real phone, and show the numbers. Headless software fps does not convince me. |
| 5 | Consumer-finance regulator/lawyer | 7 | 7 | 6 | 6 | 6 | 6.40 | Make the verdict wording hedge as hard as the card does ("appears", "if the rule is right") and add a sourced "get free legal help" line. |
| 6 | Hackathon-winning founder | 6 | 8 | 7 | 8 | 7 | 7.20 | Three real people react on camera. A winner has a human saying "I did not know I paid for that". |

Board C view in one line each: head judge and winner-founder say "show me, not tell me" (video, real people). Kiro lead says repo files are not enough. Designer says the hero frame is not clean. Engineer wants real hardware. Lawyer wants hedged wording.

## Per-criterion gap plan

Rule check key: V new view, D decoration without data, M reduced motion keeps data, L legal wording, E new engine. "ok" means the rule is kept.

| Criterion | A now | C now | Gap to 8 (A / C) |
|---|---|---|---|
| Impact | 6.64 | 6.17 | 1.36 / 1.83 |
| Design | 7.48 | 7.17 | 0.52 / 0.83 |
| Tech+Kiro | 7.28 | 6.67 | 0.72 / 1.33 |
| Innovation | 6.80 | 6.83 | 1.20 / 1.17 |
| Presentation | 7.24 | 6.50 | 0.76 / 1.50 |

### Ranked fixes (12)

| # | Fix | Moves | Why | Effort | Files | Rule check |
|---|---|---|---|---|---|---|
| 1 | Graveyard layout: use full stage height, place ghost beside (not on) the name, stop two ghost tags colliding | Design, Presentation | First frame everyone sees; 5 judges name it | M | `GraveyardView.tsx`, `Tombstone.tsx`, styles | V ok, D ok (x still renewal date), M ok |
| 2 | Fog reads as fog: stronger opacity/blur curve from the same strength value, so +10 d is a clear wall and 2891 d is solid | Design, Presentation, Innovation | The hero moment is the weakest picture | M | `FogView.tsx`, styles, `product.md` row text | D ok (strength row), M ok (end state same), E ok. Needs lead ruling |
| 3 | Stone names whole: 3-line names or wider face, on desktop and phone | Design | Typographer, phone, grandparent all hit this | S | `Tombstone.tsx`, styles | ok |
| 4 | Phone header compact: put Import, Load demo, Replay, Speed on one row or behind one existing control, so stones show in the first screen | Presentation, Design | Phone first screen is 6 buttons | M | `App.tsx`, styles | V ok if no new view; a menu button is a control, not a view |
| 5 | Reveal tag placement: push apart, keep inside the stage, never over a name | Design, Innovation | Reveal is the new wow; clutter hurts it | M | `reveal.tsx`, styles | D ok, M ok (notes still shown), E ok (simple offsets) |
| 6 | Replace "--" in the restart warning with a comma; check all rule text for double dashes | Design, Impact | Seen on screen in Fog | S | `rules.ts` (data only) | L: wording change only, keep meaning; lawyer sign-off |
| 7 | Verdict hedge: "appears time-barred" in the headline line of the side panel (card already says it); add sourced "ask a lawyer or legal aid" line | Impact | Regulator and 2 lawyers | S | `rules.ts`, panel component | L: text from rule data |
| 8 | Raise smallest text (USD tags, Reveal notes, legend) to 14 px+ | Design, Impact | Grandparent, a11y | S | styles | ok |
| 9 | Debt Fog tidy: remove grey bar behind "earlier than the scale", fix overlap with year label | Design | Seen in screenshot | S | `FogView.tsx`, styles | ok |
| 10 | Before/after split at the crossing (same days-past value, one second) | Innovation, Presentation | Makes the crossing a poster image | M | `FogView.tsx` | V ok, D ok (days past), M ok (both frames shown static), E ok |
| 11 | CSP meta tag; README table: 229 tests, 0 network requests, fps and Lighthouse with machine named | Tech+Kiro | Security and performance personas | S | `index.html`, `README.md` | ok |
| 12 | Verify the cancel count-down is visible (headline moves $654 to $468 over time), if not make it count | Presentation, Innovation | In my run the text was already $468 at 300 ms | S | headline component | D ok (cancelled_at row), M ok (final number shown) |

### Gaps code cannot close (proof needed)

| Gap | Criterion | Exact proof needed |
|---|---|---|
| C1 No demo video | Presentation (and Tech) | 90 s video: intro line (5 s), cancel Netflix with $654 to $468 (15 s), Reveal on (10 s), cross the boundary + card (25 s), Kiro proof (25 s), closing line (10 s). Captions with real numbers only. Shot at 1440x900, title visible. |
| C2 Kiro use is not visible | Tech+Kiro | Recordings in Kiro IDE: the MCP tool `evaluate_debt` answering "Is the Friend loan time-barred on 2026-12-25?", a spec turning into tasks, steering files being read, one hook firing. G2 says MCP was not run in the real IDE yet; that run is the proof. README section "How Kiro built this" linking each. |
| C3 No real-user evidence | Impact | 3 to 5 real people (not teammates), 5 minutes each, on camera or in writing: what they said about the $654 line and the card. Use their words, with permission. Invent nothing. |
| C4 No real hardware numbers | Tech+Kiro | One run on a real GPU laptop and one real phone: fps and Lighthouse, machine named. Current numbers are headless software rendering. |
| C5 Legal rules unverified | Impact, Presentation | A lawyer's written check of the Art. 19 and CCP 337 rule text, or keep UNVERIFIED on screen and say so in the video. |
| C6 No real screen-reader run | Design | One NVDA (or VoiceOver) pass through Graveyard, Fog, card; write what it read. |

### Honest ceiling

With fixes 1 to 12 and C1 to C3 done, I expect Board A about 7.3 to 7.8 per criterion and Board C about 7 to 7.5. Impact and Innovation reach 8 only with real-user proof and a clean hero frame. No score of 8 on all five is promised.

## Limits

- Judges are my simulated viewpoints, not real people. Scores are judgement. Board C is a harsher lens, not a real panel.
- Not checked: real phone, real GPU, screen reader, Lighthouse and axe (I used G1's reported numbers), the MCP server inside Kiro IDE, intro and cancel motion on a slow device, pointer parallax, lantern pulse, the cancel burial motion (stills only), CSP presence, and the count-down animation (text only).
- My shots are full-viewport captures at one moment; motion quality is judged from stills and G1's fps file.
- Legal comments are not legal advice and I did not check the statutes.
