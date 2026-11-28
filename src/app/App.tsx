import { useCallback, useEffect, useRef, useState } from 'react';
import { importCsv } from '../data/csv';
import { GraveyardView } from '../ui/GraveyardView';
import { TableView } from '../ui/TableView';
import { FogView } from '../ui/FogView';
import type { Domain } from '../ui/Lantern';
import { announceCancel, dayWord, demoState, loadState, saveState, STORAGE_KEY, subVMs, TODAY } from './model';
import { buildTour } from './tour';
import type { TourPlan } from './tour';
import { Tour } from '../ui/Tour';
import { saveGraveyardPng } from '../ui/exportPng';
import type { Debt, Subscription } from '../engine/types';
import type { AppState, SubVM } from './model';

type View = 'graveyard' | 'fog' | 'table';

function prefersReduced(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type Phase = 'line' | 'rise' | 'done';
const INTRO_LINE_MS = 2500;

export function App({ intro = false, autoTour = false }: { intro?: boolean; autoTour?: boolean } = {}) {
  const [state, setState] = useState<AppState>(() => loadState());
  const [view, setView] = useState<View>('graveyard');
  const [message, setMessage] = useState('');
  const [lantern, setLantern] = useState(false);
  const [justBuried, setJustBuried] = useState<string | null>(null);
  const [returnFocusId, setReturnFocusId] = useState<string | null>(null);
  const [reduced, setReduced] = useState(prefersReduced);
  const fileRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>(() => (intro && !autoTour && !prefersReduced() ? 'line' : 'done'));
  const [introRun, setIntroRun] = useState(0);

  const [more, setMore] = useState(false); // phone only: secondary actions sit behind one More control (a control, not a view)
  const [reveal, setReveal] = useState(false);
  const toggleReveal = useCallback(() => setReveal((v) => !v), []);

  // The tour shows demo data in memory only; the user's own data stays in storage until the tour restores it.
  const [tour, setTour] = useState<TourPlan | null>(null);
  const snap = useRef<{ state: AppState; view: View; lantern: boolean; reveal: boolean } | null>(null);
  useEffect(() => { if (!tour) saveState(state); }, [state, tour]);

  // Key R toggles Reveal mode (not while typing, not with a modifier key).
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.key !== 'r' && e.key !== 'R') || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (phase !== 'done') return;
      setReveal((v) => !v);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [phase]);

  // Announce once per switch or view change: how many effects carry a note.
  useEffect(() => {
    if (!reveal || phase !== 'done') return;
    const n = document.querySelectorAll('[data-note]').length;
    if (n > 0) setMessage(`Reveal mode on: ${n} effects, each tied to a number.`);
  }, [reveal, view, phase]);

  // The More menu is a control: it closes after any action, on a view change and on Esc.
  useEffect(() => { setMore(false); setMessage(''); }, [view]); // a status line belongs to the view it was said in
  useEffect(() => {
    if (!more) return;
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMore(false); document.querySelector<HTMLElement>('.more-btn')?.focus(); } };
    const away = (e: PointerEvent) => { if (!(e.target as HTMLElement).closest('#demo-tools, .more-btn')) setMore(false); }; // outside click closes
    window.addEventListener('keydown', on);
    window.addEventListener('pointerdown', away);
    return () => { window.removeEventListener('keydown', on); window.removeEventListener('pointerdown', away); };
  }, [more]);

  // Every view starts at the top, so the title is never cut off.
  useEffect(() => { try { window.scrollTo(0, 0); } catch { /* no layout (tests) */ } }, [view]);

  // Cinematic opening: the line, then the graveyard rises and the headline counts up. Any key or click skips it.
  useEffect(() => {
    if (phase === 'done') return;
    const ms = phase === 'line' ? INTRO_LINE_MS : 3200 / state.speed;
    const t = window.setTimeout(() => setPhase(phase === 'line' ? 'rise' : 'done'), ms);
    const skip = () => setPhase('done');
    window.addEventListener('keydown', skip);
    window.addEventListener('pointerdown', skip);
    return () => { window.clearTimeout(t); window.removeEventListener('keydown', skip); window.removeEventListener('pointerdown', skip); };
  }, [phase, state.speed]);
  useEffect(() => { if (reduced && phase !== 'done') setPhase('done'); }, [reduced, phase]);
  const replay = () => { setView('graveyard'); setIntroRun((n) => n + 1); setPhase('line'); };

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);

  const cancel = useCallback((vm: SubVM) => {
    setState((s) => (s.cancelled[vm.sub.id] ? s : { ...s, cancelled: { ...s.cancelled, [vm.sub.id]: { at: TODAY, saved: vm.annual } } }));
    setMessage(announceCancel(vm));
    try { window.scrollTo(0, 0); } catch { /* no layout (tests) */ }
    setJustBuried(vm.sub.id);
    if (view === 'graveyard') setReturnFocusId(vm.sub.id);
  }, [view]);

  const keep = useCallback((vm: SubVM) => {
    setState((s) => (s.reminders.includes(vm.sub.id) ? s : { ...s, reminders: [...s.reminders, vm.sub.id] }));
    setMessage(`${vm.sub.name} kept. Reminder saved on this device.`);
  }, []);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    setMore(false);
    if (!file) return;
    const res = importCsv(await file.text());
    if (res.subscriptions.length + res.debts.length === 0) {
      setMessage(`Nothing imported. ${res.errors.length} problem rows. First: line ${res.errors[0]?.line ?? '?'}: ${res.errors[0]?.message ?? 'empty file'}`);
      return;
    }
    setState((s) => ({ ...s, subs: res.subscriptions, debts: res.debts, cancelled: {}, reminders: [] }));
    setJustBuried(null);
    setMessage(`Imported ${res.subscriptions.length} subscriptions and ${res.debts.length} debts. ${res.errors.length} rows skipped. Data stays on this device.`);
  };

  const reset = () => {
    setState((s) => ({ ...demoState(), speed: s.speed }));
    setJustBuried(null);
    setMessage('Demo data loaded.');
  };

  const clearMine = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* private mode */ }
    setState((s) => ({ ...demoState(), speed: s.speed }));
    setJustBuried(null);
    setMessage('Your data was cleared from this device. The demo is back.');
  };

  const addSub = (sub: Subscription) => {
    setState((s) => ({ ...s, subs: [...s.subs, sub] }));
    const vm = subVMs({ ...state, subs: [...state.subs, sub] }).find((v) => v.sub.id === sub.id);
    setMessage(`${sub.name} added. It renews in ${vm?.daysUntil} days.${vm && vm.opacity > 0 ? ` Unused ${vm.daysUnused} days, so it is a ghost.` : ''} Saved on this device.`);
    setReturnFocusId(sub.id);
  };
  const addDebt = (debt: Debt) => {
    setState((s) => ({ ...s, debts: [...s.debts, debt] }));
    setMessage(`${debt.label} added to Debt Fog. Saved on this device.`);
  };
  const savePng = () => {
    try { setMessage(`Saved ${saveGraveyardPng(state)}. Made on this device, nothing was uploaded.`); } catch (e) { setMessage(`Could not save the picture: ${(e as Error).message}`); }
  };

  // Judge tour: swap in the demo data, play, then put the user's own state back.
  const startTour = useCallback(() => {
    if (snap.current) return;
    snap.current = { state, view, lantern, reveal };
    setState(demoState());
    setPhase('done');
    setTour(buildTour());
    setMore(false);
  }, [state, view, lantern, reveal]);
  const endTour = useCallback(() => {
    const s = snap.current;
    snap.current = null;
    setTour(null);
    if (!s) return;
    setState(s.state); setView(s.view); setLantern(s.lantern); setReveal(s.reveal);
    setJustBuried(null);
    setMessage('Tour finished. Your own data is back.');
  }, []);
  const started = useRef(false);
  useEffect(() => { if (autoTour && !started.current) { started.current = true; startTour(); } }, [autoTour, startTour]);
  const tourApi = {
    view: setView,
    lantern: setLantern,
    reveal: setReveal,
    cancel: (id: string) => {
      const vm = subVMs(demoState()).find((v) => v.sub.id === id);
      if (!vm) return;
      setState((s) => (s.cancelled[id] ? s : { ...s, cancelled: { ...s.cancelled, [id]: { at: TODAY, saved: vm.annual } } }));
      setMessage(announceCancel(vm));
      setJustBuried(id);
    },
  };

  const clearFocus = useCallback(() => setReturnFocusId(null), []);
  const toggleLantern = useCallback(() => setLantern((v) => !v), []);
  const goto = useCallback((d: Domain) => setView(d === 'debt' ? 'fog' : 'graveyard'), []);

  return (
    <div className="app" data-motion={reduced ? 'reduce' : 'full'} data-intro={phase} style={{ '--speed': state.speed } as React.CSSProperties}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="brand">
          <h1>The Debt Reaper</h1>
          <p className="tagline">Every ghost is a real financial fact.</p>
          <p className="subtitle">See what you pay for and owe, as a graveyard.</p>
        </div>
        <div className="header-right">
        <nav aria-label="Views" className="tabs">
          <button type="button" aria-pressed={view === 'graveyard'} onClick={() => setView('graveyard')}>Graveyard</button>
          <button type="button" aria-pressed={view === 'fog'} onClick={() => setView('fog')}>Debt Fog</button>
          <button type="button" className="table-toggle" aria-pressed={view === 'table'} onClick={() => setView('table')}>Table view</button>
        </nav>
        <div className="header-actions">
          <button type="button" className="btn small reveal-btn" aria-pressed={reveal} aria-keyshortcuts="R" onClick={toggleReveal}>Reveal the data <kbd>R</kbd></button>
          <button type="button" className="btn small hero tour-btn" disabled={!!tour} onClick={startTour}>Take the 30-second tour</button>
          <button type="button" className="btn small more-btn" aria-expanded={more} aria-controls="demo-tools" onClick={() => setMore((v) => !v)}>{more ? 'Less' : 'More'}</button>
        </div>
        <section id="demo-tools" className={`toolbar${more ? ' open' : ''}`} aria-label="Demo tools" onClick={(e) => { if ((e.target as HTMLElement).closest('button')) setMore(false); }}>
          <span className="today">{view === 'fog' ? 'Move the demo date below to watch the fog form.' : `Demo date: ${TODAY}`}</span>
          <label className="btn small file">
            Import CSV
            <input ref={fileRef} type="file" accept=".csv,text/csv" onChange={onFile} />
          </label>
          <button type="button" className="btn small" onClick={reset}>Load demo data</button>
          <button type="button" className="btn small" onClick={clearMine}>Clear my data (back to demo)</button>
          <button type="button" className="btn small" onClick={savePng}>Save graveyard as PNG</button>
          {!reduced && <button type="button" className="btn small" onClick={replay}>Replay intro</button>}
          <button type="button" className="btn small" aria-label={`Speed ${state.speed}x. Switch speed`} onClick={() => setState((s) => ({ ...s, speed: s.speed === 2 ? 1 : 2 }))}>
            Speed {state.speed}x
          </button>
        </section>
        </div>
      </header>



      <main id="main" tabIndex={-1}>
        {phase === 'line' ? null : view === 'graveyard' && (
          <GraveyardView key={introRun} reveal={reveal} counting={phase === 'rise'} reduced={reduced} state={state} justBuried={justBuried} returnFocusId={returnFocusId} onCancel={cancel} onKeep={keep} onFocusReturned={clearFocus} lantern={lantern} onLantern={toggleLantern} onGoto={goto} onAddSub={addSub} />
        )}
        {phase !== 'line' && view === 'table' && <TableView state={state} onCancel={cancel} onKeep={keep} />}
        {phase !== 'line' && view === 'fog' && (
          <FogView state={state} lantern={lantern} onLantern={toggleLantern} onGoto={goto} onAddDebt={addDebt} onMessage={setMessage} speed={state.speed} reduced={reduced} reveal={reveal} />
        )}
      </main>

      {tour && <Tour plan={tour} api={tourApi} reduced={reduced} onDone={endTour} />}

      {phase !== 'done' && (
        <div className={`intro${phase === 'rise' ? ' out' : ''}`} data-testid="intro" onClick={() => setPhase('done')}>
          <p className="intro-line">You are being haunted by money you cannot see.</p>
          <p className="intro-hint">Press any key to skip</p>
        </div>
      )}

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true" data-testid="live">{message}</div>
      <p className="visible-msg" aria-hidden="true">{message}</p>

      <footer className="disclaimer">
        <strong>Demo, not legal advice.</strong> Rules are illustrative and some are unverified. Your data stays on this device.
      </footer>
    </div>
  );
}
