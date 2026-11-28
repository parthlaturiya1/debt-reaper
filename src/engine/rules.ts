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
    restartWarning: 'A payment or a written acknowledgment may restart the clock in some places. Read before you reply.',
    restartGloss: 'In plain words: paying can start the clock again.',
    sourceNote:
      'Limitation Act 1963, Schedule, Art. 19 (suit for money lent, 3 years; secondary sources only). UNVERIFIED: exact Art. 19/20 wording and the start point (loan date vs demand). Sec. 18 (written signed acknowledgment) and Sec. 19 (part payment, with acknowledgment) give a fresh period only if made before the period ends. After expiry a new written promise is needed (Contract Act Sec. 25(3), UNVERIFIED). No "cease contact" right is cited for India.',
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
    restartWarning: 'A payment or a written acknowledgment may restart the clock in some places. Read before you reply.',
    restartGloss: 'In plain words: paying can start the clock again.',
    sourceNote:
      'Cal. Code Civ. Proc. 337 (4 years, written contract; oral is 2 years under 339). New period needs a signed writing (CCP 360.5). UNVERIFIED: statute text read only via secondary sources. Cease contact: FDCPA 15 U.S.C. 1692c(c) applies to third-party collectors.',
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
    restartWarning: 'A payment or a written acknowledgment may restart the clock in some places. Read before you reply.',
    restartGloss: 'In plain words: paying can start the clock again.',
    sourceNote:
      'Tex. Civ. Prac. & Rem. Code 16.004 and 16.051 (4 years). Written acknowledgment can revive (16.065). Fin. Code 392.307: a payment does not restart the clock for debt buyers; for others it varies. UNVERIFIED: statute text read only via secondary sources. Cease contact: FDCPA 15 U.S.C. 1692c(c).',
  },
];

// Rule data (text only): shown beside every time-barred verdict. No organisation is named because impact.md has no sourced one.
export const LEGAL_HELP_LINE = 'Get free legal help before you reply.';
