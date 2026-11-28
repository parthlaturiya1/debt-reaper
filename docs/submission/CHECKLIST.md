# Owner checklist (not for pasting into Devpost)

## Before you submit

- Numbers in `devpost.md` come from `README.md` and `docs/verification/`. Re-check them if code changes (the tour end card in `src/app/proof.ts` has typed numbers too).
- Deadline: Dec 4 2026, 14:00 PT. This is from a secondary source (AWS Japan blog). The official page returned 403. Check the Devpost clock.
- Demo video: public on YouTube, under 3 minutes. The link in `devpost.md` is still the placeholder `[VIDEO-LINK]` (also in `README.md`).
- Blog: it is `published: false`. Publish it on dev.to after the Devpost entry and before Dec 4. Put the blog URL in the form.
- Social post: post one variant from `social.md`, then put the post URL in the form. Attach a 10-second screen recording of the "Cross the boundary" moment. Check whether the form takes one URL only.
- Best Student Project: the form needs your LinkedIn, student email, year and degree, and school. They go in the Devpost form, not in the write-up.
- Crew app: install it, record the 30-second clip (steps are in `crew-app/README.md`), then update `crew-app-form.md` with what you saw.
- Open the official Kiroween rules page. The rule summaries came from secondary sources.

## Facts only you can confirm

- Hook clip. All files say: "Kiro IDE reported 2 hooks triggered when the agent edited an engine file, and the engine tests passed." This is your report and your clip (video 47 to 54 s). No worker saw it (`docs/verification/r5-report.md`). Keep the line only if the clip shows it. If it fails on camera, change every file to: "Hooks are written and committed. None was filmed firing."
- You are a student. The write-ups say "a student". Add "first-year" only if it is true.
- MCP clip. The write-ups say the MCP server was not seen running inside Kiro IDE. If your clip shows it answering, search for `MCP-CLIP` (an HTML comment beside each MCP line) and switch each line to "I recorded it answering inside Kiro IDE".
- You used Kiro IDE and Kiro Crew only (not Kiro CLI or Kiro Web). Change `devpost.md` if you used them.
- You claim no Kiro powers. Change `devpost.md` if you used one.

## Crew app clip notes (owner)

- Record the clip on the Kiro Crew dashboard with Windows Game Bar (`Win+Alt+R`). Use the demo CSV, so no real data shows.
- The video must be the real app running, so record after step 8 in `crew-app/README.md` works.
- Clip plan (30 s): 0-5 s Apps -> Library, enable the Debt Reaper Crew tile. 5-10 s type run the weekly watch. 10-20 s the alerts, ranked list and not-legal-advice line. 20-25 s the Schedule page, weekly-watch job. 25-30 s close on the alert text.
- Tip: to get the 2 alerts from the demo file, tell the agent: use today 2026-12-01 (the tool accepts a today date).
