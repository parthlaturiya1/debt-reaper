# Debt Reaper: legal re-check, Kiro power, Kiroween 2026 facts

Research only. Not legal advice. Written 2026-11-28. All text is paraphrased.

Evidence grades used below:

- **VERIFIED-MIRROR**: I read the statute text on a public mirror of the official text (not the official page). Official pages mostly blocked me.
- **SECONDARY**: legal explainer or search snippet. Not enough to drop an UNVERIFIED note.
- **STILL UNVERIFIED**: could not read it. The blocker is named.

Why no row is plain VERIFIED: leginfo.legislature.ca.gov and law.justia.com returned HTTP 403. statutes.capitol.texas.gov returned an empty page. The eCFR API returned nothing. indiacode.nic.in timed out and the thc.nic.in PDF could not be read by my fetch tool (PDF type). The mirrors below are the best I could read.

---

## A. Legal re-check

### A1. Findings that change the rules file

| # | Finding | Rule | Action |
|---|---|---|---|
| 1 | The signed-writing requirement for an acknowledgment is CCP 360. CCP 360.5 is a different section: a waiver of the limitation defence must be in writing and signed. The sourceNote cites only 360.5. | US-CA-CCP337 | Cite "360 and 360.5". |
| 2 | Texas Fin. Code 392.307(d): for a debt buyer, a barred debt is not revived by payment, oral or written reaffirmation, or any other activity. So `restartByWrittenAck: true` is wrong for debt buyers. | US-TX-CPRC16004 | Flag. Data field is one boolean, so say "varies" in the note (see text below) or make it `'varies'`. Owner/engine decision. |
| 3 | India Sec. 19: a payment gives a fresh period only if the payer wrote or signed an acknowledgment of the payment. Payment alone does nothing. `restartByPayment: true` hides this. | IN-1963-ART19 | Keep `true` but fix the gloss and note (below). |
| 4 | India Art. 19 start point: secondary sources agree it is the date the loan is made (not demand). Art. 20 (loan payable on demand) not read. | IN-1963-ART19 | Replace "UNVERIFIED start point" with a SECONDARY note. |
| 5 | Years: India 3, California 4 (written), Texas 4 all match every source I read. | all | No change. |
| 6 | `restartGloss` "paying can start the clock again" is wrong for California (`restartByPayment: false`) and misleading for India (needs a signed note) and Texas debt buyers. Same text on all three rules. | all | Give each rule its own gloss (below). |

### A2. Per-source results

