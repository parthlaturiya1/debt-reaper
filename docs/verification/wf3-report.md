# WF3 report: board-w3 fixes 1-11

Local commit only, not pushed. Edited only: README.md, docs/kiro-story.md, docs/submission/**, crew-app/README.md, crew-app/FEATURE.md. Numbers unchanged (proof.json sync comes later).

## Fixes

| # | Result |
|---|---|
| 1 MCP switch | Not applied on purpose: the owner has not confirmed the clip. All 8 `MCP-CLIP` comments kept (list below). |
| 2 Start date | `devpost.md`: now says the contest window opened 30 Oct 2026 (AWS summary of the rules, SECONDARY-OFFICIAL, `docs/research/legal-and-powers.md` part C) and the first commit is 27 Nov 2026 (`a600ca4`, `git log`). It says the rules page itself was not opened. |
| 3 Writers score | README line 81 and story score table (new W3 8.1 row, "Caps" reference) now include W3 and link `board-w3.md`. |
| 4 Story timeline | Last row now has WF2 (`ce0f686`) and W3. |
| 5 Voice-over | Rows 0-5 s (8 words), 25-40 s (20 words), 47-54 s (10 words) shortened as the board wrote. |
| 6 Social V2 | Number added ($86 vs $219). 228 chars with a 23-char link (limit 280). |
| 7 Devpost action line | "Try it" line plus `[VIDEO-LINK]` added under the first paragraph. |
| 8 Devpost length | Removed Tagline section, last "What we learned" line, long property-test sentence (now a pointer). Words 1,860 -> 1,828 after adding fix 2 and 7 text (about 120 cut, about 90 added). Not at the board's saving. |
| 9 Crew form status | Kept current sentence. Replacement text stored in a `CREW-CLIP` comment (form and FEATURE.md; FEATURE.md also got the status line). |
| 10 Crew README example | Added, marked "owner to confirm", with `[CREW-CLIP: ...]`. |
| 11 Blog opening | `[OWNER-WORDS: ...]` placeholder before the old sentences. Nothing invented. |

## Placeholders for the owner (one pass)

| Tag | Where (file:line) | What to do |
|---|---|---|
| `[VIDEO-LINK]` | README.md:5, docs/submission/devpost.md:5, devpost.md:97, CHECKLIST.md:7 | Paste the YouTube URL. |
| Live link (works after push) | README.md:5, devpost.md:5 | Push, open the tour URL, then delete "(works after the push)". |
| `[OWNER-WORDS]` | blog-devto.md:14, social.md:8 | Write your own 2 true sentences (blog); your own "like most" line (social). Also add to README/story/Devpost if wanted (board: Story cap). |
| `MCP-CLIP` | README.md:62, README.md:102, kiro-story.md:54, blog-devto.md:44, devpost.md:118, devpost.md:136, video-script.md:32, crew-app/README.md:67 | Watch the clip. If it shows an answer, apply board-w3 fix 1. Else change nothing. |
| `CREW-CLIP` | crew-app-form.md:23, crew-app/FEATURE.md:15, crew-app/README.md:13 | After the 30-second clip, apply the stored text. Delete the "2 alerts" example if the clip does not show it. |

## Counts (words / chars, after edits)

devpost 1,828 / 11,091. blog 986 / 6,047. video-script 802 / 4,116. social 308 / 1,940. crew-app-form 460 / 2,673. README 1,133 / 7,085. kiro-story 1,648 / 9,206. crew-app/README 877 / 5,504. FEATURE 348 / 1,966.
Voice-over per row (words): 8, 16, 11, 20, 7, 4, 10, 23, 16, 12.

## Not checked

No URL opened, no clip watched, no scores re-run. Social V1 count (255) now excludes the placeholder, so recount after the owner edits. Devpost is still long.
