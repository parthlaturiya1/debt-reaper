# WF1 report: Board W1 fixes applied to the write-ups

Scope: docs only. Files edited: `README.md`, `docs/kiro-story.md`, `docs/submission/*` (new: `CHECKLIST.md`), `crew-app/README.md`, `crew-app/FEATURE.md`, this file. No push, no branch switch. Source: `docs/verification/board-w1.md`. Scores are not re-run; a new board must re-score.

## The 15 fixes

| # | Fix | Status | Where |
|---|---|---|---|
| 1 | False "design and tasks before code" | Done | README table; Devpost "Specs", "Spec-driven or vibe coding?"; blog "Requirements and tests first"; story process step 1 and Specs bullet. All say: requirements first, then 148 failing tests, then engines; design.md and tasks.md added later in S1 (`2789af8`, 11-28 19:22); UI spec after first UI |
| 2 | Devpost draft notes, theme fit, new project | Done | Notes moved to `docs/submission/CHECKLIST.md`. "(Owner: ...)" texts removed. Theme-fit line and "New project" line (first commit 27 Nov, after 30 Oct) added. Video link is still `TODO` (owner) |
| 3 | Video hook and counts | Done | New hook; rows 0-5 s, captions; "130 / 150 words" lines removed; word count is in this report |
| 4 | UK figure | Done | Devpost Inspiration and blog. Backed by `impact.md` facts 5 (VERIFIED). The UK 14-pound saving is not used. No "in force" claim |
| 5 | Legal hedge | Done | Blog, Devpost, story: "Secondary sources say ... no statute page was read, no lawyer has checked". The click-to-cancel line was deleted from Devpost Limits |
| 6 | `crew-app/README.md` | Done | Summary on top. User paths removed (`cd <your clone>`, `./crew-app`). Python path moved to a generic note. "Why a crew app" moved above the folder table. The clip plan moved to CHECKLIST |
| 7 | `crew-app-form.md` | Done | Status sentence now inside the form text. "verified" changed to "tested". Cut from 282 to 257 words (about 250) |
| 8 | `social.md` | Done | "team" changed. Variant 1 rewritten (specs and steering, Crew, no test counts), 253 chars with the link as 23. Variant 2 is 200. Motion-clip line and one-URL line added |
| 9 | `kiro-story.md` | Done | Commit-time note added. Owner row reworded. One-line summary on top; "17 tasks" |
| 10 | README opening | Done | Plain first paragraph, 30-second tour line first, "(goes live after deploy)" removed, CSP bullet cut to one line |
| 11 | Blog title and human line | Done | Title: "I drew my subscriptions and old debts as a graveyard (built with Kiro, for Kiroween 2026)" (98 chars). The board's personal example ("a gym I left in March") was NOT used, because it is not a true fact I can back. I used "I wanted to see that kind of money, so I drew it as ghosts" |
| 12 | "Saw it fire" wording | Done, owner to confirm | All files now say the owner reports it ran in Kiro IDE and no worker saw it. Devpost and blog use "I saw it run" (the owner's voice) and point to video clip 3. CHECKLIST gives the fallback text if the clip fails |
| 13 | Video Kiro/Crew share, captions | Done | Crew clip 72-95 s, "what did not work" card 95-100 s, end at about 110 s. Captions 5 words or fewer. Kiro IDE 17 s + Crew 23 s = 40 s of 110 s |
| 14 | US spelling, one voice | Done | Itemized, license, annualization, labeled. Devpost now uses "I". README and story keep "the owner" in tables |
| 15 | Limits said once | Done | "No real user" now sits in Limits only, with a "next step" (5 people try the tour) in What's next, blog and story |

## Unbacked claims (U1 to U10)

| # | Claim | How fixed | Source checked |
|---|---|---|---|
| U1 | Design and tasks before code | Fix 1 | `git log`: `a1056ef` (11-27 18:57) requirements; `2789af8` (11-28 19:22) design and tasks |
| U2 | "First-year student" | Changed to "a student" everywhere (blog, Devpost, social). "First-year" only if the owner confirms (CHECKLIST) | No file states the year. `kiro-story.md` already said "a student" |
| U3 | Hook "seen firing" | Reworded as the owner's report (Fix 12). Not removed, because the owner said it ran | `r5-report.md`: "Your brief. I did not see it myself." Needs the clip |
| U4 | Texas and California as fact | Hedged as "secondary sources say"; "found this" removed | `legal-and-powers.md` A1 (SECONDARY) |
| U5 | Worker count | "17 tasks" (R1 to R5, G1, G2, F1 to F4, K1, K2, S1). Story had no "20 workers" in the files I read | Task list in README |
| U6 | Property tests | Checked. Devpost now lists exactly the 6 `it(...)` names in `src/engine/properties.test.ts`: linear and monotonic annualization, order-independent sum (not claimed), monotonic ghost opacity, later activity never more time-barred, stable priority order, JSON round trip. "CSV round trip" is a separate test in `src/data/csv.test.ts` and kept | Both test files |
| U7 | Deadline Dec 4 14:00 PT | Moved to CHECKLIST, marked secondary | `legal-and-powers.md` |
| U8 | $654 to $468 | Kept for video; note says it comes from the review-4 tour run and must be checked on camera | `review-4.md` |
| U9 | 19 tests, 264 + 21, 59.8 fps, Lighthouse | Kept. Numbers match `f4-report.md` (264 tests in 17 files, 21 of 21), `f4-fps.json`. Lighthouse still labeled "run before the F-round changes". Not re-run by me | Reports |
| U10 | "Agent has no network tool" | Fixed: only the app's agent has none. The cron has no `agent` key in `crew-app/app.json`, so it runs on the default agent. Said so in README, FEATURE.md, Devpost, blog. Form text states only the agent claim | `crew-app/app.json`, `agents/reaper.json` (`"tools": []`), `k2-report.md` |

Also changed: "likely time-barred" wording replaced by plain text (README, Devpost, blog, video). "Verified engines" changed to "tested engines" in the form and FEATURE.md.

## Word counts (counted by script)

| Item | Words |
|---|---|
| Video voice-over, all rows | 154 (for about 110 s) |
| Crew form feature text | 257 |
| `README.md` | 1036 |
| `docs/kiro-story.md` | 1330 |
| `docs/submission/devpost.md` | 1725 |
| `docs/submission/blog-devto.md` | 924 |
| `docs/submission/social.md` | 297 |

## Not done or left for the owner

- Video link is `TODO`. Blog is `published: false`. No clip was recorded.
- Hook clip, "student" year, no Kiro CLI/Web use and "no powers" are the owner's facts (CHECKLIST).
- Powers: board noted `legal-and-powers.md` part B lists powers that fit. Left as "none claimed".
- Best Student Project fields (LinkedIn, email, school) go in the form (CHECKLIST).
- Live URLs and the GitHub repo were not opened (not deployed). The UK gov.uk link text was copied from `impact.md` and was not re-fetched.
- The board's own rewrite 2 example and "UK people lose most" opinion line were not used (not backed).
