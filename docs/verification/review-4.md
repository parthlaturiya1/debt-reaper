# Review 4: Boards A (25), B (panel), C (6 senior), gap to 8 and 9, plus the Crew app

Review only. No app code edited, nothing committed, nothing pushed. Commit reviewed: `bcb069d` (F4 report). Scores are my judgement from my own run and screenshots, not measurements. Owner ruling applied: no real-user test, score only what is in the entry. Contest: Kiroween 2026, Costume Contest, 5 criteria at 20% each. Order of criteria below: Impact, Design, Tech+Kiro, Innovation, Presentation.

## Bugs and regressions first

| # | Finding | Evidence | Severity |
|---|---|---|---|
| N1 | **`README.md` is 13 bytes: `# debt-reaper`.** The first file a judge opens says nothing: no problem, no tour link, no Kiro story, no limits. The F4 report says "README link is not mine", so nobody owns it. | `type README.md` | **High** (Presentation, Tech+Kiro, Impact) |
| N2 | **No `LICENSE` file** in the repo root. `docs/research/legal-and-powers.md` flagged it already. Check the Kiroween rules for an open-source licence requirement before submitting. | `Test-Path LICENSE` = False | **High if the rules require it** |
| N3 | **Saved PNG is still the weak image.** Stones are cut off at the bottom by the footer band (no ground, no stone base). Names still cut: "Gym, Downt...", "Creative Clo...". The "Zombie Gym unused 365d" ghost sits over **Spotify** and its tag has no stone name, so the B1 mix-up (ghost over the wrong stone) is still there in the image people share. The Netflix ghost sits over Iron Peak Gym the same way. In the app the lifted ghost does carry its stone name (fixed). | `desk-export.png` (my download, 1200x675) | Medium |
| N4 | **Tour end card is cluttered.** The three facts sit on top of stones, and the half-open "Add yours" form shows through the dim behind them. The text is readable but the frame is not clean for a video freeze-frame. The numbers are typed constants (`src/app/proof.ts`: 264 unit, 21 browser, 59.8 fps), so they go stale on the next test change. | `desk-tour-end.png` | Low to medium |
| N5 | **Phone: the Response Card is below the fold after "Cross the boundary".** At 390x844 the first screen shows the fog stage and a greyed Cross button; the card text exists (it read fine from the page) but the viewer must scroll to find it. | `ph-card.png` | Low to medium (this is the best moment of the demo) |
| N6 | **Share image `public/og-image.png`** is cut the same way as N3 (footer over the stone bottoms). `og:image` is a relative URL and there is no `og:url`; crawlers will not show it. The F4 report already says this. | `public/og-image.png`, `index.html` | Low until deploy, then High |
| N7 | **Debt Fog side panel** at 1440x900: "Rule and source" runs off the bottom (internal scroll) as one long block of statute text. Legal accuracy is fine, but it reads as a wall. | `desk-fog.png` | Low |
| N8 | Reveal on Debt Fog: labels collide at the left ("fog = time-barred" over "strength 1.00 = 2891 d past limit"). | `desktop-reveal-fog.png` | Low |

Closed since review 3 (checked): **B2** More menu closes after Save PNG and after Table view (both runs: 0 "Less" buttons left). **B3** the noise comments are gone (`git grep` finds none in `src`; `git status` shows only untracked `test-results/`). **B5** Fog with 7 debts no longer scrolls sideways per F4 e2e (not re-added by me); the pre-scale debt now shows a fog block with the chip. **B1** is half closed: labelled, not moved (N3).

No regression: 0 console errors, 0 foreign requests, no `--` in page text, no sideways scroll (1440/1440 and 390/390) in desktop, reduced-motion and phone runs.

## What I ran

