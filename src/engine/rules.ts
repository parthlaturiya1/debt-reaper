import type { JurisdictionRule } from './types';

// Illustrative demo rules. Not legal advice. Anything marked UNVERIFIED was not checked against the statute text.
export const RULES: JurisdictionRule[] = [
  {
    id: 'IN-1963-ART19',
    label: 'India: Limitation Act 1963, Art. 19 (money lent)',
    years: 3,
    restartByPayment: true,
    restartByWrittenAck: true,
    restartOnlyBeforeExpiry: true,
    ceaseContactApplies: false,
    illustrative: true,
    restartWarning: 'A signed acknowledgment, or a payment you sign for, may restart the clock, but only if made before the date. Read before you reply.',
    restartGloss: 'In plain words: a signed letter, or a payment you sign for, can start the clock again.',
    sourceNote:
      'Limitation Act 1963, Schedule, Art. 19 (suit for money lent): 3 years from when the loan is made (secondary sources; schedule text not read, UNVERIFIED). Sec. 18: a signed written acknowledgment made before the period ends starts a fresh period. Sec. 19: a payment made before the period ends starts a fresh period only if the payer writes or signs an acknowledgment of it (Sec. 18 and 19 read on a mirror, not indiacode). After expiry, only a new signed written promise to pay counts (Contract Act Sec. 25(3), secondary). Art. 20 (loan payable on demand) not checked. No "cease contact" right is cited for India.',
  },
  {
    id: 'US-CA-CCP337',
    label: 'California: Code of Civil Procedure 337 (written contract)',
    years: 4,
    restartByPayment: false,
    restartByWrittenAck: true,
    restartOnlyBeforeExpiry: false,
    ceaseContactApplies: true,
    illustrative: true,
    restartWarning: 'A signed writing may restart the clock. A payment alone does not. Read before you reply.',
    restartGloss: 'In plain words: a payment alone does not start the clock again. A signed writing can.',
    sourceNote:
      'Cal. Code Civ. Proc. 337: 4 years on a written contract (secondary; leginfo blocked, UNVERIFIED). Oral or implied contract is 2 years under 339 (secondary). CCP 360 (read on a mirror): an acknowledgment or promise needs a signed writing, and a payment never revives a claim that is already barred. CCP 360.5 (secondary): a waiver of the limitation defence must be written and signed. Cease contact: FDCPA 15 U.S.C. 1692c(c) (not read, UNVERIFIED). Reg F 12 CFR 1006.26(b) (read on Cornell LII): a debt collector may not sue or threaten to sue on a time-barred debt.',
  },
  {
    id: 'US-TX-CPRC16004',
    label: 'Texas: Civil Practice and Remedies Code 16.004 (debt)',
    years: 4,
    restartByPayment: 'varies',
    restartByWrittenAck: true,
    restartOnlyBeforeExpiry: false,
    ceaseContactApplies: true,
    illustrative: true,
    restartWarning: 'A written, signed acknowledgment may restart the clock, but not for a debt buyer. Read before you reply.',
    restartGloss: 'In plain words: it depends who is collecting. A debt buyer cannot start the clock again by payment or by a promise.',
    sourceNote:
      'Tex. Civ. Prac. & Rem. Code 16.004(a)(3): suit on a debt within 4 years after the claim accrues (read on texas.public.law). 16.051 not read, UNVERIFIED. 16.065: after the claim is due, an acknowledgment only counts if written and signed. Fin. Code 392.307(c)-(d): a debt buyer cannot sue after the period ends, and payment, oral or written reaffirmation, or other activity does not revive the barred debt (read on texas.public.law). For a collector who is not a debt buyer, the effect of payment is not checked, UNVERIFIED. Cease contact: FDCPA 15 U.S.C. 1692c(c) (not read, UNVERIFIED). Reg F 12 CFR 1006.26(b): no suit or threat of suit on a time-barred debt.',
  },
];

// Rule data (text only): shown beside every time-barred verdict. No organisation is named because impact.md has no sourced one.
export const LEGAL_HELP_LINE = 'Get free legal help before you reply.';
