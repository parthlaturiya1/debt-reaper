# Board W2: writers' board, round 2 (after WF1)

Review only. No draft edited, nothing committed or pushed. Reviewed commit: `f792939` (WF1). Same 10 personas as `board-w1.md`. Scores are the board's judgement (1 to 10), not measurements. C = Clarity, S = Story, P = Proof, K = Kiro story, H = Hook.

Checked against: `git log`, `.kiro/` (7 steering files, 4 hooks, 4 specs), `docs/research/impact.md` (UK 155 million and nearly 10 million, fact 5), `docs/verification/wf1-report.md`, `k2-report.md`, `review-3.md`, `review-4.md`, and the owner facts in the brief.

## Averages per document, W1 vs W2

| Document | C | S | P | K | H | W1 overall | **W2 overall** | Change |
|---|---|---|---|---|---|---|---|---|
| `README.md` | 8.4 | 6.8 | 8.6 | 8.2 | 7.8 | 7.5 | **8.0** | +0.5 |
| `docs/kiro-story.md` | 8.2 | 6.6 | 9.0 | 8.6 | 7.0 | 7.3 | **7.9** | +0.6 |
| `docs/submission/devpost.md` | 8.2 | 7.6 | 8.8 | 8.8 | 7.6 | 7.6 | **8.2** | +0.6 |
| `docs/submission/blog-devto.md` | 8.5 | 7.9 | 8.8 | 8.3 | 8.0 | 7.9 | **8.3** | +0.4 |
| `docs/submission/social.md` | 7.8 | 6.8 | 7.6 | 7.2 | 7.4 | 6.9 | **7.4** | +0.5 |
| `docs/submission/crew-app-form.md` (+ `FEATURE.md`) | 7.9 | 7.0 | 7.4 | 7.6 | 6.6 | 6.7 | **7.3** | +0.6 |
| `docs/submission/video-script.md` | 8.1 | 7.0 | 7.9 | 7.9 | 7.4 | 6.9 | **7.7** | +0.8 |
| `crew-app/README.md` | 8.0 | 7.0 | 8.4 | 8.0 | 7.3 | 6.9 | **7.7** | +0.8 |

Set average: W1 7.2, W2 **7.9**. Four documents are at 8 or above. Story is still the lowest column (6.6 to 7.9). It stays low because no document has a human moment from the owner. The board will not invent one.

## Persona means per document (W2)

| Persona | README | story | devpost | blog | social | form | video | crew README |
|---|---|---|---|---|---|---|---|---|
| Devpost judge | 7.8 | 8.0 | 8.4 | 8.4 | 7.2 | 7.2 | 7.8 | 7.6 |
| Tech journalist | 7.6 | 8.0 | 8.0 | 8.4 | 7.2 | 7.2 | 7.4 | 7.6 |
| dev.to editor | 7.6 | 7.6 | 8.0 | 7.8 | 7.0 | 7.0 | 7.2 | 7.6 |
| Pitch coach | 7.6 | 7.8 | 8.2 | 8.0 | 7.4 | 7.4 | 7.6 | 7.6 |
| Copy editor | 8.2 | 7.8 | 8.6 | 8.6 | 8.0 | 7.4 | 7.8 | 7.8 |
| Technical writer | 8.8 | 8.2 | 8.8 | 8.4 | 6.6 | 7.8 | 7.8 | 8.4 |
| UX writer | 8.0 | 7.6 | 8.0 | 8.2 | 7.8 | 7.0 | 7.6 | 7.8 |
| Plain-English editor | 7.2 | 7.8 | 7.8 | 8.4 | 7.6 | 7.2 | 8.0 | 7.4 |
| Legal/compliance | 8.6 | 8.4 | 8.6 | 8.6 | 7.6 | 7.8 | 8.0 | 8.2 |
| Video storyteller | 8.2 | 7.6 | 7.6 | 8.2 | 7.2 | 7.0 | 7.4 | 7.4 |
| **Mean** | 8.0 | 7.9 | 8.2 | 8.3 | 7.4 | 7.3 | 7.7 | 7.7 |

