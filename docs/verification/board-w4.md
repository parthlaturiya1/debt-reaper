# Board W4: writers' board, round 4 (final pre-push score)

Review only. Nothing edited, committed or pushed. Reviewed commit: `78a4a34`. Same 10 personas as W1 to W3. Scores are the board's judgement (1 to 10), not measurements.
Checked against: `proof.json`, `f7-report.md`, `f6-report.md`, `review-6.md`, `s1-report.md`, `.kiro/` (4 hooks, 7 steering files, 4 specs), `git log` (66 commits), `wf3-report.md`, `wf4-report.md`, and the owner facts in the brief.

## Scores per document: W1 -> W2 -> W3 -> W4

| Document | W1 | W2 | W3 | **W4** | Change vs W3 | Main reason |
|---|---|---|---|---|---|---|
| `README.md` | 7.5 | 8.0 | 8.2 | **8.4** | +0.2 | Numbers match `proof.json`. MCP line right. No video, no own words. |
| `docs/kiro-story.md` | 7.3 | 7.9 | 8.3 | **8.1** | -0.2 | Proof table is stale (272 / 19 files). Timeline stops at WF2. No review 5 or 6. |
| `docs/submission/devpost.md` | 7.6 | 8.2 | 8.5 | **8.4** | -0.1 | Stale 272, 98, 7.58, "five reviews", "16 tasks". Video link missing. |
| `docs/submission/blog-devto.md` | 7.9 | 8.3 | 8.5 | **8.4** | -0.1 | Same stale numbers. `[OWNER-WORDS]` is still a placeholder. |
| `docs/submission/social.md` | 6.9 | 7.4 | 7.6 | **7.7** | +0.1 | V2 now has the number. `[OWNER-WORDS]` open. |
| `crew-app-form.md` + `FEATURE.md` | 6.7 | 7.3 | 7.8 | **7.8** | 0.0 | Honest, but "not yet run live" and no clip. |
| `docs/submission/video-script.md` | 6.9 | 7.7 | 8.0 | **8.0** | 0.0 | Lines 32 and 33 disagree about MCP. MCP row is not in the table. |
| `crew-app/README.md` | 6.9 | 7.7 | 8.0 | **8.0** | 0.0 | Example paragraph is cut in two. Example not confirmed. |

Set average: W1 7.2, W2 7.9, W3 8.1, **W4 8.1** (8.12). Nothing is at 9. The set did not rise this round because WF4 synced the README to `proof.json` but not the story, Devpost or blog (see "Wrong claims"). Fix those and the text-only ceiling is about 8.5 (table at the end).

## Persona means (W4, mean over the 8 documents)

| Persona | Mean | Lowest document | Still wants |
|---|---|---|---|
| Devpost judge | 8.1 | social 7.4 | A working video link and live link |
| Tech journalist | 8.0 | form 7.4 | One line on why Kiro Crew mattered |
| dev.to editor | 7.9 | social 7.2 | A personal opening in the blog |
| Pitch coach | 8.0 | social 7.4 | A real moment from the owner |
| Copy editor | 8.3 | form 7.8 | Stale numbers gone; one broken paragraph fixed |
| Technical writer | 8.0 | story 7.6 | One set of numbers in every file (`proof.json`) |
| UX writer | 8.1 | form 7.6 | Shorter Devpost page (1,828 words) |
| Plain-English editor | 7.9 | devpost 7.6 | Fewer hard words in Devpost |
| Legal/compliance | 8.4 | social 8.0 | Say how hooks were counted (see "Hook claim") |
| Video storyteller | 7.8 | video 7.6 | No face or voice yet. MCP row missing. |

Mean of the ten: 8.1.

## What WF3 and WF4 fixed (checked in the files)

