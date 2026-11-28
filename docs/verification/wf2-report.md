# WF2 report: board W2 fixes and a deeper pass on the write-ups

Scope: docs only. Edited: `README.md`, `docs/kiro-story.md`, `docs/submission/*` (devpost, blog, social, crew-app-form, video-script, CHECKLIST), `crew-app/README.md`, `crew-app/FEATURE.md`, this file. No push, no branch switch. Sources: `board-w2.md`, `board-w1.md`, `wf1-report.md`, `f5-report.md`, `f5-fps.json`, `impact.md`.
Scores were NOT re-run. Nobody has re-scored these files. Board W2 said the ceiling without a real human moment and a published video is about 8 to 8.5 (`board-w2.md`, "Ceiling"). I do not claim 9 or 10.

## Lead rulings applied

| Item | What I did |
|---|---|
| Fix 1 hooks | Every file now says: "Kiro IDE reported 2 hooks triggered when the agent edited an engine file, and the engine tests passed." The second hook is not named. "The others are written, not seen firing" stays. Files: README, story (2 places), Devpost (2 places), blog, video row 47-54 s, CHECKLIST. The video clip time moved from 64-68 s to 47-54 s because the video is now 90 s. |
| Fix 2 MCP | Wording kept honest ("not seen running inside Kiro IDE"). The HTML comment `<!-- MCP-CLIP: if confirmed, replace with "I recorded it answering inside Kiro IDE" -->` sits beside each MCP line: README (2), story, blog, Devpost (2), video notes, crew README, plus a CHECKLIST line that says to search for `MCP-CLIP`. |
| Fix 3 story first lines | Done. The story now opens with the $86 / $219 number, then "Debt Reaper draws that hidden money as ghosts and fog. This is the log of how it was built." |
| Fix 4 form first line | Done in `crew-app-form.md` and `FEATURE.md`: "Once a week, Debt Reaper Crew reads your own CSV and tells you only if a debt deadline or a renewal is close. No bank login. Nothing leaves your computer." |
| Fix 5 social | Variant 1 opens with the number. Variant 3 test-count sentence replaced by "Nobody except me has tried it yet, and the legal rules are marked UNVERIFIED." |
| Fix 6 task codes | Devpost: "16 build tasks in all (R = build rounds, G = extras, F = fix rounds, K = Crew app, S = specs)". "Fixed in F4" is now "Fixed in the fourth fix round". |
| Fix 7 hard words | Property-test wording, "specs in a fixed sentence format (EARS)", "Time-limit rules" done. |
| Checks | "Hooks showed as disabled once" line deleted (V3). Video "about 2 words per second" is now "about 1.5". |
| V2 | "In my tests a hook only warned; it did not block a commit." in story, Devpost (2), blog. |
| V4 to V7 | V4: Lighthouse now reports the latest run (F5) and the range. V5: still labeled "check on camera". V6, V7: unchanged (CHECKLIST, `impact.md` fact 5). |

## Deeper pass, per file

| File | Changes |
|---|---|
| `README.md` | Opens with the $86 / $219 number from `impact.md` fact 1, then the tour link. New "What it is" bullets. Proof table updated to F5 numbers. One line points to the writers boards (7.2, then 7.9). Task codes list now includes R4b and F5 (16 tasks). |
| `docs/kiro-story.md` | Numbered sections follow one arc: 1 problem and idea, 2 who did what, 3 timeline (D1, WF1, F5 added), 4 process, 5 Kiro features, 6 proof and score journey table, 7 what did not work, 8 human to-dos, 9 what it does not claim. "Tour proof numbers are typed constants" is replaced: F5 generates them from the reports. |
| `devpost.md` | First line is the number. Numbers moved to F5. Lighthouse given as a range. Source rows for facts named. Hooks, MCP, property-test lines rewritten. Limits: stale "typed constants" line removed. |
| `blog-devto.md` | New "Proof" section (F5 numbers). Hooks and MCP paragraphs added. Cut from 924 to 896 words. |
| `social.md` | Variant 1 starts with $86 / $219. Link-only call to action. Variant 3 test counts removed. |
| `crew-app-form.md`, `FEATURE.md` | New first line. Form text 270 words (limit 300). FEATURE.md 287 words. |
| `video-script.md` | Cut from 110 s to 90 s: "Haunt yourself" row dropped, rows shortened, Crew clip 16 s. Hook row says "2 hooks triggered". Share of time: Kiro IDE 14 s, Crew 16 s, 30 s of 90 s. |
| `crew-app/README.md` | Top line adds "No bank login. Nothing leaves your computer. 19 tests cover it" (`k2-report.md`). "Time-limit rules" wording. MCP limit line with switch comment. |
| `CHECKLIST.md` | Hook line updated to the ruling; new MCP clip line. |

## Counts

| Item | Limit | Count |
|---|---|---|
| Blog body (no images, no comments) | 700 to 900 words | 896 |
| Crew form feature text | 300 words | 270 |
| `FEATURE.md` | 300 words | 287 |
| X Variant 1 (link as 23) | 280 chars | 255 |
| X Variant 2 (link as 23) | 280 chars | 196 |
| Video voice-over, all rows | fits 90 s | 137 words, 1.5 words per second |
| Whole files (words) | none | README 1123, story 1627, Devpost 1860, social 284, form file 400 (with owner notes), video 812, crew README 829 |

Voice-over rows run 0-5 s (11 words) and 47-54 s (13 words) fast. Read it once with a timer.

## Number consistency (all files)

| Number | Value used everywhere | Source |
|---|---|---|
| Unit tests | 267 (18 files) | `f5-report.md` |
| Browser tests | 28, axe 0 | `f5-report.md` |
| Requests to other sites | 0 | `f5-report.md` |
| fps, whole tour | 59.6 desktop, 59.8 phone (headless, software rendering) | `f5-fps.json` |
| Lighthouse | a11y 100, best practices 100 (F5); performance 77 busy, 93 to 96 quiet; 62 to 96 across all runs | `f5-report.md`, `r4b-report.md`, `g1-report.md`, `f1-report.md` |
| Specs / steering / hooks | 4 specs, 60 tasks, 54 ticked / 7 / 4 | `.kiro/` |
| Engine tests first | 148 written, 143 failed | `r1-report.md` |
| App board overall | 6.40, 6.80, 7.09, 7.50, 7.58 | `review-4.md` |
| Writers board | 7.2 (W1), 7.9 (W2) | `board-w1.md`, `board-w2.md` |
| Build tasks | 16 (R1-R5 incl. R4b, G1, G2, F1-F5, K1, K2, S1), counted from `git log` prefixes. Old text said 17. | `git log` |
| Crew app tests | 19 | `k2-report.md` |
| Survey | $86 vs $219, 42%, UK 155 million / nearly 10 million | `impact.md` facts 1, 2, 5 |

Old numbers 264, 21, 59.8/59.9 fps and "best practices 96" are gone from every file (grep). One tension: Lighthouse best practices was 96 in earlier runs and 100 in F5. Files give the latest.

## Not done or not checked

- No new board score. No test, fps or Lighthouse run. No URL opened (live site not deployed).
- No personal human moment added: no true example from the owner exists in any file. This is the main limit on Story.
- "16 tasks" is my count of commit prefixes. The earlier "17" had no source.
- Video 90 s is a script. No clip was recorded or timed.
- The owner still must confirm the hook clip shows 2 hooks, and decide the MCP switch.
