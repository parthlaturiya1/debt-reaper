import { forwardRef, useEffect, useState } from 'react';
import { reaperScript } from '../engine/limitation';
import type { DebtVM } from '../app/model';

export const PAYMENT_WARNING =
  'Do not make a partial payment without reading this first -- in some jurisdictions a payment can restart the limitation clock.';

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export interface ResponseCardProps {
  vm: DebtVM;
  onClose: () => void;
  onMessage: (m: string) => void;
}

/** Opened by the Reaper. The script exists only for a TIME_BARRED verdict (legal-safety.md). */
export const ResponseCard = forwardRef<HTMLElement, ResponseCardProps>(function ResponseCard({ vm, onClose, onMessage }, ref) {
  const { result, debt } = vm;
  const script = reaperScript(result);
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (copy === 'idle') return;
    const t = setTimeout(() => setCopy('idle'), 2600);
    return () => clearTimeout(t);
  }, [copy]);

  const doCopy = async () => {
    if (!script) return;
    const ok = await copyText(script);
    setCopy(ok ? 'copied' : 'failed');
    onMessage(ok ? 'Script copied to the clipboard.' : 'Copy failed. Select the script text and copy it by hand.');
  };

  const n = result.daysRemaining;
  // Wording comes from the rule data, never from this file (legal-safety.md).
  const restart = result.verdict === 'TIME_BARRED' ? result.rule?.restartWarning : undefined;
  const unverified = !!result.rule && /UNVERIFIED/.test(result.rule.sourceNote);
  return (
    <section className="response-card" ref={ref} tabIndex={-1} aria-labelledby="rc-h">
      <h4 id="rc-h">Response Card: {debt.label}</h4>
      {script ? (
        <>
          <p className="rc-explain">
            A time limit stops a court case, not the debt. {result.rule?.label} gave {result.rule?.years} years, and that ended on {result.expiryDate}.
          </p>
          <p className="rc-label" id="rc-script-l">Script you can send</p>
          {unverified && <p className="rc-unverified" role="note"><strong>UNVERIFIED</strong> rule: not checked against the statute text. Confirm it before you send the script.</p>}
          <blockquote className="rc-script" id="rc-script" aria-labelledby="rc-script-l">{script}</blockquote>
          {restart && <p className="warn restart" role="note" data-testid="restart-warning">{restart}</p>}
          {restart && result.rule?.restartGloss && <p className="gloss restart-gloss" data-testid="restart-gloss">{result.rule.restartGloss}</p>}
          <div className="actions">
            <button type="button" className="btn" onClick={doCopy} data-copy-state={copy}>
              {copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Copy failed' : 'Copy script'}
            </button>
            <button type="button" className="btn quiet" onClick={onClose}>Close card</button>
          </div>
        </>
      ) : (
        <>
          <p className="rc-explain">
            {result.verdict === 'ENFORCEABLE'
              ? `No script for this debt. It is still inside its limitation period${n === null ? '' : n === 0 ? ', which ends today' : `, which ends in ${n} ${n === 1 ? 'day' : 'days'}`}.`
              : 'No script. No rule is loaded for this jurisdiction, so this app cannot advise you.'}
          </p>
          <div className="actions"><button type="button" className="btn quiet" onClick={onClose}>Close card</button></div>
        </>
      )}
      {result.paymentWarning && <p className="warn" role="note">{PAYMENT_WARNING}</p>}
      {result.rule && (
        <p className="rc-link"><a href="#rule-entry" onClick={(e) => { e.preventDefault(); const el = document.getElementById('rule-entry'); el?.closest('details')?.setAttribute('open', ''); el?.scrollIntoView?.({ block: 'nearest' }); el?.focus(); }}>See the rule and its source</a></p>
      )}
    </section>
  );
});