| Item | Result |
|---|---|
| MCP lines | Now match the owner's confirmed clip in README (l.62), story (l.54), blog (l.44), Devpost (l.118), crew README (l.67). WF4's "Not seen" text was replaced in `b2659b7`. Good. |
| Hook line | Same words in README, story, blog, Devpost: "2 hooks triggered ... tests passed". Fine. |
| README numbers | 273 unit (20 files), 34 browser, 0 foreign, 59.9 / 60 fps, Lighthouse 100 / 100 / 91, perf 99. All match `proof.json` and `f7-report.md`. |
| README score table | Review 5 and 6 rows match `review-6.md` (7.55). |
| Start date | Devpost now says 30 Oct from a secondary source and says the rules page was not opened. Fine. |
| Placeholders | `[VIDEO-LINK]`, `[OWNER-WORDS]`, `CREW-CLIP`, "(works after the push)" are all visible and honest. Nothing invented. |
| Social V2 | Has $86 / $219. |

## Wrong claims (now false or stale). Fix before push

| # | Where | Says | Source says | Fix (before -> after) |
|---|---|---|---|---|
| X1 | `devpost.md` ("Accomplishments") | `272 unit tests and 34 browser tests pass ... (f6-report.md)` | `proof.json`: 273 unit (20 files), `f7-report.md` | `272 unit tests` -> `273 unit tests`; `f6-report.md` -> `f7-report.md` |
| X2 | `blog-devto.md` ("Proof") | `272 unit tests and 34 browser tests pass` | 273 | `272 unit tests` -> `273 unit tests` |
| X3 | `kiro-story.md` section 6 table | `272 passed (19 files)`, source `f6-report.md`; Lighthouse `Performance 88 to 98 ... (98 on a quiet run)`, `f6-lighthouse.json` | 273 (20 files); perf 99 on the latest run (`f7-lighthouse.json`) | `272 passed (19 files)` -> `273 passed (20 files)`; `f6-report.md` -> `f7-report.md` for unit, browser, 0 requests; Lighthouse `...88 to 98 ... (98 on a quiet run)` -> `...99 on the latest run (88 to 98 in the three before)`, source `f7-report.md`, `f7-lighthouse.json` |
| X4 | `devpost.md`, `blog-devto.md`, `kiro-story.md` | `Lighthouse ... Performance was 88 to 98 ..., and 98 on a quiet run`; blog "swung ... from 62 to 98"; Devpost/story "latest three runs scored 88, 98 and 98" | README says 99 latest, 62 to 99 | Use README wording: `performance 99 on the latest run (88 to 98 in the three before; depends on machine load)`; blog `62 to 98` -> `62 to 99`; `latest three runs scored 88, 98 and 98` -> `latest four runs scored 88, 98, 98 and 99` |
| X5 | `devpost.md`, `blog-devto.md` (Process), `kiro-story.md` section 4 and score table | `6.40, 6.80, 7.09, 7.50, 7.58`; `rose from 6.40 to 7.58 over five reviews` | README and `review-6.md`: review 5 = 7.59, review 6 = **7.55** | `6.40, 6.80, 7.09, 7.50, 7.58` -> `6.40, 6.80, 7.09, 7.50, 7.58, 7.59, 7.55`; `rose from 6.40 to 7.58 over five reviews` -> `rose from 6.40 to 7.55 over six reviews (best 7.59)`. Story table: add rows `Review 5 | 7.59` and `Review 6 | 7.55`. |
| X6 | README (Kiro table, "16 small tasks"), story (2 places), Devpost, blog | `16 build tasks` / `16 small tasks` | README's own list is R1-R5, R4b, G1, G2, F1-F5, K1, K2, S1 = 16. `git log` also has F6 and F7 (both are worker tasks, F6 `b812ebd`, F7 `78a4a34`) = **18** | `16` -> `18`; README list `F1 to F5` -> `F1 to F7`; Devpost note `(R = ..., F = fix rounds ...)` unchanged. |
| X7 | README, Devpost (x2), blog, video-script table | `4 specs, 60 tasks, 54 ticked` | `.kiro/specs/*/tasks.md`: 64 boxes, 58 ticked (top-level lines only: 55 and 49). `s1-report.md` says 54 + 6 = 60. Not reproducible from the files now. | Pick the count a judge can redo: `4 specs, 64 task boxes, 58 ticked`. Story section 5 `36 tasks` / `24 tasks` -> `39 task boxes` (engines) and `25` (UI). If the owner wants 60/54, say "at S1". |
| X8 | `video-script.md` lines 32 and 33 | Line 32: MCP is recorded, "use it in the 40-54 s block". Line 33: add a row "only if a re-recorded clip ... Not in the table now." | Owner: MCP clip is recorded and confirmed | Delete line 33. Add the MCP row to the table (see fix V1). |
| X9 | `kiro-story.md` timeline | Last row ends at WF2 and "writers boards W1, W2 and W3" | Commits since: `2eb8d56`, F6 `b812ebd`, WF3 `2c29bfc`, WF4 `5e7539a` / `88635d7` / `b2659b7`, F7 `ef1ca04`..`78a4a34` | Add a row: `11-28 21:xx | F6, WF3, WF4, F7 | Fit at 1366x768, ghost names, PNG fonts, review 6, write-up fixes, proof sync, MCP clip lines.` (take times from `git log`). |

