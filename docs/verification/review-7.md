# Review 7: Boards A, B, C on the LIVE site (GitHub Pages), main = eabe0cd

Review only. Nothing edited, committed or pushed. Simulated judges (AI judgement, not real people). Scores are judgement, not measurement. Run on 2026-11-28 about 22:45 to 23:00 IST.

## Verdict

**The live site works. I found no bug that only breaks on Pages.** The first screen of the GitHub README still shows build-day placeholders, and that is the main loss now.

## Bugs first (live site)

| # | Finding | Severity | Seen |
|---|---|---|---|
| L1 | **README on `main` still says "(works after the push)" and holds the hidden `<!-- [VIDEO-LINK] -->` note** in the first paragraph. The link works now. | High (first thing a judge reads) | `git show origin/main:README.md` |
| L2 | README score table stops at Review 6, and says "board A: 25 judges". Lighthouse row says SEO 91; the live site scores SEO 100 (see below). Performance on the live run was 92, README says 99. | Medium | README "Proof numbers" |
| L3 | GitHub repo has **no description, no homepage URL, no topics** (GitHub API: all empty). The live link is not in the repo header. | Medium (a judge landing on the repo sees no link) | api.github.com |
| L4 | `MASTER-PROMPT.md` is public (HTTP 200 on GitHub). Board M asked the owner to read it once and decide. Not read by me in full. | Low, owner decision | GitHub blob URL |
| L5 | Desktop, the **"More" menu stays open and sits over the lantern button** ("What should I deal with first?"). In my run, with More open, Playwright could not click the lantern (not "stable" for 30 s, 3 of 3 desktop runs). After clicking Less it worked. A real user can close the menu, so it is a nuisance, not a break. Phone (390) was fine. Cause not confirmed. | Low | `d1366-reveal.png`, second script |
| L6 | Tour end card at 1366: the title wraps and "fact." stands alone on line 2 (orphan, as Board M saw). Cosmetic. | Low | `d1366-tourend.png` |
| L7 | Status line says "renews in 1 days" (plural error) after adding a subscription that renews tomorrow. | Low | `d1366-hauntsub.png` |
| L8 | 1366x768 first screen of the graveyard needs scrolling: the stones are below the fold until you scroll (stage sits under the header and the disclaimer bar covers the bottom). Same as review 6 (B9). | Low | `d1366-first.png` |

Not bugs (checked live): all 5 files (`og-image.png`, `favicon.svg`, JS, CSS, `?tour=1`) answer 200 on the `/debt-reaper/` subpath. Assets load as `./assets/...`, so no 404 on the subpath. 0 console errors, 0 page errors, 0 failed requests, 0 responses with status 400+, 0 requests to other sites, in every run below.

## What I ran (once, one Chromium, LIVE URL)

Throwaway script in `%TEMP%\r7` (`run.js`, `l.js`). Contexts: 1440x900, 1366x768, 390x844, and 1366x768 reduced motion.

| Step | 1440x900 | 1366x768 | 390x844 | Reduced motion |
|---|---|---|---|---|
| First load (load event) | 3454 ms (cold) | 333 ms | 99 ms | 212 ms |
| Page width = window width | 1440/1440 | 1366/1366 | 390/390 | 1366/1366 |
| `?tour=1` to end card | pass | pass | pass | pass (stepped, 7 Next clicks) |
| Haunt yourself: subscription (Old VPN, ghost appears) | pass | pass | pass | pass |
| Save PNG | pass, `debt-reaper-graveyard-2026-11-28.png` | pass | pass | pass |
| Reveal (labels shown) | pass | pass | pass | pass |
| Lantern, then cancel Netflix | **script FAIL** (L5), re-run with menu closed: pass, "Netflix cancelled. $186 per year saved." | same | pass first time | same |
| Debt Fog, Cross the boundary | pass ("Demo date moved to 2026-12-25") | pass | pass | pass |
| Haunt yourself: debt (Mystery bill) | pass | pass | pass | pass |
| Table view | pass | pass | pass | pass |
| Console / page errors | 0 | 0 | 0 | 0 |
| Failed or 4xx requests | 0 | 0 | 0 | 0 |
| Foreign requests | 0 | 0 | 0 | 0 |

Whole run took 4 min 10 s. Load times of 99 to 333 ms are warm-cache and local-network; the first (cold) load 3.5 s was on a busy machine.

### Lighthouse (live URL, mobile default, once)

`npx.cmd lighthouse` 13.6.0, headless Chrome 158, software rendering, no GPU.

