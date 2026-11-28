# Board W3: writers' board, round 3 (after WF2)

Review only. No draft edited, nothing committed or pushed. Reviewed commit: `ce0f686` (WF2). Same 10 personas as `board-w1.md` and `board-w2.md`. Scores are the board's judgement (1 to 10), not measurements. C = Clarity, S = Story, P = Proof, K = Kiro story, H = Hook.

Checked against: `git log` (56 commits), `.kiro/` (4 hooks, 7 steering files, 4 specs), `docs/research/impact.md` (facts 1, 2, 5), `docs/verification/` (`f5-report.md`, `review-4.md`, `review-5.md`, `wf2-report.md`, `k2-report.md`), and the owner facts in the brief.

## Averages per document: W1, W2, W3

| Document | C | S | P | K | H | W1 | W2 | **W3** | Change vs W2 |
|---|---|---|---|---|---|---|---|---|---|
| `README.md` | 8.8 | 7.2 | 8.6 | 8.4 | 8.2 | 7.5 | 8.0 | **8.2** | +0.2 |
| `docs/kiro-story.md` | 8.6 | 7.4 | 9.0 | 8.8 | 7.8 | 7.3 | 7.9 | **8.3** | +0.4 |
| `docs/submission/devpost.md` | 8.6 | 7.8 | 8.8 | 9.0 | 8.4 | 7.6 | 8.2 | **8.5** | +0.3 |
| `docs/submission/blog-devto.md` | 8.8 | 8.0 | 8.8 | 8.5 | 8.4 | 7.9 | 8.3 | **8.5** | +0.2 |
| `docs/submission/social.md` | 8.0 | 7.0 | 7.8 | 7.4 | 8.0 | 6.9 | 7.4 | **7.6** | +0.2 |
| `docs/submission/crew-app-form.md` + `crew-app/FEATURE.md` | 8.4 | 7.2 | 7.6 | 7.8 | 8.0 | 6.7 | 7.3 | **7.8** | +0.5 |
| `docs/submission/video-script.md` | 8.3 | 7.4 | 8.0 | 8.2 | 8.0 | 6.9 | 7.7 | **8.0** | +0.3 |
| `crew-app/README.md` | 8.4 | 7.2 | 8.4 | 8.0 | 8.0 | 6.9 | 7.7 | **8.0** | +0.3 |

Set average: W1 7.2, W2 7.9, **W3 8.1**. No document is at 9. Two (devpost, blog) are at 8.5. Story is still the lowest column (7.0 to 8.0). Nothing in any file is in the owner's own voice about why this matters to the owner, and the board will not invent it.

## Persona means (W3, mean over the 8 documents)

| Persona | Mean | Lowest document | What this persona still wants |
|---|---|---|---|
| Devpost judge | 8.1 | social 7.3 | Video link and live link that work |
| Tech journalist | 8.0 | form 7.4 | One line on why Kiro Crew mattered |
| dev.to editor | 7.9 | social 7.2 | A personal opening in the blog |
| Pitch coach | 8.0 | social 7.4 | A real moment, not a survey, as the opener |
| Copy editor | 8.5 | form 7.8 | Nothing big. Task codes are fixed |
| Technical writer | 8.4 | social 7.6 | Hook count stated once, same words everywhere |
| UX writer | 8.1 | form 7.6 | Shorter Devpost page |
| Plain-English editor | 7.9 | devpost 7.6 | Devpost is 1,860 words; many hard words |
| Legal/compliance | 8.5 | social 8.0 | Nothing. UNVERIFIED is said everywhere |
| Video storyteller | 7.8 | video 7.6 | Voice-over speed on 3 rows; no human face or voice yet |

Mean of the ten: 8.1.

## What WF2 fixed (checked in the files)

| Item | Result |
|---|---|
| Hook count (W2 M1) | All files now say "Kiro IDE reported 2 hooks triggered ... and the engine tests passed". Same words in README, story, Devpost (2), blog, video, CHECKLIST. Fine. |
| Opening number | `$86` vs `$219` opens README, story, Devpost, blog, social. Matches `impact.md` fact 1. UK 155 million / nearly 10 million matches fact 5. |
| Numbers (267 unit, 28 browser, 59.6 / 59.8 fps) | Same in README, story, Devpost, blog. Match `f5-report.md`. Old 264 / 21 are gone. |
| Task codes | Devpost explains R, G, F, K, S. "16 tasks" is a count from `git log`. |
| Hard words, V2, V3 | Fixed. "Hooks showed as disabled" line is gone. |
| Video | Cut to 90 s. Kiro IDE 14 s plus Crew 16 s is 30 s. The "what did not work" card stays. |
| Staleness | `review-5.md` item B2 (README said 264 / 21) is closed by WF2. |

## Owner-facts check