## Hook claim (not wrong, but a judge may ask)

All files say: "Kiro IDE reported 2 hooks triggered when the agent edited an engine file". The repo has one hook whose matcher fits an engine file: `pre-save-engine` (`src[\\/]engine[\\/].*\.ts$`). `pre-save-ui` and `decoration-audit` match `src/ui/`. `pre-commit-warn` matches `shell`. The `.kiro` files do not explain a second hook on an engine file. The sentence rests on the owner's clip only. Keep it only if the clip shows "2 hooks triggered". If the clip names them, write the two names. If it shows one, change every file to "1 hook triggered". Files: README l.61, story l.35 and l.53, blog l.42, Devpost l.47 and l.109, video-script, CHECKLIST.

## Honesty gap (small)

`f7-report.md` says a first Lighthouse try in full headless Chrome (`--headless=new`) scored performance 67 (TBT 4,549 ms) and was overwritten. No write-up mentions it. README says "No code cause was found" and Limits say software rendering. Add one clause so a reader of `f7-report.md` is not surprised: README Proof note after `depends on machine load` add `; one run in a different headless mode scored 67 and was not kept`. Devpost and blog can stay as they are if they keep "depends on machine load".

## Fixes to reach the text ceiling (10 max)

| # | File | Before | After |
|---|---|---|---|
| 1 | `devpost.md`, `blog-devto.md`, `kiro-story.md` | `272 unit` / `272 passed (19 files)` / Lighthouse `98 on a quiet run` | `273` / `273 passed (20 files)` / `99 on the latest run` (X1 to X4) |
| 2 | same three | `7.58 ... five reviews` | `7.55 ... six reviews (best 7.59)`; story table gets rows 5 and 6 (X5) |
| 3 | README, story, Devpost, blog | `16` tasks | `18` tasks; README list `F1 to F7` (X6) |
| 4 | README, Devpost, blog, video-script, story | `60 tasks, 54 ticked` | `64 task boxes, 58 ticked` (X7) |
| 5 | `video-script.md` | Line 33 "Not in the table now" | Delete line 33. Add table row `44-47 s | Kiro IDE clip 4: ask for a debt verdict, evaluate_debt answers | "I ask Kiro for a debt verdict. The engine answers." | "MCP: evaluate_debt" | Kiro IDE clip 4`. Shorten clip 2 to 3 s (`44-47` -> steering at 47-50 etc.): move times so the Kiro block is 40-57 s and the Crew row starts at 57 s. Update "Share of time" to 17 s. |
| 6 | `kiro-story.md` timeline | Ends at WF2 | Add F6, WF3, WF4, F7 row (X9) |
| 7 | `crew-app/README.md` l.13-14 | `...or delete this example.]` newline ` A limitation date or a renewal passes quietly.` | Put the example after the whole paragraph: move the "Example ..." line below ` ...so a missed date can cost money.` as its own paragraph. This removes the cut sentence. |
| 8 | README Proof note | `...depends on machine load). No code cause was found.` | add the 67 clause (see "Honesty gap") |
| 9 | `devpost.md` | 1,828 words | Cut the `## What we learned` section (3 bullets repeat "Challenges") and the "Property-based tests?" examples list to one sentence. Saves about 90 words. |
| 10 | `social.md` V1 | `[OWNER-WORDS: ...] What I like most about Kiro: specs and steering.` | Keep as a placeholder, but add the count for V1 without the tag (about 255). Recount after the owner edits. Text only; no proof gain. |

