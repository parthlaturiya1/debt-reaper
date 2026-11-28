# Board M: master judges, final gate before public push

Commit reviewed: `78a4a34`. Review only. Nothing edited, committed or pushed. 7 simulated masters (AI reviewer judgement, not real people).

## 1. GATE VERDICT: PASS WITH FIXES

No secret, no personal file, no broken build. Seven small fixes first (about 30 minutes in all). None needs code work. Items 1 to 4 should be done before the push.

### What I ran (once, one Chromium)

| Check | Result |
|---|---|
| `npm.cmd test` | 20 files, 273 tests passed, 10 s |
| `npm.cmd run build` (runs `tsc --noEmit`, `gen-proof`) | OK. JS 296.5 kB (92.9 kB gzip). 5 asset files in `dist/` |
| Playwright throwaway script (`vite preview`, port 4179), 1366x768 and 390x844 | Tour to end card, Haunt yourself, Save PNG (download), Reveal, Debt Fog + Cross the boundary, Table view: all steps OK, both sizes |
| Sideways scroll | 0 px at both sizes |
| Page and console errors | none |
| Requests to other sites | 0 |
| Secret scan (`git grep` for key patterns, `.env`, paths `C:\Users\HP`) | none. No `.env`. No local path in any tracked file |
| `.kiro/` visible | yes, by design, not ignored (good: judges need it) |
| `pages.yml` | Node 22, `npm ci`, `npm test`, build, deploy. Tests use no Windows-only code (the MCP test spawns `process.execPath`, `pre-commit.mjs` handles Linux). Lockfile has `linux-x64-gnu` entries. |

Not run: `npm ci` on Linux (told not needed), so "green on Linux Node 22" is **inferred, not seen**. First push is the real test. One risk: the MCP spawn test and the axe tests were slow under load before (20 s timeout is set). GitHub runners are slower than this machine. Watch the first CI run.

### Blockers and fixes

| # | Issue | Why it matters | Fix (effort) |
|---|---|---|---|
| 1 | GitHub Pages must be switched on: Settings > Pages > Source = "GitHub Actions". Branch must be `main`. | Without it the `deploy` job fails and the live link in README and Devpost is a 404. | One click (1 min). Check the Actions run after the push. |
| 2 | `README.md` line 5 says "(works after the push)". The same words are in `docs/submission/devpost.md` line 5. | Wrong on day one, looks unfinished. | Delete the phrase once the site loads (1 min). |
| 3 | `docs/kiro-story.md` is stale. Proof table says 272 tests, 19 files; README, `proof.json`, tour card say 273, 20 files. Timeline stops at WF2/W3. | A judge who reads two files sees two numbers. Honesty is the project's selling point. | Change the two numbers, add rows for F6/F7 (10 min). |
| 4 | Public text points at things that do not exist yet: "(video clip)", "see the video, 47 to 54 s", `[VIDEO-LINK]`, and owner instructions in HTML comments (`CREW-CLIP`, `MCP-CLIP`, `VIDEO-LINK`) in `README.md`, `crew-app/README.md`, `FEATURE.md`, `docs/submission/*`. `docs/submission/CHECKLIST.md` is a private to-do list ("Keep the line only if the clip shows it"). | Anyone who opens the repo can read your to-do list and see that the hook claim is unconfirmed by you. It reads as process mess, not as danger. | Easiest: move `CHECKLIST.md` and `crew-app-form.md` out of the public repo (or leave and accept). The hook sentence stays only if your clip shows it. (10 min) |
| 5 | Commit history shows `parthlaturiya1@gmail.com` as author on every commit. | Personal email is public on GitHub. Not a secret, but you choose. | Accept it, or set the GitHub "keep my email private" option. Do not rewrite history now (risk of breaking proof links to hashes). |
| 6 | `MASTER-PROMPT.md` is tracked although `.gitignore` lists it. It is linked from `kiro-story.md`. I did not read it in full (12 KB, only scanned for secrets). | Mixed signal. Harmless if you are fine with the brief being public. | Read it once yourself, then keep it and delete the `.gitignore` line (2 min). |
| 7 | Hook claim: "Kiro IDE reported 2 hooks triggered ... (video clip)" appears in 6 files. No worker saw it. | If the clip does not show it, it is a wrong claim in the judged text. | Keep only if the clip shows it; else use the fallback sentence in CHECKLIST (5 min). |

Not blockers (checked): LICENSE is MIT, name correct. README links resolve to files in the repo (I did not open the web links). Screenshots exist. No file over 1 MB that matters. `og-image.png` is 1200x630 and looks clean (not cropped, no label over a number).

## 2. Scores (harsh, "as it stands today", no video, no live clip)

Scale 0 to 10. Previous boards gave 7.55. I score lower because I score what a stranger can verify now.