| Category | Score |
|---|---|
| Performance | **92** |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 100 |
| FCP / LCP / TBT / CLS / Speed index | 0.8 s / 1.9 s / 300 ms / 0.003 / 3.5 s |

Machine load: 12 logical cores, CPU 93% busy just before the run (other jobs running), 54% just after; about 4.1 GB free memory. One run only. The 92 is a floor on a busy machine; the proof file says 99 on a quiet one. Both are fine, but the README should say which is which.

### README on GitHub and og tags

| Check | Result |
|---|---|
| 3 README images (`docs/screenshots/...png`) | all 200 on the GitHub blob URL |
| README doc links (`kiro-story.md`, `formulas.md`, `.kiro/steering/product.md`, `crew-app/README.md`, `review-6.md`, `board-w3.md`, `f7-report.md`, `LICENSE`) | all 200 |
| `docs/submission/CHECKLIST.md` | 404 (good, private list is gone) |
| og:url, og:image, twitter:image | all point to `https://parthlaturiya1.github.io/debt-reaper/` and `.../og-image.png` (200, 157 KB, 1200x630). |
| License on GitHub | MIT detected |
| Not checked | how the README looks in the browser (I read the raw text and tested link and image URLs, I did not open a rendered page); how the link card looks when pasted into Slack, X or Devpost |

## Averages (scale 0 to 10)

Compared with review 6 (A 7.55, B 7.58, C 7.53) and Board M (6.49, strict, stranger-only).

| Criterion | Review 6 A | **Board A now** | Review 6 C | **Board C now** | Review 6 B | **Board B now** | Board M | Gap to 8 (A) |
|---|---|---|---|---|---|---|---|---|
| Impact | 7.24 | **7.28** | 7.17 | **7.17** | 7.2 | **7.2** | 6.14 | 0.72 |
| Design | 7.92 | **7.92** | 8.00 | **8.00** | 8.0 | **8.0** | 7.00 | 0.08 |
| Tech + Kiro | 7.40 | **7.56** | 7.83 | **7.83** | 7.7 | **7.8** | 6.86 | 0.44 |
| Innovation | 7.56 | **7.56** | 7.67 | **7.67** | 7.6 | **7.6** | 6.57 | 0.44 |
| Presentation | 7.63 | **7.52** | 7.00 | **7.00** | 7.4 | **7.3** | 5.86 | 0.48 |
| **Overall** | 7.55 | **7.57** | 7.53 | **7.53** | 7.58 | **7.58** | 6.49 | 0.43 |

Why so flat: the live link now exists and works (Tech +0.16 on A, because deploy is proven and CI was green). Presentation on A dips 0.11 because the live README still shows "(works after the push)" and a stale table. I scored the 25 judges in 5 groups, not row by row, since the live run changed only four things for them (link works, Lighthouse live, README placeholder, repo header empty).

### Board A: 25 judges, by group (I / D / T / N / P)

| Group (judges) | I | D | T | N | P | Avg | What decided it |
|---|---|---|---|---|---|---|---|
| Hackathon and Kiro (veteran, AWS/Kiro PM, past winner, 200-entry judge, journalist) | 7.2 | 8 | 8 | 8 | 7.4 | 7.72 | Link works, 0 console errors. README opens with a placeholder. No video. |
| Design and motion (motion designer, typographer, game art, data-viz, Halloween fan, film editor) | 7.3 | 8 | 7.7 | 7.8 | 7.8 | 7.72 | Smooth live, PNG good. L6, L8. |
| Law and regulation (India lawyer, US FDCPA attorney, fintech founder) | 7 | 7.7 | 7.3 | 7.3 | 7.3 | 7.32 | UNVERIFIED rules still cap trust. |
| Real users (debt-stressed 45, Gen-Z, grandparent, non-English speaker, mobile-only, teacher) | 7.5 | 7.7 | 7.2 | 7.5 | 7.8 | 7.54 | Add-your-own works on phone. L7 grammar. Many buttons. |
| Engineering, security, business (privacy, perf, VC, skeptic) | 7.3 | 8 | 7.8 | 7.3 | 7.3 | 7.54 | 0 foreign requests live, Lighthouse 100/100/100. Lighthouse perf 92 under load. No market proof. |

### Board B (debate), consensus 7.58

- **Design:** no change from review 6. Live fog crossing is the best screen. The card overlay at 768 is dense but readable.
- **Engineering:** deploy works, CSP holds on Pages (no violation in the console). README numbers are one step behind the live measure (L2).
- **Legal:** same. Rules stay UNVERIFIED and labelled. Cannot rise without an official page.
- **Story:** first screen of README is still a to-do note. No owner words anywhere.
- **Disagreement:** one voice said the tour end orphan and "1 days" show nobody proofread. The majority called both cosmetic. Settled: fix both, they take 5 minutes.

