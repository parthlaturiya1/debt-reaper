# WF5 report: board W4 fixes

Docs only. Local commit, no push, no branch switch. Placeholders `[OWNER-WORDS]`, `[CREW-CLIP]`, `[VIDEO-LINK]` untouched.

## Wrong claims (X1 to X9)

| # | File | Before | After | Source |
|---|---|---|---|---|
| X1 | devpost.md | 272 unit tests, `f6-report.md` | 273 unit tests, `f7-report.md` | `proof.json`, `f7-report.md` |
| X2 | blog-devto.md | 272 unit tests | 273 | same |
| X3 | kiro-story.md s6 | 272 (19 files), f6 sources, Lighthouse 88 to 98 (98 quiet) | 273 (20 files), `f7-report.md`; Lighthouse 99 latest (88 to 98 in the three before), `f7-lighthouse.json` | `proof.json` |
| X4 | devpost, blog, story | "98 on a quiet run"; blog "62 to 98"; "latest three runs 88, 98, 98" | "99 on the latest run (88 to 98 in the three before)"; "62 to 99"; "latest four runs 88, 98, 98 and 99" | README, `proof.json` |
| X5 | devpost, blog, story | 6.40 ... 7.58, "five reviews" | 6.40 ... 7.58, 7.59, 7.55, "six reviews, best 7.59"; story table rows Review 5 (7.59) and 6 (7.55) | `review-6.md` |
| X6 | README, story, devpost, blog | 16 tasks; README `F1 to F5` | 18 tasks; `F1 to F7` | `git log` subjects: R1-R4, R4b, R5, G1, G2, F1-F7, K1, K2, S1 = 18 (D1 and WF1-WF4 are write-up tasks, not counted) |
| X7 | README, devpost, blog, video, story | board said 64 boxes, 58 ticked | **Left at 60 tasks, 54 ticked** | My recount of every `- [ ]` and `- [x]` line in `.kiro/specs/*/tasks.md`: haunted-ui 22+2, limitation 11+1, priority 9+2, renewal 12+1 = 54 ticked, 6 open, 60 boxes. Top-level lines only: 49 and 6 = 55. The board's 64 and 58 do not reproduce. Story "36 engine tasks, 24 UI" also matches (13+12+11, 24). |
| X8 | video-script.md | line 33 "Not in the table now" | Line 33 deleted. MCP row added at 54-58 s. Crew row now 58-74 s, text card 74-82 s, end 82-90 s. Share of time: Kiro IDE 18 s, Crew 16 s, 34 of 90 s. | owner: MCP clip confirmed |
| X9 | kiro-story.md timeline | ended at WF2 | Added rows for WF3, F6, review 5, WF4 (20:59 to 21:20) and F7, review 6, W4 (22:05 to 22:23) with commit ids; table gets Writers W4 8.1; "Caps" link now `board-w4.md` | `git log` to `78a4a34` |

Hooks: wording kept as "Kiro IDE reported 2 hooks triggered ... engine tests passed". Second hook not named.

## Other W4 fixes

| # | Fix |
|---|---|
| 5 | Video table, see X8. |
| 7 | `crew-app/README.md`: the example moved below the full paragraph. |
| 8 | README Proof note: added "one run in a different headless mode scored 67 and was not kept". |
| 9 | devpost.md: "What we learned" cut to one sentence; property-test examples cut to one. About 1,830 to 1,790 words by a plain split (not a fixed count). |
| 10 | social.md: not changed (placeholder file; no owner words yet). |

## Counts

- Unit 273 (20 files), browser 34, Lighthouse 99/100/100/91, fps 59.9/60 (`proof.json`).
- Reviews: 6.40, 6.80, 7.09, 7.50, 7.58, 7.59, 7.55.
- Tasks 18. Specs 4, 60 boxes, 54 ticked.

## Not done

- Cut in devpost is smaller than the board's 90 words. Devpost is still long.
- No URL opened, no clip watched, no test run, no re-score.
- Review 6 commit id not found in `git log`; the story names review 6 without one.
- Board W4 itself is untracked and not committed by me.