(Each row is the mean of that persona's five scores. The C/S/P/K/H columns in the first table are the averages over all 10.)

## What improved

| Area | Result |
|---|---|
| False "design and tasks before code" | Gone in README, Devpost, blog, story. All four now say requirements first, then 148 failing tests. `git log` agrees: `a1056ef` (11-27 18:57) requirements, `2789af8` (11-28 19:22) design and tasks. |
| Legal facts | Now "secondary sources say ... no statute page was read, no lawyer has checked". Matches `legal-and-powers.md` A1. |
| Global proof | UK figure added to Devpost and blog. Source line in `impact.md` fact 5 matches. UK saving figure not used. |
| Devpost opening | Draft notes moved to `CHECKLIST.md`. Idea and theme fit are now in the first 5 lines. |
| Video hook | New opening line is shorter. Kiro IDE 17 s plus Crew 23 s is 40 s of 110 s. Captions are 5 words or fewer. A "what did not work" card is added. |
| Crew app pages | Summary on top, no `C:\Users\HP` paths, honest status sentence now inside the form text. |
| Owner facts | "Student" kept, "first-year" removed. "I did not use Kiro CLI or Kiro Web" is in Devpost. "I do not claim any Kiro powers" matches GitWarren being not yet used. |
| Honest limits | Said once in Limits plus one next step. Impact is no longer pulled down five times. |
| Spelling and voice | No `Itemised` or `Licence` left (grep). Devpost, blog and social use "I". |

## Owner-facts mismatches (important)

| # | Owner fact | What the docs say | Problem |
|---|---|---|---|
| M1 | Hook clip shows "2 hooks triggered" and tests passing | README, story, Devpost, blog, video script: only `pre-save-engine` ran. The other three are "not seen firing" | Two hooks fired in the clip. The docs may under-claim (or the clip shows one hook that ran twice). Owner must say which two. Then say so everywhere. |
| M2 | MCP clip is recorded | README, story, Devpost, blog, crew README Limits, video notes: "Not seen running inside Kiro IDE", "Keep it out unless you record it running" | The clip exists. If it shows `reaper-mcp` answering in Kiro IDE, these lines are wrong and the video has no MCP row. |
| M3 | Spec and steering clips recorded | Video script rows 55-64 s use them | Matches. No problem. |
| M4 | Kiro CLI and Kiro Web not used | Devpost "Which Kiro" says so; `CHECKLIST.md` too | Matches. |
| M5 | GitWarren planned, not used | Devpost: "I do not claim any Kiro powers". Video script: optional clip only if it works | Matches. Do not add it to Built With or Powers until a clip exists. |
| M6 | Kiro Crew used | Devpost, README, story, blog | Matches. The Crew app itself is still "not run in a live Kiro Crew" (owner to confirm in `CHECKLIST.md`). |

## Remaining fixes (7 of max 10; exact text)

### Fix 1. Hook count (M1). Owner must confirm first.

If the clip shows two hooks fired, change in all five files. Example in `docs/submission/devpost.md` "Hooks":
- Before: `` `pre-save-engine` runs the engine tests on save. I saw it run in Kiro IDE (see the video, 64 to 68 s). The other three are written, not seen firing. ``
- After: `` Two hooks fired in Kiro IDE when I saved an engine file, and the tests passed (see the video, 64 to 68 s). The other two are written, not seen firing. ``

Same change in: `README.md` Hooks row, `docs/kiro-story.md` ("Where Kiro features helped" and the Kiro IDE row), `blog-devto.md` ("Hooks" bullet), `devpost.md` "Kiro use". Name the two hooks. If the clip shows one hook, keep today's text and tell the board.

### Fix 2. MCP clip (M2). Owner must confirm first.

If the MCP clip shows a Kiro IDE answer from the server:
- `README.md` MCP row. Before: `Not seen running inside Kiro IDE.` After: `Seen answering inside Kiro IDE (video clip).`
- `devpost.md` "MCP?". Before: `I have not seen it run inside Kiro IDE.` After: `I recorded it answering a question inside Kiro IDE (see the video).`
- Remove `The Crew app and the MCP server have not been run inside...` to `The Crew app has not been run inside a live Kiro Crew.` (README, Devpost, blog Limits, crew README).
- `video-script.md` Notes. Before: `Keep it out unless you record it running.` After: delete the line and add a row `MCP: ask Kiro IDE for a debt verdict` in the 55-72 s block (cut clip 2 to 3 s to keep time).

### Fix 3. `docs/kiro-story.md` first lines (Hook 7.0)

- Before: `This is a plain build log for the Kiroween 2026 write-up.`
- After: `Debt Reaper draws your subscriptions and old debts as ghosts and fog. This is the log of how it was built. It is a plain build log for the Kiroween 2026 write-up.`

### Fix 4. `docs/submission/crew-app-form.md` first line (Hook 6.6)

- Before: `Debt Reaper Crew is a Kiro Crew app that watches your debts and subscriptions on your own computer.`
- After: `Once a week, Debt Reaper Crew reads your own CSV and tells you only if a debt deadline or a renewal is close. No bank login. Nothing leaves your computer.`

Same change as the first line of `crew-app/FEATURE.md`.

### Fix 5. `docs/submission/social.md` Variant 1 hook (6.6 to 7.4)

Opens with a product sentence. Open with the number the app shows.
- Before: `#KiroweenHackathon26 Debt Reaper draws your subscriptions and old debts as a graveyard. What I like most about Kiro:`
- After: `#KiroweenHackathon26 People guess $86 a month on subscriptions. Itemized it is $219 (C+R, US survey). I drew mine as a graveyard. What I like most about Kiro:`

Recount; it will pass 280 once the link counts as 23. Cut `Try it:` to the link only. Also the tech-writer score on social (6.6) falls because variant 3 lists `264 unit tests, 21 browser tests, 0 axe problems`. Before: that sentence. After: `Nobody except me has tried it yet, and the legal rules are marked UNVERIFIED.`

### Fix 6. Task codes mean nothing to judges (`devpost.md`)

`R1 to R5, G1, G2, F1 to F4, K1, K2, S1` and `Fixed in F4`.
- Before (Workers bullet): `One worker per task (R1 to R5, G1, G2, F1 to F4, K1, K2, S1).`
- After: `One worker per task, 17 tasks in all (R = build rounds, G = extras, F = fix rounds, K = Crew app, S = specs).`
- Before: `Fixed in F4.` After: `Fixed in the fourth fix round.`

### Fix 7. Hard words for a non-native reader (Plain-English 7.2 on README)

- `devpost.md` Property tests. Before: `annualization is linear and monotonic` After: `yearly cost grows in a straight line with the price`. Before: `ghost opacity never falls as unused time grows` After: `a ghost never gets less pale as unused time grows`.
- `kiro-story.md` timeline. Before: `EARS specs` After: `specs in a fixed sentence format`.
- `README.md` "Limits". Before: `Limitation rules for India, California and Texas` After: `Time-limit rules for India, California and Texas`.

### Not scored as a fix, but check before you submit

- `kiro-story.md` "Hooks showed as disabled once in another project": the source is only a note in `review-3.md` and `review-4.md`. Before: `**Hooks showed as disabled once** in another project.` After: delete the line, or keep it only if you saw it (it does not help the entry).
- `video-script.md` says "about 2 words per second", but `wf1-report.md` counts 154 words for 110 s (1.4 per second). That is fine. Change `about 2 words per second` to `about 1.5 words per second`.

## Claims not backed by a source

| # | Claim | Where | Status |
|---|---|---|---|
| V1 | "I saw it run in Kiro IDE" (one hook) | Devpost, blog, README | Owner says two hooks fired. Needs the clip. See M1. |
| V2 | "A hook cannot block a commit" | Devpost, blog, story | Source is the project's own note (`review-3.md`/hook work). Not checked against Kiro docs. Say "In my tests a hook only warned" if unsure. |
| V3 | "Hooks showed as disabled once in another project" | story | Only a review note. Fix: cut. |
| V4 | "Lighthouse 93 to 96, 100, 96" | all | From before the F rounds; the files say so. Backed by `g1-report.md`/`r4b-report.md`. Not re-run. |
| V5 | "$654 to $468" | video, review | Backed by `review-4.md` tour run only. Check on camera (already noted). |
| V6 | Deadline "Dec 4 2026 14:00 PT" | `CHECKLIST.md` | Secondary source. Marked so. |
| V7 | UK link text | Devpost, blog | Text matches `impact.md` fact 5. Link was not re-fetched. |

Checked and backed this round: 4 specs / 60 tasks, 7 steering files, 4 hooks (counted in `.kiro`), 17 tasks list, first commit 27 Nov (`a600ca4`), `design.md` and `tasks.md` in `2789af8`, no `Licence`/`Itemised` left, U10 cron note (`crew-app/app.json` has no `agent` key per `wf1-report.md`).

## What the board did not check

- No test, fps or Lighthouse run. The live URL and repo URL were not opened.
- The owner's clips were not watched. M1 to M3 rest on the brief.
- Scores are one reader's judgement for each role, not 10 real people.

## Ceiling

Remaining fixes 1 to 7 would move devpost and blog to about 8.5, README and story to about 8.2, video to about 8.0. Social and form stay near 7.5 to 7.8. The only way to reach 9 is a real human moment (a true personal example) and a published video and blog.