| # | Owner fact | What the docs say | Status |
|---|---|---|---|
| M1 | Hook clip shows "2 hooks triggered", tests pass | Same sentence everywhere. Second hook is not named. | Matches. Safe. |
| M2 | MCP clip recorded, answer NOT confirmed | "Not seen running inside Kiro IDE", plus an `MCP-CLIP` comment beside each line (README x2, story, blog, Devpost x2, video, crew README) | Matches. Keep as is until the owner watches the clip. |
| M3 | Kiro Crew used to build | README, story, Devpost, blog | Matches. |
| M4 | Crew app not installed live | "Not yet run inside a live Kiro Crew" in README, Devpost, blog, form, crew README | Matches. |
| M5 | No video yet | Devpost: `Demo video: TODO`. CHECKLIST says so. | Matches. TODO must be replaced before submit. |
| M6 | Nothing pushed; live link goes live after push | All links point at `parthlaturiya1.github.io/debt-reaper/`. `review-5.md` B1 read HTTP 404 and `main` is only `a600ca4`. | **Every first click fails until push.** Not a text bug. |
| M7 | Kiro CLI / Web not used; no powers | Devpost says so | Matches. |

## Claims not backed by a source

| # | Claim | Where | Status |
|---|---|---|---|
| U1 | "after the 30 October start" | `devpost.md` "How we built it" | No file in `docs/research/` has a 30 October date. Only the first commit date (27 Nov, `a600ca4`) is proven. Owner must confirm or cut. |
| U2 | "I saw ... two hooks" | all | Owner's clip. No worker saw it (`r5-report.md`). Keep only if the clip shows it. |
| U3 | "A hook cannot block a commit" | story, Devpost, blog | Now worded "In my tests a hook only warned". Own test, fine. |
| U4 | `$654 to $468` | video, tour | Backed by `review-4.md` tour run. Check on camera. |
| U5 | Deadline Dec 4 2026 14:00 PT | CHECKLIST | Secondary source. Marked. |
| U6 | Writers board "7.2, 7.9" | README, story | Correct for W1 and W2. Now one round behind (see fix 3). |

No false numbers found. Hooks, steering and spec counts match `.kiro/`. 19 Crew tests match `k2-report.md`.

## Fixes to reach 9+ (11 of max 12)

### Fix 1. MCP switch (after the owner watches the clip)

Search `MCP-CLIP`. If the clip shows `evaluate_debt` answering in Kiro IDE:
- README, story, blog, crew README. Before: `Not seen running inside Kiro IDE.` After: `Seen answering inside Kiro IDE (video clip).`
- Devpost. Before: `I have not seen it run inside Kiro IDE.` After: `I recorded it answering a question inside Kiro IDE (see the video).`
- Limits lines (README, Devpost, blog, crew README). Before: `The Crew app has not been run inside a live Kiro Crew. The MCP server has not been seen running inside Kiro IDE.` After: `The Crew app has not been run inside a live Kiro Crew.`
- `video-script.md`. Delete the "Keep it out" note. Add row `MCP: ask Kiro IDE for a debt verdict` in the 40-54 s block (cut clip 2 to 3 s).
If the clip shows no answer, change nothing.

### Fix 2. Unsourced start date (`devpost.md`)

- Before: `The first commit is 27 November 2026, after the 30 October start.`
- After: `The first commit is 27 November 2026. There is no older code.`
(Use the 30 October date only if the owner confirms it from the official rules page.)

### Fix 3. Writers score is one round old (`README.md`, `kiro-story.md`)

- README. Before: `average 7.2 (W1), then 7.9 (W2). See ... and [`board-w2.md`]` After: `average 7.2 (W1), 7.9 (W2), then 8.1 (W3). See ... [`board-w2.md`] and [`board-w3.md`](docs/verification/board-w3.md).`
- Story score table. Add row `Writers W3 (after WF2) | | 8.1`. Before: `A write-up score of 9 was not reached on paper (board-w2.md, "Ceiling").` After: `... (board-w3.md, "Caps").`

### Fix 4. Story timeline misses the last commit (`kiro-story.md`)

- Before: last row `D1, WF1, F5, writers boards`.
- After: add `WF2` (`ce0f686`, "board W2 fixes and a deeper pass on write-ups") to that row, and `W3` to "writers boards W1 and W2".

### Fix 5. Video voice-over too fast on three rows (`video-script.md`)

- 0-5 s. Before: `"Most people guess low. Here, the ghosts cost $654 a year."` (11 words, 2.2 per second). After: `"In this graveyard, ghosts cost $654 a year."` (8 words).
- 25-40 s. Before: `... The card says unverified. It never says pay or ignore.` (24 words, 15 s). After: `"Fog means the time limit to sue has probably passed. I cross the date. The card says unverified, not advice."` (20 words).
- 47-54 s. Before: `"Two hooks fire when the agent edits an engine file. The tests pass."` (13 words in 7 s counting the lead). After: `"Two hooks fire when the agent edits. The tests pass."`

### Fix 6. Social Variant 2 has no number (`social.md`)

