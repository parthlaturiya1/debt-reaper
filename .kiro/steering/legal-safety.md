---
inclusion: always
---
# Legal safety

Never render a TIME_BARRED verdict without displaying `rule.label` and `rule.sourceNote`. Never display advice for a jurisdiction with no loaded rule; show "cannot advise" instead. Always show the payment-restart warning when `paymentWarning` is true. Never store or transmit user debt data off-device.

Additions (decided by the lead after the plan review):
- Never write "not legally required to pay" or "you do not have to pay". Use exactly: "Time-barred: a court case to collect this is likely barred. The debt may still exist." Limitation bars the court case. It does not erase the debt.
- The Reaper script only states that the debt appears time-barred under the rule's statute. It must NOT admit the debt, acknowledge it, or promise a payment. It adds a "please cease contact" line only where `rule.ceaseContactApplies` is true. Where it is false, that line is absent. A test checks the script text (`src/engine/limitation.test.ts`).
- The script is shown only for a TIME_BARRED verdict. Never for ENFORCEABLE or UNKNOWN.
- Show a visible, persistent disclaimer: demo-grade rules, not legal advice.
- Every rule carries `sourceNote` and an `illustrative` flag. Anything not checked against the statute text is marked UNVERIFIED in `sourceNote`.
- A payment or a written reply can restart the clock or count as an acknowledgment in some places. The warning text comes from the rule, not from the UI.