### Board C (6 senior judges), mean 7.53

| Judge | I | D | T | N | P | Avg | Note |
|---|---|---|---|---|---|---|---|
| Kiroween head judge | 7 | 8 | 8 | 8 | 7 | 7.6 | Live link good. Wants clips inside the entry. |
| Staff engineer | 7 | 8 | 8 | 8 | 7 | 7.6 | Pages works, 273 tests claimed. README stale. |
| Product designer | 7 | 8 | 8 | 8 | 7 | 7.6 | Same as review 6. |
| Consumer-finance regulator-type | 7 | 8 | 7 | 7 | 7 | 7.2 | UNVERIFIED stays. |
| Venture partner | 7 | 8 | 8 | 7 | 7 | 7.4 | No market proof. |
| Documentary editor | 8 | 8 | 8 | 8 | 7 | 7.8 | Wants a video. |

## Ranked fixes (max 6)

| # | Fix | Effort | Files | Moves |
|---|---|---|---|---|
| 1 | README first paragraph: delete "(works after the push)", replace the hidden `[VIDEO-LINK]` comment with the real video link when it exists | 2 min | `README.md` line 5, `docs/submission/devpost.md` line 5 | P +0.2, trust |
| 2 | Set repo About: description, website = live URL, topics (kiroween, kiro, hackathon, react, finance) | 2 min, GitHub settings (owner) | GitHub | P, first impression |
| 3 | README proof table: add Review 7 row and live Lighthouse (performance 92 on a busy machine, SEO 100, a11y 100, BP 100); change the "SEO 91" text; link the source `review-7.md` | 10 min | `README.md`, `scripts/gen-proof.mjs` | T, P |
| 4 | Close the "More" menu when the lantern button or a stone is clicked (or move the menu so it does not cover the lantern) | S | More menu in `src/ui` | D |
| 5 | Plural fix "renews in 1 days"; stop the tour end title wrapping "fact." alone (smaller font or `text-wrap: balance`) | S | status line text, tour end CSS | D, P |
| 6 | Owner reads `MASTER-PROMPT.md` once; keep it or remove it from the public repo | 2 min | `MASTER-PROMPT.md` | trust |

## Proof that is not code (what to make, exactly)

| Item | Exact content | Moves |
|---|---|---|
| **Video, 2:30 to 3:00, with the live link on screen** | 0:00 to 0:10 headline from the README, "$86 guessed, $219 real", one sentence. 0:10 to 0:40 open the live link, `?tour=1`, let the fog cross the boundary. 0:40 to 1:10 "Haunt yourself": add one real subscription of yours, Save PNG. 1:10 to 1:50 Kiro: show `.kiro/specs`, the failing tests that came first, the 2 hooks firing in Kiro IDE, `evaluate_debt` answering through MCP. 1:50 to 2:20 Kiro Crew: the worker list and the review boards that moved the score. 2:20 to 2:50 the limits: UNVERIFIED, not legal advice, no real user. End on the graveyard and URL. | Presentation, Tech + Kiro |
| **Crew app clip, 30 s** | Run `crew-app/` inside a live Kiro Crew, show the weekly warning appear for one real date. Then change "Not yet run inside a live Kiro Crew" in README and Limits to what you saw. | Tech + Kiro (+0.5 to 1) |
| **Hook clip, 15 s** | Kiro IDE showing 2 hooks triggered after an engine file edit and tests passing. Without it, remove that sentence (Board M item 7). | Tech + Kiro, honesty |
| **Owner's own words** | 5 to 8 sentences in the Devpost write-up in first person: why debt, what happened to someone you know (no names needed), what you built yourself by hand versus what Crew built. | Presentation, Impact |
| **One official statute page** | Read one US federal or state limitation page, mark that single rule VERIFIED with the date read. Otherwise keep UNVERIFIED. | Impact, trust |
| **Link-card check** | Paste the live URL into Slack or X once and look at the card (og-image is correct on paper; I did not see the card). | Presentation |

## Limits (what I did not do)

- One run per size, one Lighthouse run, on a busy machine (CPU 93% before). Software rendering.
- I did not open the GitHub README in a browser; I fetched files and link targets.
- I looked at about 6 of the screenshots I produced, not all 36.
- The lantern failure (L5) is a script observation with the menu open; I did not trace the cause in code.
- No screen reader, no real phone, no GPU, no Linux CI log read (the Pages deploy run 46169154678 was reported green by the lead; I did not read it).
- Simulated judges only.