- Before: `#KiroweenHackathon26 I'm a student. Best thing in Kiro for me: steering files. One table said every picture must show a real number, and it kept my app honest. Debt Reaper: <link>`
- After: `#KiroweenHackathon26 I'm a student. People guess $86 a month on subscriptions; itemized it is $219. Best thing in Kiro for me: steering files. One table made every picture show a real number. Debt Reaper: <link>`
Recount with the 23-character link; it should be about 220.

### Fix 7. Devpost opens with no action (`devpost.md`)

- Before: first paragraph then `Category: Costume Contest ...`.
- After: add one line between them: `Try it: https://parthlaturiya1.github.io/debt-reaper/?tour=1 (30 seconds, no login). Video: <YouTube link>.` Works only after push and upload.

### Fix 8. Devpost is 1,860 words (Plain-English 7.6)

- Delete the `## Tagline` section (it repeats line 1) and the last line of "What we learned" (`Law text from mirror sites...`, said in Challenges). Move the long property-test sentence in "Tests first" to the "Property-based tests?" answer only. This saves about 120 words and removes one repeat.

### Fix 9. Crew app form status line (`crew-app-form.md`, `FEATURE.md`)

- Before: `I have not yet run it inside a live Kiro Crew.`
- After (once the clip exists): `I installed it in Kiro Crew and asked it to "run the weekly watch". It returned 2 alerts from the demo file with today set to 2026-12-01 (see the 30-second clip).`
Source for "2 alerts": `CHECKLIST.md` tip. Write it only if the clip shows it.

### Fix 10. Crew README needs one concrete example (`crew-app/README.md`)

- Before: `**Who it helps.** Anyone who keeps subscriptions and old debts in a spreadsheet and forgets the dates.`
- After: add after it: `Example: with the demo file and today set to 2026-12-01, the weekly watch returns 2 alerts: one debt date and one renewal that are close.`
Mark it "owner to confirm" until the clip shows exactly that.

### Fix 11. Blog opening is a survey, not a person (`blog-devto.md`)

- Before: `I am a student. I wanted to show these hidden things on a screen. So I built **Debt Reaper**.`
- After: the owner's own two true sentences about why: for example what the owner saw in their own or a family member's bills. The board will not write it. See Caps.

## Caps: points that missing owner proof holds down

| Capped item | Documents | Points lost | Exact proof that lifts it |
|---|---|---|---|
| Video link | Devpost, blog, README, social, video | Proof 0.3 to 0.5 each. Hook for the Devpost judge | Public YouTube URL under 3 minutes in `devpost.md` ("Demo video: TODO") and README |
| Live link | README, Devpost, blog, social, crew form | Proof and Hook 0.3 to 0.5 each. A judge's first click is a 404 today (`review-5.md` B1) | `git push`, then Pages deploy, then open `https://parthlaturiya1.github.io/debt-reaper/?tour=1` and see it load |
| Owner's own words (why this matters to me) | README, story, Devpost, blog, social | Story 0.5 to 1.0 each. This is the biggest cap | 2 to 4 true sentences from the owner, in the owner's English. Plain mistakes are fine. |
| MCP confirmation | README, story, Devpost, blog, crew README, video | Kiro story 0.2 to 0.4 each | Watch the MCP clip. If `evaluate_debt` answered, apply fix 1. If not, re-record. |
| Crew app clip | Crew form, crew README, video | Proof 0.5, Hook 0.3 | Install steps 4 to 8 in `crew-app/README.md`, then a 30-second clip. Then fix 9. |
| Owner's social line | social | Story 0.5 | Replace "What I like most about Kiro" with a sentence the owner means |
| Real user | all | Story and Proof 0.2 | Five people try the tour (listed as next step, not claimed) |

## Projected scores

| Document | W3 now | After fixes 2 to 8 (text only) | After fixes plus owner proof (video, live link, own words, clips, MCP) |
|---|---|---|---|
| README | 8.2 | 8.4 | about 8.9 |
| `kiro-story.md` | 8.3 | 8.5 | about 8.9 |
| `devpost.md` | 8.5 | 8.8 | about 9.1 |
| `blog-devto.md` | 8.5 | 8.6 | about 9.0 |
| `social.md` | 7.6 | 8.0 | about 8.5 |
| Crew form + FEATURE | 7.8 | 8.0 | about 8.7 |
| `video-script.md` | 8.0 | 8.3 | about 8.9 |
| `crew-app/README.md` | 8.0 | 8.3 | about 8.8 |

Honest ceiling: Devpost and blog can pass 9 with all proof. The rest stop near 8.5 to 8.9. A 10 needs real viewers' reactions, which no draft can give. Social and the Crew form stay under 9 because they are short and depend on the owner's words and the clip.

## Not checked

- No test, fps or Lighthouse run. No URL opened this round (the site returned 404 in `review-5.md`; nothing is pushed).
- The clips were not watched. M1 and M2 rest on the brief.
- The 16-task count was taken from `wf2-report.md`; not recounted.
- Scores are one reader's judgement per role, not 10 real people.
