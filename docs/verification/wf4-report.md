# WF4 report: current numbers synced to proof.json

Source: `docs/verification/proof.json` and `f6-report.md`: 272 unit (19 files), 34 browser, 0 foreign requests, fps 59.9 desktop / 60 phone (headless, software rendering, CPU 21% busy), Lighthouse 98 / 100 / 100 / 91 on a quiet run; 88, 98, 98 over three runs under 34-43% load.

## Changes (line numbers are after the edit)

| File:line | Before | After |
|---|---|---|
| README.md:87 | 267 passed (18 files), f5-report | 272 passed (19 files), f6-report |
| README.md:88 | 28 passed, axe 0 violations | 34 passed, axe 0 violations, 0 foreign requests |
| README.md:89 | 59.6 desktop, 59.8 phone, f5-fps.json | 59.9 desktop, 60 phone, f6-fps.json |
| README.md:90 | perf 77 busy, 93 to 96 quiet | SEO 91; performance 88 to 98 depending on machine load (98 quiet); f6 sources |
| README.md:93 | reports show 62 to 96 | 62 to 98 across all runs (88 to 98 in the latest three); new sentence before it: numbers come from `docs/verification/proof.json` |
| docs/kiro-story.md:61-64 | 267/18 files; 28; 59.6/59.8; Lighthouse 77 / 93-96 | 272/19 files; 34 + 0 foreign requests; 59.9/60; SEO 91, perf 88 to 98 by load; f6 sources |
| docs/kiro-story.md:65 | source f5-report.md | f6-report.md (value 0 unchanged) |
| docs/kiro-story.md:87 | 62 to 82 busy, 93 to 96 quiet | 62 to 82 in early runs; latest three runs 88, 98, 98 |
| docs/submission/blog-devto.md:54 | 267 unit and 28 browser | 272 unit and 34 browser |
| docs/submission/blog-devto.md:55 | 59.6 / 59.8 fps | 59.9 / 60 fps |
| docs/submission/blog-devto.md:56 | perf 77 busy, 93 to 96 quiet | SEO 91; perf 88 to 98 by load, 98 quiet |
| docs/submission/blog-devto.md:62 | 62 to 96 | 62 to 98 |
| docs/submission/devpost.md:62 | 62 to 82 busy, 93 to 96 quiet | 62 to 82 early; latest three 88, 98, 98 |
| docs/submission/devpost.md:67 | 267 / 28, f5-report | 272 / 34, f6-report |
| docs/submission/devpost.md:68 | 59.6 / 59.8, f5-fps.json | 59.9 / 60, f6-fps.json |
| docs/submission/devpost.md:69 | perf 77 / 93-96 | SEO 91; perf 88 to 98 by load, 98 quiet |
| docs/submission/video-script.md:34 | 59.6 fps number | 59.9 fps number |

## Left as is
- Historical: 148/143 tests (R1/R2), timeline and board score rows, kiro-story.md:34 (G1 run list), the 77 and 62 figures only as "early runs".
- crew-app/README.md and crew-app/FEATURE.md: only "19 tests" (Crew app, k2-report), not a proof.json number. No change.
- social.md, CHECKLIST.md, crew-app-form.md: no current-number claims, no X post touched.
- All placeholders ([VIDEO-LINK], [OWNER-WORDS], MCP-CLIP, CREW-CLIP) untouched.

## Not checked
Numbers were copied from proof.json and f6-report.md, not re-measured. Lighthouse range holds for headless software rendering only.
## Update 2: MCP switch applied, then reverted

The owner first confirmed the MCP clip, then corrected it: the clip does NOT show `evaluate_debt` answering. I applied the switch in 6 files (uncommitted), then reverted all of it with `git checkout` to commit 5e7539a. Nothing from the switch was committed.

| File:line | State now |
|---|---|
| README.md:62, README.md:104 | Reverted: "Not seen running inside Kiro IDE" and the limits line, with both `MCP-CLIP` comments back |
| docs/kiro-story.md:54 | Reverted: "not seen running in Kiro IDE" and comment back |
| docs/submission/blog-devto.md:44 | Reverted: "I have not seen it answer inside Kiro IDE" and comment back |
| docs/submission/devpost.md:118, :136 | Reverted: both honest lines and both comments back |
| crew-app/README.md:67 | Reverted: "tested by spawn tests, not seen answering inside Kiro IDE" and comment back |
| docs/submission/video-script.md:32 | Original line and comment back. The MCP table row (44-47 s) and the shortened clip 1 and 2 rows are removed |
| docs/submission/video-script.md:33 | New optional note: add the MCP row only if a re-recorded clip shows `evaluate_debt` answering |

All 8 `MCP-CLIP` comments are in place, so the switch can be redone. The number sync from the first part is kept. The Crew app is still not run in a live Kiro Crew.