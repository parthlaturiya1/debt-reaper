# Review 3: Board A (25), Board B (panel), Board C (6 senior), goal 9 on every criterion

Review only. No app code edited, nothing committed. Commit reviewed: `15aa63a`. Scores are my judgement from my own run and the screenshots, not measurements. Owner ruling applied: there is no real-user test, so its absence is not penalised. Contest: Kiroween 2026, Costume Contest.

## Bugs and regressions first

| # | Finding | Evidence | Severity |
|---|---|---|---|
| B1 | **A ghost can sit over the wrong stone.** After Haunt yourself added "Zombie Gym" (never used, $49.99/mo), its "unused 365d" ghost is drawn two rows up, directly above **iCloud 200 GB**, not above Zombie Gym. A reader links the ghost to iCloud. On a 390 px phone the same ghost sits above Zombie Gym (correct). | `deskM-after-sub.png` (my run), 1440x900 | Medium: the first thing a judge does is add their own item |
| B2 | **More menu stays open** after "Save graveyard as PNG" (button then reads "Less") and stays open when switching to Table view. It covers the "What should I deal with first?" button on desktop, and the Cancel/Keep buttons in Table view. My click on the Lantern button timed out for this reason. | `deskM-lantern-fail.png`, `deskM-table.png` | Low to medium |
| B3 | **Uncommitted noise in the engine file.** `src/engine/renewal.ts` has 5 added comment lines (`// haunted`, `// hook test`, ...). Known (owner's lines) but they are in the submitted engine. | `git diff --stat` | Low, but visible to a code judge |
| B4 | **Exported PNG is plainer than the app.** Stone names cut ("iCloud 200...", "Adobe Creat...", "Iron Peak Gy..."), ghosts are plain blue ovals with no tag, no fog. F3 report already says a ghost can overlap a stone. | `deskM-export.png` | Low, but this is the image people will share |
| B5 | Debt Fog with 7 debts: right columns are cut at the panel edge (scroll inside the stage). Oldest debts (before 2023) show only an "earlier than the scale" chip, so the most foggy debts show no fog. | `deskM-fog-added.png` | Low to medium |
| B6 | Untracked `docs/research/legal-and-powers.md` and `test-results/` appeared in the repo. Not mine. | `git status` | Info |

No regression found in the 4 earlier fixes: 0 console errors and 0 foreign requests in every run, no sideways scroll (1440/1440 and 390/390), no `--` in page text.

## What I ran

- `npm.cmd run build` ok (JS 289.9 kB, 90.7 kB gzip). `vite preview` on 127.0.0.1:4179 started from a throwaway script in `%LOCALAPPDATA%\Temp\r3`, stopped after (port in TimeWait only). One chromium.
- **Tour** `?tour=1`, desktop 1440x900 and phone 390x844. Caption order and time of change (desktop): intro 0.5 s ("$654 a year in ghosts"), Lantern 3.5 s, Cancel 7.0 s (headline `$468`), Reveal 10.5 s, Debt Fog 13.5 s ("2 of 5 debts are time-barred"), Cross 16.5 s ("14 days left to 10 days past"), Reaper card 20.0 s, end card 24.0 s ("Every ghost is a real financial fact."). Phone: same 8 steps, end at 23.7 s. Not run in reduced motion by me (F3 reports an e2e).
- **Manual run** (desktop normal, desktop reduced motion, phone): Haunt yourself subscription (headline `$654` to `$1253.88`, +$599.88, correct), Save PNG (real download `debt-reaper-graveyard-2026-11-28.png`, 164 kB, 1200x675), Reveal (key R), Cancel Netflix (headline `$1067.88`, a drop of $186), Haunt yourself debt (place list: India Art. 19, California CCP 337, Texas CPRC 16.004, "Another place (no rule loaded: the app cannot advise)"), Cross the boundary (date to 2026-12-25, label "14 days left", card with UNVERIFIED box, restart warning, plain gloss, Copy script, Close card), Table view. No `--` in text in all three.
- Reduced motion: same final text and values as normal. In the reduced run the headline read the final value at 400 ms (no count-down), as designed.
- Images: I opened my own 9 key shots (graveyard after add, Reveal, fog after add, crossing/card, table, export, phone) and relied on the F2/F3 reports for the other repo screenshots. **I did not open every one of the 29 files in `docs/screenshots`**; I looked at the ones listed above and judged the rest from F2/F3 text.
- I did not run the vitest or Playwright suites. Test counts below come from `f3-report.md` (256 vitest, 18 Playwright).
- Not run: the Lantern step by hand (my click was blocked by B2; the tour showed it), phone Reveal, MCP server inside Kiro IDE, real GPU, screen reader.

## What improved since review 2

1. **Judge tour**: 8 steps, 24 s, captions made from engine numbers. Best presentation gain.
2. **Haunt yourself**: the visitor's own item becomes a stone and changes the headline with correct maths. Debt form refuses to advise when no rule is loaded.
3. **Save PNG** share image (real download).
4. **Cited fact** under the headline (C+R Research, 2022, with source link).
5. Fog curve (opacity 0.89 at +10 d) and crossing banner; names whole; phone first screen; hedged verdict plus "Get free legal help"; no `--`.
6. All 4 specs now have requirements, design and tasks (S1). 256 vitest, 18 e2e, axe 0 per F3.

## Averages

| | Impact | Design | Tech+Kiro | Innovation | Presentation | Overall |
|---|---|---|---|---|---|---|
| R4 (boards-r4, A) | 6.40 | 6.80 | 6.50 | 6.40 | 5.90 | 6.40 |
| Review 1 (A) | 6.52 | 7.32 | 6.68 | 6.40 | 7.08 | 6.80 |
| Review 2 (A) | 6.64 | 7.48 | 7.28 | 6.80 | 7.24 | 7.09 |
| Review 2 (C) | 6.17 | 7.17 | 6.67 | 6.83 | 6.50 | 6.67 |
| **Now (A, 25)** | **7.16** | **7.64** | **7.32** | **7.40** | **8.00** | **7.50** |
| **Now (C, 6)** | **6.83** | **7.83** | **7.17** | **7.50** | **6.83** | **7.23** |
| Gap to 9 (A) | 1.84 | 1.36 | 1.68 | 1.60 | 1.00 | 1.50 |
| Gap to 9 (C) | 2.17 | 1.17 | 1.83 | 1.50 | 2.17 | 1.77 |

Board A rose most on Presentation (+0.76, the tour) and Innovation (+0.60). Board C Design (7.83) is now above Board A; Board C Presentation stays 6.83 because there is still no video. Board C earlier had no review-1 row (not recorded in review-2 either).

## Board A: 25 judges

Scores I / D / T / N / P.

| # | Judge | I | D | T | N | P | Avg | Improved | Still disappoints | Fix |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon veteran | 7 | 8 | 8 | 8 | 9 | 8.0 | Tour gives a 24 s story | Kiro proof not on screen | Kiro closing card in tour (see fix 5) |
| 2 | AWS/Kiro PM | 7 | 8 | 8 | 7 | 7 | 7.4 | 4 full specs, 4 hooks, MCP, steering rows | Nothing in the entry shows Kiro working | Video segment (proof list P2) |
| 3 | Motion designer | 7 | 8 | 8 | 8 | 8 | 7.8 | Fog wall, crossing banner | Oldest debts show no fog (B5) | Show fog for pre-scale debts |
| 4 | Typographer | 6 | 8 | 7 | 7 | 8 | 7.2 | Names whole | PNG names cut (B4) | 2-line names in PNG |
| 5 | Game art director | 7 | 7 | 7 | 8 | 8 | 7.4 | Layout fills stage | Ghost over wrong stone (B1) | Ghost x tied to its stone |
| 6 | Screen-reader auditor | 7 | 8 | 8 | 7 | 7 | 7.4 | Tour caption is a live region, Esc stops | No NVDA run | Proof P5 |
| 7 | India consumer-law lawyer | 7 | 8 | 7 | 7 | 7 | 7.2 | Hedged verdict, restart warning | Rules UNVERIFIED | Keep UNVERIFIED, say so in video |
| 8 | US FDCPA attorney | 7 | 7 | 7 | 7 | 7 | 7.0 | "Get free legal help" | Only 2 US rules | Optional sourced line |
| 9 | Debt-stressed 45-year-old | 8 | 7 | 7 | 7 | 8 | 7.4 | Add my own debt; no advice when no rule | Dark, dense fog columns | Verdict word first per column |
| 10 | Gen-Z student | 8 | 8 | 7 | 8 | 9 | 8.0 | PNG to share, tour | PNG looks flat | Add ghost tags to PNG |
| 11 | Grandparent | 6 | 7 | 6 | 6 | 7 | 6.4 | 14 px text | Menu covers buttons (B2) | Close More after action |
| 12 | Fintech founder | 7 | 7 | 7 | 7 | 8 | 7.2 | Add-your-own makes it a tool | CSV only (by design) | Say "local-only" in video |
| 13 | VC | 7 | 7 | 7 | 7 | 8 | 7.2 | Cited $86 vs $219 hook | No market proof | Honest limits line |
| 14 | Security/privacy engineer | 7 | 7 | 8 | 7 | 7 | 7.2 | 0 foreign requests in 4 runs; CSP | `unsafe-inline` in CSP | Note the limit in README |
| 15 | Frontend perf engineer | 7 | 7 | 8 | 7 | 7 | 7.2 | fps 59.5 over the tour (F3) | Software rendering only | Proof P4 |
| 16 | Data-viz expert | 8 | 8 | 8 | 8 | 8 | 8.0 | Reveal plus tour step | Fog old debts no mark | Fix 3 |
| 17 | Film editor | 7 | 8 | 7 | 8 | 9 | 7.8 | The tour is a ready storyboard | More menu open in frame | Close More automatically |
| 18 | Halloween fan | 7 | 8 | 7 | 8 | 9 | 7.8 | Banner, Reaper, intro line | Reaper small | Larger Reaper at crossing |
| 19 | Gimmick skeptic | 8 | 8 | 8 | 8 | 8 | 8.0 | Add-your-own proves it is not a mock | None new | Keep scope |
| 20 | Non-English speaker | 7 | 8 | 7 | 7 | 8 | 7.4 | Plain gloss, short captions | "time-barred" still a term | 5-word gloss in tour step |
| 21 | Mobile-only user | 7 | 7 | 7 | 7 | 8 | 7.2 | Tour works on 390 px, no sideways scroll | Phone Fog stage dense | Phone shots for new features |
| 22 | Teacher | 8 | 8 | 7 | 8 | 8 | 7.8 | Tour teaches in order | No "what is time-barred" line | One line from rule data |
| 23 | Journalist | 8 | 8 | 7 | 8 | 9 | 8.0 | $654 to $468 told in 7 s | None new | Lead with it |
| 24 | Past Kiroween winner | 7 | 8 | 8 | 8 | 9 | 8.0 | Poster-able crossing and PNG | No poster still in repo README | Proof P3 |
| 25 | Judge with 200 entries | 7 | 8 | 7 | 8 | 9 | 7.8 | Understand in 10 s; tour on demand | Tech depth not in 30 s | Tour end card with proof numbers |

## Board B: panel debate (5 experts)

- **Design:** The hero frame is now clean at 1440x900 and the fog reads as fog at +10 days. The two flaws left are B1 (wrong ghost) and B5 (oldest debts show no fog). Both are layout rules, not new art.
- **Engineering:** Add-your-own is the best change: values go through the engines (headline moved by exactly $599.88). Risk is the same feature: user-entered data meets layout code, which is where B1 appeared. Add one layout test with a never-used item.
- **Kiro / hackathon judge:** Specs are complete (54 of 60 tasks ticked), hooks and MCP exist. A judge still cannot see any of it unless they open the repo. The score ceiling for Tech+Kiro is 8 until a video or README shows a spec driving code, a hook firing, and the MCP tool answering.
- **Legal/accessibility:** Wording is hedged and UNVERIFIED stays visible. Tour stop control and Esc work; More menu not closing is an accessibility cost (focus and cover).
- **Story:** The tour is the product demo. Do not add features. The remaining 1 to 2 points on Presentation and Impact come from proof outside the code.
- **Agreed:** 9 on every criterion is not reachable by code alone. Code fixes can bring Design and Innovation to about 8.5 to 9; Impact, Tech+Kiro and Presentation need the proof list below.

## Board C: 6 senior judges

| # | Judge | I | D | T | N | P | Avg | Single change toward 9 |
|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon head judge | 7 | 8 | 7 | 8 | 7 | 7.4 | Submit with a 90 s video; the tour makes it easy |
| 2 | AWS Kiro product lead | 7 | 8 | 7 | 7 | 6 | 7.0 | Show spec, hook and MCP working in Kiro IDE |
| 3 | Apple-level designer | 6 | 8 | 7 | 8 | 7 | 7.2 | Fix B1 and B5, then the hero frame is clean |
| 4 | Principal frontend engineer | 7 | 8 | 8 | 7 | 7 | 7.4 | Real GPU and phone numbers |
| 5 | Consumer-finance lawyer | 7 | 7 | 7 | 7 | 7 | 7.0 | Written check of the Art. 19 and CCP 337 text |
| 6 | Winning founder | 7 | 8 | 7 | 8 | 7 | 7.4 | A strong first 10 s on video |

## Per-criterion gap plan (to 9)

| Criterion | A | C | Gap A / C | What closes it |
|---|---|---|---|---|
| Impact | 7.16 | 6.83 | 1.84 / 2.17 | Code: small. Proof: video, README story, cited facts on screen, lawyer check |
| Design | 7.64 | 7.83 | 1.36 / 1.17 | Code: fixes 1 to 4, 6, 7 |
| Tech+Kiro | 7.32 | 7.17 | 1.68 / 1.83 | Mostly proof (Kiro on camera, README), plus fix 8 |
| Innovation | 7.40 | 7.50 | 1.60 / 1.50 | Fixes 3, 9; Kiro story |
| Presentation | 8.00 | 6.83 | 1.00 / 2.17 | Video, fix 5, fix 6 |

### Ranked fixes (10)

| # | Fix | Moves | Effort | Files | Rule check |
|---|---|---|---|---|---|
| 1 | Ghost x = its own stone x (B1). Add a layout test with a never-used item and a 10-item set | Design, Innovation | S | `src/ui/layout.ts`, `layout` test | V ok, D ok (same unused days), M ok, E ok, L n/a |
| 2 | Close More after any menu action and on view change; Esc closes (B2) | Design, Presentation | S | `src/ui/App.tsx` | V ok (a control, not a view), M ok |
| 3 | Fog for debts older than the scale: draw the fog block clipped at the top edge, with the "earlier than the scale" chip kept (B5) | Design, Innovation | M | `src/ui/FogView.tsx`, `product.md` row | D ok (same strength), M ok, E ok. Needs a mapping row |
| 4 | PNG: 2-line names, ghost tags with unused days, same fog curve is not needed (B4) | Design, Presentation | M | `src/ui/exportPng.ts`, test | D ok (same values), V ok (no new view), E ok |
| 5 | Tour end card shows 3 facts from the repo: tests count, 0 network requests, fps (numbers read from `docs/verification`, not typed) | Presentation, Tech | S | `src/app/tour.ts` | D ok (data), M ok (static card), V ok. Do not invent numbers; use the measured ones |
| 6 | Tour plus Haunt yourself: end the tour with the drawer open on "Add yours", so a judge adds their own item | Impact, Innovation | S | `src/ui/Tour.tsx` | V ok, D ok, M ok |
| 7 | Gloss "time-barred" in 5 words in the tour Fog caption, from rule data | Impact, Design | S | `src/app/tour.ts`, `rules.ts` text | L: wording stays hedged ("a court case is likely barred") |
| 8 | Revert the 5 noise comments in `src/engine/renewal.ts` (owner's file; owner decides) | Tech | S | `src/engine/renewal.ts` | ok. Owner's lines, so do not touch without the owner |
| 9 | Larger Reaper at the crossing (same boundary position, bigger sprite) | Design, Presentation | S | `src/ui/FogView.tsx` | D ok (it is the boundary marker), M ok |
| 10 | Phone screenshots of tour, quick-add and PNG saved to `docs/screenshots` and linked from README | Presentation, Design | S | `docs/screenshots`, `README.md` | ok (docs only) |

Honest ceiling with fixes 1 to 10 and every proof item: Board A about 8 to 8.5 on each criterion. A 9 on all five is not promised; Impact and Tech+Kiro stay near 8 without third-party evidence, which the owner has ruled out of scoring but which judges may still weigh.

### Gaps only non-code proof closes

| # | Proof | Criterion | Exact content needed |
|---|---|---|---|
| P1 | **90 s video** | Presentation, Impact | 0-5 s: intro line and `$654 a year in ghosts`. 5-25 s: Lantern, cancel Netflix, `$654` to `$468`. 25-35 s: Reveal for 3 s. 35-45 s: Haunt yourself: type one item, show the headline change. 45-65 s: Debt Fog, Cross the boundary, "14 days left to 10 days past", card with UNVERIFIED box. 65-80 s: Kiro proof (P2). 80-90 s: end line "Every ghost is a real financial fact." Captions only with numbers the app shows. Title visible, 1440x900. |
| P2 | **Kiro on camera** | Tech+Kiro | One take in Kiro IDE each: (a) `.kiro/specs/*/tasks.md` with ticked tasks beside the matching test; (b) a hook firing on save (`pre-save-engine` runs `npm.cmd run test:engine`; state if it ran or not; project history says IDE hooks showed as disabled once on another project, so check); (c) the MCP tool `evaluate_debt` answering for the Friend loan on 2026-12-25 (never run in the real IDE per G2); (d) a steering file read by the agent. |
| P3 | **README / Kiro Crew story** | Tech+Kiro, Impact | Top: the `$86 vs $219` line with source. Then a table "Kiro feature -> file -> what it did" (4 specs, 4 steering files plus `mcp.md`, 4 hooks, MCP server, Kiro Crew workers and boards with `docs/verification/*` as the log). Then "How the review boards moved the score" with the averages table from this file. Then Limits: UNVERIFIED rules, software-rendering fps, no real-user test. Poster still (crossing before/after) and PNG sample. |
| P4 | **Real hardware numbers** | Tech | One run on a real GPU laptop and one real phone: fps over the tour and Lighthouse, machine named. Current numbers: 59.5 fps desktop, 59.9 phone, headless software rendering (F3). |
| P5 | **Screen reader pass** | Design | One NVDA or VoiceOver pass over Graveyard, Fog, card, tour; write what it read. Axe 0 is reported, a screen reader run is not. |
| P6 | **Legal text check** | Impact | A lawyer's written check of Art. 19 (India), CCP 337 and CPRC 16.004, or keep UNVERIFIED on screen and say it in the video. |
| P7 | **Blog post** | Impact, Presentation | 600 to 900 words: the problem ($86 vs $219, 42% forgot, source links from `docs/research/impact.md`, only VERIFIED rows), the idea (graveyard and fog), what Kiro did, 2 screenshots, link to repo and live link. Do not use the FTC rule or UK "in force" claims (see impact.md section 3). |
| P8 | **Live link** | Presentation | A public HTTPS build of `dist` that opens on `?tour=1`-capable URL, tested on a phone. Not mine to deploy. |

## Limits

- Judges are my simulated viewpoints, not real people; averages are my judgement. Board C is a harsher lens, not a real panel.
- I did not open all 29 files in `docs/screenshots`; I opened 9 of my own shots and used F2/F3 text for the rest.
- Not checked: vitest and Playwright (numbers copied from F3), Lighthouse, real GPU or phone, screen reader, MCP in Kiro IDE, tour in reduced motion, phone Reveal, the Lantern step by hand, large CSV.
- B1 was seen in one run with one added item; the cause (ghost row logic in `layout.ts`) was not traced.
- The Review 1 row for Board C does not exist; only A is shown for Review 1.
- Legal comments are not legal advice and I did not check any statute.