- `npm.cmd run build` ok (JS 292.9 kB, 91.75 kB gzip). `vite preview` on 127.0.0.1:4179 from a throwaway script in `%TEMP%\r4`, one chromium, three contexts (desktop 1440x900, desktop reduced motion, phone 390x844 touch). Preview stopped after.
- **Tour** `?tour=1` to the end. Desktop caption times: 0.6 s intro ($654), 3.4 s Lantern, 7.0 s Cancel ($654 to $468), 10.5 s Reveal, 13.4 s Debt Fog (2 of 5 time-barred), 16.4 s Cross (14 days left to 10 past), 20.0 s Reaper card, 24.0 s end. Phone: same 8 steps, end 23.8 s. The tour removed itself afterwards in both.
- **Haunt yourself, subscription:** Zombie Gym, 49.99, never used: headline `$654` to `$1253.88` (+$599.88, correct).
- **Save PNG:** real download `debt-reaper-graveyard-2026-11-28.png`, 1200x675, opened and judged (N3).
- **Reveal, Lantern, Cancel Netflix, Debt Fog, Cross the boundary, Response Card, Table view, More menu:** all ran in the desktop and phone contexts without a script error. Card text read: rule, "UNVERIFIED rule: not checked against the statute text", script, restart warning in the new F4 wording.
- `index.html`: title, description, og:title/description/image(+width/height), twitter:card/title/description/image present. All relative. No `og:url`.
- Images opened by me: my 8 shots (sub, export, fog, tour end, phone card, and the home screen), plus `public/og-image.png`, `crew-app/docs/page-1280.png`, `docs/screenshots/desktop-reveal-fog.png`. **I did not open all 38 files in `docs/screenshots` or `crew-app/docs/page-320.png`.** Others are judged from the F2 to F4 text.
- Read: `MASTER-PROMPT.md` (first part), `.kiro/` listing, hooks (3 of 4 read in part), `mcp.json`, spec task counts (58 ticked, 8 open across the 4 specs), `crew-app/README.md`, `FEATURE.md`, `docs/dry-run.txt`, k2 limits lines, `review-3.md`, `f4-report.md`. I did not re-read `docs/research/*.md` in full.

### Not run (honest list)
- **Haunt yourself, debt:** my script clicked the button in the Graveyard; it belongs to the Fog view (`FogView.tsx`). Script error, not an app bug. Not tested by me. F4 says e2e covers it.
- **Reduced-motion tour:** it is stepped slides with a Next button; my script did not press Next, so I saw only slide 1. Not checked past that.
- vitest, Playwright suite, Lighthouse, real GPU, real phone, screen reader, MCP inside Kiro IDE, Crew app inside a live Kiro Crew.

## What improved since review 3

1. Presentation tools: tour end card now shows 3 facts and ends with the Add-yours drawer open; Reaper bigger; More menu behaves.
2. Share kit: og tags, favicon, og-image, 1200x630 file (needs absolute URLs after deploy).
3. Legal wording: A3 research text in `rules.ts` source notes; Texas debt-buyer difference, California "payment alone does not restart" shown in the card. UNVERIFIED kept.
4. Crew app (`crew-app/`): agent, skill, two bundled MCP servers, weekly cron (off), dashboard page, schema tests, dry-run output. New entry for the Best Kiro Crew App prize.
5. Tests: 264 unit, 21 browser (F4 numbers, not re-run by me).

## Averages (R4 = the earlier `boards-r4`, then reviews 1, 2, 3, now)

| | Impact | Design | Tech+Kiro | Innovation | Presentation | Overall |
|---|---|---|---|---|---|---|
| R4 (A) | 6.40 | 6.80 | 6.50 | 6.40 | 5.90 | 6.40 |
| Review 1 (A) | 6.52 | 7.32 | 6.68 | 6.40 | 7.08 | 6.80 |
| Review 2 (A) | 6.64 | 7.48 | 7.28 | 6.80 | 7.24 | 7.09 |
| Review 2 (C) | 6.17 | 7.17 | 6.67 | 6.83 | 6.50 | 6.67 |
| Review 3 (A) | 7.16 | 7.64 | 7.32 | 7.40 | 8.00 | 7.50 |
| Review 3 (C) | 6.83 | 7.83 | 7.17 | 7.50 | 6.83 | 7.23 |
| **Now (A, 25)** | **7.24** | **7.72** | **7.40** | **7.52** | **8.00** | **7.58** |
| **Now (C, 6)** | **7.00** | **7.83** | **7.67** | **7.67** | **6.83** | **7.40** |
| Gap to 8 (A) | 0.76 | 0.28 | 0.60 | 0.48 | 0.00 | 0.42 |
| Gap to 9 (A) | 1.76 | 1.28 | 1.60 | 1.48 | 1.00 | 1.42 |
| Gap to 8 (C) | 1.00 | 0.17 | 0.33 | 0.33 | 1.17 | 0.60 |
| Gap to 9 (C) | 2.00 | 1.17 | 1.33 | 1.33 | 2.17 | 1.60 |

