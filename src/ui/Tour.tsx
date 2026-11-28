import { useEffect, useState } from 'react';
import type { TourPlan } from '../app/tour';
import { END_LINE } from '../app/tour';
import { PROOF } from '../app/proof';

export interface TourApi {
  view: (v: 'graveyard' | 'fog') => void;
  lantern: (on: boolean) => void;
  reveal: (on: boolean) => void;
  cancel: (id: string) => void;
}

/** The 30-second Judge tour. It drives the real controls and shows one caption per step. Reduced motion: stepped slides, no timers. */
export function Tour({ plan, api, reduced, onDone }: { plan: TourPlan; api: TourApi; reduced: boolean; onDone: () => void }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const step = plan.steps[i]!;
  const last = i === plan.steps.length - 1;

  // Each step drives the app once. Deferred clicks are cancelled if the step changes first.
  useEffect(() => {
    let t = 0;
    const click = (sel: string, wait = 450) => { t = window.setTimeout(() => (document.querySelector(sel) as HTMLElement | null)?.click(), reduced ? 80 : wait); };
    switch (step.id) {
      case 'intro': api.view('graveyard'); api.lantern(false); api.reveal(false); break;
      case 'lantern': api.lantern(true); break;
      case 'cancel': if (plan.netflixId) api.cancel(plan.netflixId); break;
      case 'reveal': api.lantern(false); api.reveal(true); break;
      case 'fog': api.reveal(false); api.view('fog'); break;
      case 'cross': click('.fog-view .btn.hero'); break;
      case 'card': t = window.setTimeout(() => { if (!document.getElementById('response-card')) (document.querySelector('.reaper-btn') as HTMLElement | null)?.click(); }, 300); break;
      case 'end': api.view('graveyard'); api.lantern(false); break; // the Add-yours drawer stays closed behind the end card; it opens on Done
      default: break;
    }
    return () => window.clearTimeout(t);
    // api is rebuilt each render by the parent; only the step decides what runs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  // Done (button or timer) ends the tour, then opens the Add-yours drawer so the viewer can try their own.
  const finish = () => {
    onDone();
    window.setTimeout(() => { const b = document.querySelector('.legend-row .quick-add > button') as HTMLElement | null; if (b && b.getAttribute('aria-expanded') !== 'true') b.click(); }, 80);
  };

  useEffect(() => {
    if (!playing || reduced) return;
    const t = window.setTimeout(() => (last ? finish() : setI((n) => n + 1)), step.ms);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, playing, reduced, last, step.ms, onDone]);

  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape') onDone(); };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [onDone]);

  return (
    <>
      {step.id === 'end' && (
        <div className="tour-end" data-testid="tour-end" aria-hidden="true"><div className="tour-end-panel"><p>{END_LINE}</p><ul className="tour-proof">{PROOF.map((p) => <li key={p}>{p}</li>)}</ul></div></div>
      )}
      <section className="tour-bar" role="region" aria-label="Judge tour" data-testid="tour">
        <p className="tour-caption" role="status" aria-live="polite" data-testid="tour-caption">{step.caption}</p>
        <div className="tour-controls">
          <span className="tour-count" aria-label={`Step ${i + 1} of ${plan.steps.length}`}>{i + 1}/{plan.steps.length}</span>
          {!reduced && <button type="button" className="btn small" aria-pressed={!playing} onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</button>}
          {!last && <button type="button" className="btn small" onClick={() => setI((n) => n + 1)}>Next</button>}
          <button type="button" className="btn small hero" autoFocus onClick={last ? finish : onDone}>{last ? 'Done' : 'Stop tour'}</button>
          <span className="tour-hint">Esc stops</span>
        </div>
      </section>
    </>
  );
}