| Source | Status | URL read | What it says (paraphrase, <=30 words) |
|---|---|---|---|
| India Limitation Act 1963, Sec. 18 | VERIFIED-MIRROR (text reproduced by a legal-education site; not indiacode) | https://www.drishtijudiciary.com/to-the-point/ttp-limitation-act/acknowledgment-and-payment-of-debt-or-of-interest-on-legacy | A signed written acknowledgment made before the period ends starts a fresh period from the date it was signed. |
| India Sec. 19 | VERIFIED-MIRROR (same page) | same | A payment made before the period ends starts a fresh period, if the payer's handwriting or signed writing acknowledges the payment. |
| India Schedule Art. 19 (money lent) | SECONDARY | https://testbook.com/question-answer/a-bank-has-loaned-money-to-b-on-2nd-january-2015--6549d9b297adc70f85c4481e (search snippet); also an SC report (indian-supreme-court-judgments.s3.ap-south-1.amazonaws.com/data/pdf/year=2020/english/2020_8_272_290_EN.pdf) | Suit for money lent: 3 years, running from when the loan is made. Official schedule wording not read. Blocked: indiacode timeout, PDF unreadable. |
| India Art. 20 | STILL UNVERIFIED | none | Not found in a readable form. Do not cite. |
| Indian Contract Act Sec. 25(3) | SECONDARY (snippet) | https://testbook.com/question-answer/x-owes-y-rs-20000-but-this-debt-is-barred-by-lim--6554a330e3e8653eef735da9 | A written, signed promise to pay all or part of a time-barred debt is enforceable without new consideration. |
| California CCP 337 | SECONDARY | https://www.kolmogorovlaw.com/statute-of-limitations-breach-of-contract-california ; https://codes.findlaw.com/ca/code-of-civil-procedure/ccp-sect-337/ (snippet only) | Action on a written contract: 4 years. leginfo and justia returned 403. |
| California CCP 339 | SECONDARY | https://lurie-law.com/how-long-do-you-have-to-sue-for-breach-of-contract-in-california/ | Oral or implied contract: 2 years. Typically from breach. |
| California CCP 360 | VERIFIED-MIRROR (full text in findlaw snippet) | https://codes.findlaw.com/ca/code-of-civil-procedure/ccp-sect-360/ | An acknowledgment or promise needs a signed writing. A payment on a promissory note restarts time but never revives a barred claim. |
| California CCP 360.5 | SECONDARY (forum quote) | https://www.creditinfocenter.com/community/topic/238600-statute-of-limitations-reset-in-ca/ | A waiver of the limitation defence only counts if written and signed by the debtor. Official page not read. |
| Texas CPRC 16.004 | VERIFIED-MIRROR | https://texas.public.law/statutes/tex._civ._practice_and_remedies_code_section_16.004 | Suit on "debt" must be brought within 4 years after the cause of action accrues. |
| Texas CPRC 16.051 | STILL UNVERIFIED | none | Residual 4-year rule. Not read. |
| Texas CPRC 16.065 | VERIFIED-MIRROR | https://texas.public.law/statutes/tex._civ._practice_and_remedies_code_section_16.065 | After the claim is due, an acknowledgment cannot defeat limitations unless it is in writing and signed by the party charged. |
| Texas Fin. Code 392.307 | VERIFIED-MIRROR | https://texas.public.law/statutes/tex._fin._code_section_392.307 | A debt buyer cannot sue after limitations ends. Payment, reaffirmation or other activity does not revive the barred debt. Notice text required. |
| CFPB Reg F 12 CFR 1006.26 | VERIFIED-MIRROR (Cornell LII, shows (a) and (b) only) | https://www.law.cornell.edu/cfr/text/12/1006.26 | A debt collector must not sue, or threaten to sue, on a time-barred debt. Bankruptcy proofs of claim are excepted. |
| FDCPA 15 U.S.C. 1692c(c) (cease contact) | STILL UNVERIFIED | none | Not fetched. Reg F also has its own cease-communication rule; not read. |

### A3. Proposed replacement text (data only)

Use these only for the fields named. They state what I read and keep UNVERIFIED where I could not.

**IN-1963-ART19**

```
label: 'India: Limitation Act 1963, Art. 19 (money lent)'   // unchanged

restartGloss: 'In plain words: a signed letter, or a payment you sign for, can start the clock again.'

sourceNote:
'Limitation Act 1963, Schedule, Art. 19 (suit for money lent): 3 years from when the loan is made (secondary sources; schedule text not read, UNVERIFIED). Sec. 18: a signed written acknowledgment made before the period ends starts a fresh period. Sec. 19: a payment made before the period ends starts a fresh period only if the payer writes or signs an acknowledgment of it (Sec. 18 and 19 read on a mirror, not indiacode). After expiry, only a new signed written promise to pay counts (Contract Act Sec. 25(3), secondary). Art. 20 (loan payable on demand) not checked. No "cease contact" right is cited for India.'
```

**US-CA-CCP337**