After fixes 1 to 10: README 8.6, story 8.5, Devpost 8.7, blog 8.6, social 7.9, form 7.9, video 8.4, crew README 8.2. Set about 8.4.

## Points capped only by owner proof

| Capped item | Documents | Points held back | Exact proof that lifts it |
|---|---|---|---|
| Video link | Devpost, README, blog, social, CHECKLIST | 0.3 to 0.5 each (Proof, Hook) | Public YouTube URL, under 3 min. Paste in `devpost.md` l.5 and l.97 (`[VIDEO-LINK]`), `README.md` l.5, `CHECKLIST.md` l.7. Video must show the hook clip, MCP clip and Crew clip, because the text cites "video, 47 to 54 s". |
| Live link | README, Devpost, blog, social, form | 0.3 to 0.5 each | `git push`, wait for Pages, open `https://parthlaturiya1.github.io/debt-reaper/?tour=1` and see it load. Then delete "(works after the push)" in README l.5 and Devpost l.5. |
| Owner's own words | blog (`[OWNER-WORDS]` l.14), social (V1), README, story, Devpost | Story 0.5 to 1.0 each (biggest cap) | 2 to 4 true sentences, in the owner's English, about why this matters to the owner. Plain mistakes are fine. |
| Hook clip text | README, story, Devpost, blog, video | Proof 0.2 to 0.4 | The clip must show "2 hooks triggered" and tests passing. If it names the hooks, name them in the text. |
| Crew app clip | form, FEATURE, crew README, video 54-70 s | Proof 0.5, Hook 0.3 | Run steps 4 to 8 in `crew-app/README.md` (`kirocrew app install ./crew-app`, enable, "run the weekly watch" with today 2026-12-01). Record 30 s. If it returns 2 alerts, apply the `CREW-CLIP` text in 3 files (`crew-app-form.md` l.23, `FEATURE.md` l.15, `crew-app/README.md` l.13). If not, delete the "2 alerts" example. Also update the "not yet run" lines in README (l.65, Limits), Devpost, blog, story, form, crew README. |
| Official rules page and deadline | Devpost (30 Oct), CHECKLIST (Dec 4 14:00 PT) | Legal 0.2 | Owner opens the official rules page. The text says it was not opened. |
| Real users | all | Story and Proof 0.2 | Five people try the tour. Listed as a next step, not claimed. Do not claim it. |

## Projected scores

| Document | W4 now | After fixes 1 to 10 | After fixes plus owner proof (video, live link, own words, clips) |
|---|---|---|---|
| README | 8.4 | 8.6 | about 9.0 |
| `kiro-story.md` | 8.1 | 8.5 | about 8.9 |
| `devpost.md` | 8.4 | 8.7 | about 9.2 |
| `blog-devto.md` | 8.4 | 8.6 | about 9.1 |
| `social.md` | 7.7 | 7.9 | about 8.5 |
| Crew form + FEATURE | 7.8 | 7.9 | about 8.7 |
| `video-script.md` | 8.0 | 8.4 | about 8.9 |
| `crew-app/README.md` | 8.0 | 8.2 | about 8.8 |

Honest ceiling: Devpost, blog and README can reach 9 with all proof. Story, video and Crew documents stop near 8.9. Social and the Crew form stay under 9 because they are short and depend on the owner's words and the Crew clip. No 10: that needs real viewers.

## Not checked

- No URL opened. No clip watched. The hook, MCP and Crew facts rest on the brief.
- No test, fps or Lighthouse run. Numbers were compared with `proof.json` and `f7-report.md` only.
- Task-box counts were made with a line match on `- [ ]` and `- [x]`; indented sub-items counted separately. Recount before you pick the final wording.
- Scores are one reader's judgement per role, not 10 real people.