The gain is small (+0.08 A, +0.17 C). Code was not the weak spot this round. Board C Tech rose 0.50 because of the Crew app and the specs; Board A Presentation did not move because the tour was already scored and there is still no video, README or live link. **N1 and N2 cap Presentation and Tech+Kiro for anyone who opens the repo.**

## Board A: 25 judges

Scores I / D / T / N / P.

| # | Judge | I | D | T | N | P | Avg | Improved | Still disappoints | Fix |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon veteran | 7 | 8 | 8 | 8 | 9 | 8.0 | End card with proof facts | README empty (N1) | Real README |
| 2 | AWS/Kiro PM | 7 | 8 | 8 | 8 | 7 | 7.6 | Crew app, 4 specs (58 of 66 tasks ticked) | Kiro not seen working | Kiro-on-camera clip |
| 3 | Motion designer | 7 | 8 | 8 | 8 | 8 | 7.8 | Bigger Reaper, clean fog | Tour end clutter (N4) | Solid end panel |
| 4 | Typographer | 7 | 8 | 7 | 7 | 8 | 7.4 | Names whole in app | PNG names cut (N3) | Shrink-to-fit names in PNG |
| 5 | Game art director | 7 | 8 | 7 | 8 | 8 | 7.6 | Ghost tag has stone name | Ghost still over neighbour | Leader line ghost-to-stone |
| 6 | Screen-reader auditor | 7 | 8 | 8 | 7 | 7 | 7.4 | Esc, focus, axe 0 (F4) | No screen-reader run; phone card below fold (N5) | Scroll card into view and focus it |
| 7 | India consumer-law lawyer | 7 | 8 | 7 | 7 | 7 | 7.2 | Signed-acknowledgment wording | UNVERIFIED rules | Keep UNVERIFIED, say it in video |
| 8 | US FDCPA attorney | 7 | 7 | 7 | 7 | 7 | 7.0 | Texas debt-buyer, CA "payment alone no" | 2 US rules only | Keep scope, state limit |
| 9 | Debt-stressed 45-year-old | 8 | 8 | 7 | 7 | 8 | 7.6 | Restart warning is plain | Source text is a wall (N7) | Fold source text |
| 10 | Gen-Z student | 8 | 8 | 7 | 8 | 9 | 8.0 | Tour, add-your-own | PNG flat (N3) | Fix PNG |
| 11 | Grandparent | 7 | 7 | 7 | 6 | 7 | 6.8 | More menu now closes | Small text, many buttons | Fewer top buttons on phone |
| 12 | Fintech founder | 7 | 7 | 8 | 8 | 8 | 7.6 | Crew weekly watch is a real habit loop | Needs CSV | Say local-only |
| 13 | VC | 7 | 7 | 7 | 7 | 8 | 7.2 | $86 vs $219 hook | No market proof | Limits line |
| 14 | Security/privacy engineer | 7 | 7 | 8 | 7 | 7 | 7.2 | 0 foreign requests again; Crew agent has no network tool | `unsafe-inline` in CSP | Say it in README |
| 15 | Frontend perf engineer | 7 | 7 | 8 | 7 | 7 | 7.2 | 59.8 fps tour | Software rendering only | Real-GPU run |
| 16 | Data-viz expert | 8 | 8 | 8 | 8 | 8 | 8.0 | Pre-scale fog block | Reveal label collisions (N8) | Collision rule |
| 17 | Film editor | 7 | 8 | 7 | 8 | 9 | 7.8 | Tour is a storyboard | End frame clutter (N4) | Clean end card |
| 18 | Halloween fan | 7 | 8 | 7 | 8 | 9 | 7.8 | Bigger Reaper | Needs a poster still | Poster in README |
| 19 | Gimmick skeptic | 8 | 8 | 8 | 8 | 8 | 8.0 | Tests and specs back the claim | None new | Keep scope |
| 20 | Non-English speaker | 7 | 8 | 7 | 7 | 8 | 7.4 | Plain gloss "in plain words" | "time-barred" still a term | Gloss once in tour |
| 21 | Mobile-only user | 7 | 7 | 7 | 7 | 8 | 7.2 | Tour fits 390 px | Card below fold (N5) | Scroll to card |
| 22 | Teacher | 8 | 8 | 7 | 8 | 8 | 7.8 | Tour teaches in order | No glossary line | One line from rule data |
| 23 | Journalist | 8 | 8 | 7 | 8 | 9 | 8.0 | $654 to $468 in 7 s | None new | Lead with it in README |
| 24 | Past Kiroween winner | 7 | 8 | 8 | 8 | 9 | 8.0 | Poster-able fog and crossing | No README story | README with poster |
| 25 | Judge with 200 entries | 7 | 8 | 7 | 8 | 9 | 7.8 | Clear in 10 s | Repo front door empty (N1) | README top block |