```
label: 'California: Code of Civil Procedure 337 (written contract)'   // unchanged

restartGloss: 'In plain words: a payment alone does not bring a dead debt back. A signed writing can.'

sourceNote:
'Cal. Code Civ. Proc. 337: 4 years on a written contract (secondary; leginfo blocked, UNVERIFIED). Oral or implied contract is 2 years under 339 (secondary). CCP 360 (read on a mirror): an acknowledgment or promise needs a signed writing, and a payment never revives a claim that is already barred. CCP 360.5 (secondary): a waiver of the limitation defence must be written and signed. Cease contact: FDCPA 15 U.S.C. 1692c(c) (not read, UNVERIFIED). Reg F 12 CFR 1006.26(b) (read on Cornell LII): a debt collector may not sue or threaten to sue on a time-barred debt.'
```

**US-TX-CPRC16004**

```
label: 'Texas: Civil Practice and Remedies Code 16.004 (debt)'   // unchanged

restartGloss: 'In plain words: it depends who is collecting. A debt buyer cannot bring the debt back by payment or by a promise.'

sourceNote:
'Tex. Civ. Prac. & Rem. Code 16.004(a)(3): suit on a debt within 4 years after the claim accrues (read on texas.public.law). 16.051 not read, UNVERIFIED. 16.065: after the claim is due, an acknowledgment only counts if written and signed. Fin. Code 392.307(c)-(d): a debt buyer cannot sue after the period ends, and payment, oral or written reaffirmation, or other activity does not revive the barred debt (read on texas.public.law). For a collector who is not a debt buyer, the effect of payment is not checked, UNVERIFIED. Cease contact: FDCPA 15 U.S.C. 1692c(c) (not read, UNVERIFIED). Reg F 12 CFR 1006.26(b): no suit or threat of suit on a time-barred debt.'
```

**Field flags for the engine owner (no edit made)**

- US-TX: `restartByWrittenAck: true` is true for a non-buyer original creditor (16.065) but false for a debt buyer (392.307(d)). Needs a `'varies'` value or a note. The type may not allow `'varies'` there; check `types.ts`.
- US-CA: `restartOnlyBeforeExpiry: false` fits CCP 360 (a new signed promise can count after expiry). Keep it. I did not read case law on revival.
- IN: `restartOnlyBeforeExpiry: true` matches Sec. 18 and 19 text. `restartByWrittenAck: true` after expiry is only through Contract Act 25(3), not Sec. 18. Keep, with the note above.
- The three rules share one `restartWarning`. Fine, but the `restartGloss` should differ (text above).

---

## B. Kiro powers

Sources: https://kiro.dev/docs/powers/ (updated 2026-11-12), https://kiro.dev/docs/powers/installation/, https://kiro.dev/powers/ (official).

**What a power is.** A package (plugin.json, optional skills, optional mcp.json). Kiro loads it when your chat mentions its keywords. It lives in the IDE, not in your app.

**Powers on the registry page that touch this project** (I read only the catalog blurbs, page was cut at ~4 KB; many more exist):

| Power | What it adds | Fit |
|---|---|---|
| GitWarren | Local code review. Agent opens a review of its changes, you comment on lines, it replies and fixes. Blurb says nothing leaves the computer. | Best fit. No app change, no account named in the blurb. |
| BrowserStack | Test runs on real browsers/devices, accessibility scans, test reports. | Needs a BrowserStack account and network. Not recommended. |
| Netlify (named in docs) | Deploy to Netlify. | Project plan uses GitHub Pages, so no. |
| Figma / Figr | Design to code, design systems. | Not needed for a finished UI. |
| AWS Core and others | AWS infra. | Out of scope. |

I found no power for GitHub Pages deploy, axe/accessibility audit that is local, or docs. Not exhaustively searched.