| Master | Impact | Tech | Design | Innovation | Presentation | Avg |
|---|---|---|---|---|---|---|
| 1 Devpost grand-prize judge (50+ hackathons) | 7 | 8 | 8 | 7 | 5 | 7.0 |
| 2 Kiro/AWS product director | 7 | 8 | 7 | 7 | 6 | 7.0 |
| 3 Pentagram-level designer | 6 | 6 | 8 | 7 | 7 | 6.8 |
| 4 Staff engineer (open-source reviewer) | 6 | 8 | 7 | 6 | 7 | 6.8 |
| 5 Fintech regulator turned founder | 5 | 6 | 6 | 6 | 6 | 5.8 |
| 6 YC partner | 6 | 6 | 6 | 6 | 5 | 5.8 |
| 7 Pixar-style story director | 6 | 6 | 7 | 7 | 5 | 6.2 |
| **Average** | **6.14** | **6.86** | **7.00** | **6.57** | **5.86** | **6.49** |

Presentation is the lowest because the video, the live link and the Crew clip do not exist yet. That is the biggest upside: a good 3-minute video moves it to 7.5 to 8.

### One sentence each: what would make me pick this as the winner

1. **Devpost judge:** A 3-minute video that opens on the fog crossing the boundary in the first 10 seconds, with the live link working in the first row of the Devpost page.
2. **Kiro director:** One clip where a spec, a hook and the MCP tool visibly shape a change, plus the Crew app running live, so Kiro is the engine and not a footnote.
3. **Designer:** The graveyard ghosts readable at a glance (at 1366x768 they are dark grey on near-black), one hero moment (the boundary crossing) shown big, and the phone Reveal labels not clipped.
4. **Staff engineer:** CI green on Linux on the first run, and a short "how the engines are tested" section pointing at the property tests, so I trust the 273 tests.
5. **Regulator:** Rules for at least one jurisdiction read from an official statute page, with a dated source, instead of "UNVERIFIED"; honest hedging is good, but I would not let people rely on it.
6. **YC partner:** One real person, outside your circle, who used it and said what they did next (owner ruled no real-user test, so this stays my biggest gap), and a clear first market (US subscription + debt).
7. **Story director:** A single human story in the video (one named person, one number, one before and after), not a feature tour; today it is a tour with a good tagline.

## 3. Top 5 changes that move the score most

| # | Change | Moves | Effort | Before Dec 3? |
|---|---|---|---|---|
| 1 | Record the video: one story, fog crossing first, live link on screen, under 3 min, with the Kiro IDE clips (specs, hook, MCP) inside | Presentation +1.5 to 2, Kiro score for masters 1, 2, 7 | 3 to 5 h | Yes |
| 2 | Run the Crew app in a live Kiro Crew, record the 30-second clip, then replace "not yet run" with what you saw | Tech and Kiro use +0.5 to 1 (masters 2, 4) | 1 h | Yes (owner only) |
| 3 | Make the graveyard ghosts easier to see (brighter at rest, bigger headline), fix clipped Reveal labels on phone | Design +0.5 (masters 3, 1) | 2 to 3 h, run the 34 browser tests after | Yes |
| 4 | Read one jurisdiction (US federal, 12 CFR 1006.26, or one state) from an official page and mark it VERIFIED with date, or cut the unverified rows from the demo | Impact and trust +0.5 to 1 (masters 5, 2) | 2 h research | Yes if the official page opens; if not, keep UNVERIFIED |
| 5 | Fix the doc blockers above (items 2, 3, 4, 7), and add one "first 60 seconds for a judge" block at the top of README with live link, video link, and 3 proof numbers | Presentation +0.3, fewer wrong claims | 30 min | Yes |

What I would not do: another review board. Scores have been flat at 7.5 across the last four boards. Only things a stranger can see (video, live link, clip) move them now.

## Notes from the visual check

- `d-grave` (1366x768): layout clean, no overlap of names, headline smaller than in the og-image. Ghost icons are dim.
- Hotstar ghost tag and the Meal kit box dotted line cross at 1366x768 (close, not touching text).
- `p-reveal` (390x844, full page): last row of "moss =" chips is cut at the bottom of the stage ("$468/yr USD" half hidden). The fixed disclaimer bar sits over content in a full-page capture (capture artifact, but the clipped chips are real).
- Tour end card: title wraps with "fact." alone on the second line (orphan word). Cosmetic.
- Debt Fog after Cross the boundary: Response Card, UNVERIFIED box, and "Demo date moved to 2026-12-25" all readable. This is the strongest screen.

Not checked: real GPU or phone, screen reader, web links in README (not opened), `npm ci` on Linux, `MASTER-PROMPT.md` full text, crew-app tests, e2e suite (only my script). Risk: the first CI run on GitHub could be slower than local and time out a jsdom test.