## Board B: panel debate (5 experts)

- **Design:** the app screen is strong; the weak frames are the exported PNG and the tour end card. Both are what people see first (shared image, video freeze-frame). Fix those two and Design reaches about 8.3 on Board A.
- **Engineering:** quality is high (264 unit, 21 e2e, 0 console errors). One risk: proof numbers on the end card are typed constants. Generate them from the test and fps JSON files so they cannot drift.
- **Kiro / hackathon judge:** specs, steering, hooks, MCP and a Crew app exist. A judge reading `README.md` sees none of it. The repo front door is the biggest single gap. The hooks have not been seen firing; the Crew app was never installed in a live Kiro Crew.
- **Legal/accessibility:** wording is hedged and UNVERIFIED stays. Phone card below the fold is an accessibility cost. The long source text should fold.
- **Story:** no new features. The next points are in README, 90 s video, live link, a short blog, and Kiro on camera.
- **Agreed:** 8 on Design, Innovation and Presentation is reachable with fixes plus README and video. 8 on Tech+Kiro needs Kiro on camera and the LICENSE. Impact stays near 7.5 to 8. **9 on every criterion is not reachable** in this entry without outside evidence.

## Board C: 6 senior judges

| # | Judge | I | D | T | N | P | Avg | Single change toward 9 |
|---|---|---|---|---|---|---|---|---|
| 1 | Hackathon head judge | 7 | 8 | 8 | 8 | 7 | 7.6 | README and a 90 s video; the tour is the script |
| 2 | AWS Kiro product lead | 7 | 8 | 8 | 8 | 6 | 7.4 | Show spec, hook, MCP and Crew app running in Kiro |
| 3 | Apple-level designer | 7 | 8 | 7 | 8 | 7 | 7.4 | Fix the PNG and end card |
| 4 | Principal frontend engineer | 7 | 8 | 8 | 7 | 7 | 7.4 | Real GPU and phone numbers; generated proof numbers |
| 5 | Consumer-finance lawyer | 7 | 7 | 7 | 7 | 7 | 7.0 | Written check of Art. 19, CCP 337, CPRC 16.004 |
| 6 | Winning founder | 7 | 8 | 8 | 8 | 7 | 7.6 | A hard first 10 s on video |

## Gap plan per criterion

| Criterion | A | C | To 8 (A / C) | To 9 (A / C) | What closes it |
|---|---|---|---|---|---|
| Impact | 7.24 | 7.00 | 0.76 / 1.00 | 1.76 / 2.00 | Mostly proof: README story, video, blog with cited facts, lawyer check. Code: fix 5 |
| Design | 7.72 | 7.83 | 0.28 / 0.17 | 1.28 / 1.17 | Fixes 3, 4, 5, 7, 8 |
| Tech+Kiro | 7.40 | 7.67 | 0.60 / 0.33 | 1.60 / 1.33 | LICENSE, README table, Kiro on camera, fix 6 |
| Innovation | 7.52 | 7.67 | 0.48 / 0.33 | 1.48 / 1.33 | Fix 3 (ghost link), Kiro/Crew story in README and video |
| Presentation | 8.00 | 6.83 | 0.00 / 1.17 | 1.00 / 2.17 | README, video, live link, fixes 1, 2 |