**Recommendation: GitWarren.** Reasons: it reviews code on your machine, adds nothing to the app bundle, adds no network call to the app, and gives a real "used a power" story for the Kiro write-up. The official rules ask which powers you used (see C). Risk: I did not read the GitWarren page or its install requirements (gitwarren.com is the vendor site, https://gitwarren.com/). Check it needs no sign-in before you record.

**Owner clip steps (Kiro IDE).** Do not switch branches. Do not commit. Screen-record from step 1.

1. Open Kiro IDE on `C:\Users\HP\.kiro\crew\workspace\debt-reaper`.
2. Click the Ghosty icon with the lightning bolt (Powers panel).
3. In Available Powers, click the search icon and type `GitWarren`.
4. Click the power, read the details, then click `+ Install`. Say aloud if it asks for sign-in; stop if it does.
5. Click `Try`. It runs onboarding.
6. In chat, type: `Use GitWarren to review my uncommitted changes in this repo. Read only. Do not edit files.` The power should activate on the keyword.
7. Open the review link it gives. Add one line comment. Let the agent reply. Do not let it apply fixes (scope guard).
8. Screenshot the Installed list showing GitWarren, and the review page.
9. Note the Kiro IDE version (Help, About) for the write-up.

If the power is missing from the panel, use `Add Custom Power`, then `Import power from a repository URL`, and paste the GitHub URL from the power's page on kiro.dev/powers.

---

## C. Kiroween 2026 facts

Official page https://kiroween.devpost.com/ and /rules returned 403. The most complete source I could read is an AWS Japan blog that summarises the official Rules as of 2026-10-31 (https://aws.amazon.com/jp/blogs/news/kiroween-2026/). It is Amazon's own site but not the rules page, so I mark it SECONDARY-OFFICIAL. A second summary is on AWS Builder Center (https://builder.aws.com/content/3LWfIgHmjUGOCCYX7sZXC0DJSn6/kiro-weekly-reading-list-1st-november-2026).

### Dates

| Fact | Source |
|---|---|
| Submissions open Oct 30 2026 9:00 PT. Registration and submission deadline Dec 4 2026 14:00 PT (= Dec 5 07:00 JST per AWS JP, = Dec 5 03:30 IST by my arithmetic). No extension. | SECONDARY-OFFICIAL (AWS JP); date also on https://kiro.dev/events/ (official search snippet) |
| Free-credit request deadline Dec 1 12:00 PT. 4,000 credits, one per person. | SECONDARY-OFFICIAL |
| Judging Dec 16 to Jan 29 2027. Winners about Feb 3 2027, 9:00 PT. | SECONDARY-OFFICIAL; Feb 3 also in the official /rules search snippet |
| Project must be new: nothing started before Oct 30. Pre-existing code beyond frameworks/libraries/starters must be disclosed. | SECONDARY-OFFICIAL, AWS Builder Center |

**Risk for Debt Reaper:** its first commit is 2026-11-27 (git log). That is after Oct 30, so it passes the "new project" rule.

### Categories (one per entry)

Resurrection (revive a dead technology), Frankenstein (stitch incompatible technologies), Skeleton Crew (one lean template shown by two separate apps in separate folders), Costume Contest (any app, haunting polished UI). Source: SECONDARY-OFFICIAL, plus AWS Builder Center. Pick one only.

### Prizes

| Prize | Amount | Rule (paraphrase) | Source |
|---|---|---|---|
| Overall 1st / 2nd / 3rd | $30,000 / $20,000 / $10,000 | One main prize per entry (overall or category). | SECONDARY-OFFICIAL |
| Best of each category | $5,000 each | | SECONDARY-OFFICIAL |
| Best Startup Project | $10,000 | Entrant is a startup founder. LinkedIn and startup site needed. | SECONDARY-OFFICIAL |
| Best Ghost of Kiroween Past | $2,000 | Entrant registered for Kiroween 2025. New project only. | SECONDARY-OFFICIAL |
| Best Kiro Crew App | $1,000 | Submit the Crew app repo and a feature description. Kiro team picks from the top 50 scoring entries that include one, on usefulness and technical novelty. A Crew app runs inside Kiro Crew (dashboard page, agents, skills, MCP, cron). | SECONDARY-OFFICIAL |
| Best Student Project (per category) | $1,500 + 1 year Kiro Pro Max | Whole team students. LinkedIn, student email, year and degree, school. Proof may be asked. | SECONDARY-OFFICIAL |
| Best Demo | $1,000 | No sign-up. Among top 10% overall, highest Presentation score. | SECONDARY-OFFICIAL |
| Bonus Blog Prize | 2,000 Kiro credits, 100 winners | See below. | SECONDARY-OFFICIAL |
| Social Blitz Prize | 3 months Kiro Pro+, 5 winners | Post on social media during the window, start with #KiroweenHackathon26, say what you like most about Kiro and how it changed your building. Submit the post URL. | SECONDARY-OFFICIAL |

A separate source says the prize pool is $100,000 across 15 cash winners plus 100 blog winners (https://devpost.com/software/specterspec-kiroween-auditor, SECONDARY, a project page). Bonus prizes can stack; the main prize cannot.

### Blog prize rules

- Publish an article about Kiro and your project on an external blog service, during the submission window. State in the text that it was written for Kiroween 2026. Submit the URL in the form. The 100 qualifying entries with the highest scores win. Source: SECONDARY-OFFICIAL (AWS JP).
- No required platform or tags were found in what I could read. Entrants use dev.to and put "Kiroween 2026" in the title (e.g. https://dev.to/sw_d22bda9c33c1dd3f0e/ghost-foreman-your-agents-work-you-have-a-life-built-with-kiro-for-kiroween-2026-35p0, which opens by naming the Bonus Blog Prize and its category, and is a Best Kiro Crew App entry). That is practice, not a rule. STILL UNVERIFIED: exact tags, minimum length.
- The official /rules page is the only place to confirm. Owner should open it in a browser.

### Submission requirements (SECONDARY-OFFICIAL)

| Item | Requirement |
|---|---|
| Repo | Public GitHub only (not GitLab, Bitbucket). Include source, assets, run steps. |
| License | An open-source licence file that GitHub shows in the About box. **Debt Reaper has no LICENSE file in the repo root today.** |
| `/.kiro` | Directory at the repo root showing specs, hooks, steering. It must not be in `.gitignore`, or the entry may be disqualified. Debt Reaper has a `.kiro` folder. |
| Working app | A URL. If login is needed, give judge credentials in the form (private field). |
| Text | Description of features. |
| Demo video | Under 3 minutes, shows it running on the device it was built for, public on YouTube. No unlicensed trademarks or music. Judges may stop watching at 3:00. |
| Kiro use write-up | How you used Kiro. The page lists examples: which Kiro (IDE, CLI, Web, Crew), custom agents, hooks, spec-driven vs vibe coding, steering, MCP, property-based tests, which powers and whether you would have used the tools without them. |
| Language | English, or full English translation. |
| "Built With" | Not found in what I could read. STILL UNVERIFIED. The Devpost form has a Built With field in the usual Devpost layout; confirm in the form. |
| Disqualifier | Judges may disqualify entries that use Kiro too little. |

### Judging (SECONDARY-OFFICIAL)

Pass/fail on theme fit and Kiro use, then five criteria at 20% each, scored 0 to 10: Potential Impact, Technological Implementation, Design, Innovation/Idea, Presentation. Demo video quality counts toward Presentation.

### Kiro Crew story (for the write-up and blog)

Fact for the owner: entrants who got Crew mentions wrote about what Kiro did and what it did not do (AWS Builder Center weekly list, SECONDARY). That fits the honesty in the app's UNVERIFIED notes. Only claim Crew features that the repo's provenance records show. Do not claim hooks or powers ran unless a clip shows it.

---

## Not done / risks

- No primary page was read for any statute. Every legal row is a mirror, a secondary source, or unread. Keep the app's "not legal advice" wording.
- Art. 20 (India), CPRC 16.051, FDCPA 1692c(c) and Reg F 1006.26(c) onward not read.
- I did not read GitWarren's page, so its sign-in and cost are unknown.
- Blog tags and the "Built With" field are unconfirmed. Devpost /rules was blocked.
- The IST deadline is my own conversion. Check the Devpost clock.