### Ranked code fixes (max 10)

Rules: V = no new views, D = no decoration without data, M = reduced motion keeps data, L = legal wording, E = no new engines.

| # | Fix | Moves | Effort | Files | Rule check |
|---|---|---|---|---|---|
| 1 | Write the real `README.md` (see proof P1). Docs only. | Presentation, Tech, Impact | S | `README.md` | all n/a |
| 2 | Add `LICENSE` (owner picks; MIT is the usual choice). Owner decision. | Tech | S | `LICENSE` | n/a |
| 3 | PNG: draw ground and whole stone bases (footer must not cover them), shrink-to-fit names instead of "...", put the stone name in every ghost tag. Same for `public/og-image.png` (regenerate). | Design, Presentation | M | `src/ui/exportPng.ts`, `scripts/shots-f4.mjs`, `public/og-image.png`, unit test | V ok, D ok (same values), M n/a, E ok |
| 4 | Tour end card: solid panel behind the 3 facts, close the Add-yours drawer behind it until the card is dismissed (open it on Done). Generate `proof.ts` numbers from `docs/verification/*.json` at build time. | Presentation, Tech | S to M | `src/ui/Tour.tsx`, `src/app/proof.ts`, small script | V ok, D ok (data), M ok (static), E ok |
| 5 | After "Cross the boundary" scroll the Response Card into view and move focus to it (phone and desktop). | Presentation, Design, Impact | S | `src/ui/FogView.tsx` | V ok, M ok (instant under reduced motion), L unchanged |
| 6 | Add a small test that the tour reaches the end under reduced motion by pressing Next, and one e2e for the debt quick-add and the PNG ghost names. | Tech | S | `e2e/demo.spec.ts` | n/a |
| 7 | Fold "Rule and source" text behind a "Read the source" disclosure showing the first sentence plus UNVERIFIED tag; full text stays one click away. | Design, Impact | S | `src/ui/FogView.tsx` / panel | L ok (text unchanged, UNVERIFIED stays visible in the folded line), V ok |
| 8 | Ghost-to-stone link: a thin line from a lifted ghost down to its own stone. Add a mapping row (line = this stone's unused days). | Design, Innovation | M | `GraveyardView.tsx`, layout, `product.md` row | D ok with row, M ok, V ok, E ok |
| 9 | Reveal labels: stack with a simple vertical collision rule. | Design | S | Reveal layer | D ok, V ok |
| 10 | `index.html`: add `og:url` and make `og:image`/`twitter:image` absolute from one build variable once the live URL exists. | Presentation | S | `index.html`, `vite.config.ts` | n/a |

Honest ceiling with fixes 1 to 10 and every proof item below: Board A about 8.0 to 8.4 on Design, Innovation, Presentation; about 8.0 on Tech+Kiro; Impact about 7.6 to 8.0. Board C lower on Presentation until a video exists. 9 on all five is not promised.

## Non-code proof still needed (exact content)

| # | Proof | Content |
|---|---|---|
| P1 | **README** (replaces 13 bytes) | Line 1: "$86 a month people guess, $219 itemised (C+R Research, 2022, 1,000 US consumers, link)". Then: what it is in two sentences; poster image (crossing before/after) and the saved PNG; "Try it: live link + `?tour=1`"; table "Kiro feature -> file -> what it did": 4 specs (`.kiro/specs/*`, 58 of 66 tasks ticked), steering files, hooks (say which fired and which were never seen firing), MCP `reaper` (`.kiro/settings/mcp.json`), Crew app (`crew-app/`), Kiro Crew workers and review boards with `docs/verification/*` as the log; the averages table from this file; Limits (UNVERIFIED rules, software-rendering fps, no real-user test, `unsafe-inline` CSP, not legal advice); licence. |
| P2 | **90 s video** | 0-5 s intro line and `$654 a year in ghosts`. 5-25 s Lantern, cancel Netflix, `$654` to `$468`. 25-35 s Reveal. 35-45 s Haunt yourself, one item, headline changes. 45-65 s Debt Fog, Cross the boundary, "14 days left to 10 days past", card with UNVERIFIED box. 65-80 s Kiro on camera (P3). 80-90 s "Every ghost is a real financial fact." Only numbers the app shows. |
| P3 | **Kiro on camera** | Four short takes in Kiro IDE: (a) a spec's `tasks.md` next to its test; (b) a hook firing on save (check it is enabled; hooks showed "(disabled)" once in another project); (c) the MCP tool `evaluate_debt` answering for Friend loan on 2026-12-25; (d) a steering file read by the agent. Plus the 30 s Crew app clip from `crew-app/README.md` (Apps -> Library -> Enable, "run the weekly watch", Schedule page). Say on camera what did not run. |
| P4 | **Live link** | Public HTTPS build of `dist`, tested on a phone, `?tour=1` works. Then set absolute og URLs (fix 10). Owner deploys. |
| P5 | **Blog post** | 600 to 900 words: the problem and the cited $86 vs $219 (verified rows only from `docs/research/impact.md`), the idea (graveyard, fog, Reaper on the date), how Kiro and Kiro Crew built it, 2 screenshots, repo and live link, limits. |
| P6 | **Real hardware numbers** | One real-GPU laptop and one real phone: tour fps and Lighthouse, machine named. Current 59.8 / 59.9 fps are headless software rendering. |
| P7 | **Screen reader pass** | One NVDA or VoiceOver pass over Graveyard, Fog, card, tour; write what it read. |
| P8 | **Legal check** | A written check of Art. 19, CCP 337, CPRC 16.004 by a lawyer, or keep UNVERIFIED on screen and say so in the video. |

## Crew app (`crew-app/`): Best Kiro Crew App

What it is: agent `debt-reaper-crew`, skill, two bundled MCP servers (`reaper-mcp`, `reaper-watch` with `weekly_report`), a weekly cron (off by default, silent unless an alert exists), and an optional dashboard page. Local, no network tool. `docs/dry-run.txt` and `page-1280.png` show a real weekly report with 2 alerts and a ranked list; I opened the page image. Tests: schema, MCP, watch edges (30-day and 3-day), page (names as text). I did not run these tests.

| | Score | Why |
|---|---|---|
| Usefulness | **6 / 10** | A weekly "your limitation date or renewal is near" message is a real, repeatable use. It needs the user's CSV (no bank link), so most people will not feed it. Output is clear and ends with not-legal-advice. |
| Technical novelty | **7 / 10** | Same pure engines serve a web app, an MCP server and a Crew app, with alerts tested at exact edges and a manifest checked against the installed Kiro Crew parser (0.13.1). The idea of a crew watching a personal data file is not new in itself. |

Main weakness: **never installed or enabled in a live Kiro Crew** (k2 report and README say so), `python3` launcher swap and tool exposure with `tools: []` unverified. The dashboard page is outside `app.json`.

Three fixes:
1. **Install it and record the 30 s clip** from the README table (install, enable, "run the weekly watch", Schedule page). If something fails, fix and say so. This alone moves both scores up about 1 point because it turns "parsed" into "ran".
2. **Show one change over time**: run the watch with two dates (for example `today` 2026-12-01 and 2026-12-10) and show the alert list differ. Proves the weekly value without any new engine.
3. **One-page "why a crew app" section** in `crew-app/README.md` and the main README: who it helps, what it never does (never says pay or ignore), what stays local, and the limits above.

## Limits

- Judges are my simulated viewpoints, not real people; averages are my judgement. Board C is a harsher lens.
- I did not open all images in `docs/screenshots`, and I did not open `crew-app/docs/page-320.png`.
- I did not run vitest, Playwright, Lighthouse, the Crew app tests, or anything in a real Kiro IDE or Kiro Crew.
- The debt quick-add and the reduced-motion tour past slide 1 were not exercised by my script (script scope, not app bugs).
- No statute read; legal remarks are not legal advice. Test counts, fps and F4 e2e results come from the F4 report.
- I did not check whether the repo is pushed to the `origin` remote (`github.com/parthlaturiya1/debt-reaper`) or whether the Kiroween rules require a licence.
