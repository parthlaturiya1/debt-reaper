import { useCallback, useEffect, useRef, useState } from 'react';
import { importCsv } from '../data/csv';
import { GraveyardView } from '../ui/GraveyardView';
import { TableView } from '../ui/TableView';
import { FogView } from '../ui/FogView';
import type { Domain } from '../ui/Lantern';
import { announceCancel, demoState, loadState, saveState, TODAY } from './model';
import type { AppState, SubVM } from './model';

type View = 'graveyard' | 'fog' | 'table';

function prefersReduced(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [view, setView] = useState<View>('graveyard');
  const [message, setMessage] = useState('');
  const [lantern, setLantern] = useState(false);
  const [justBuried, setJustBuried] = useState<string | null>(null);
  const [returnFocusId, setReturnFocusId] = useState<string | null>(null);
  const [reduced, setReduced] = useState(prefersReduced);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => saveState(state), [state]);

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

  const clearFocus = useCallback(() => setReturnFocusId(null), []);
  const toggleLantern = useCallback(() => setLantern((v) => !v), []);
  const goto = useCallback((d: Domain) => setView(d === 'debt' ? 'fog' : 'graveyard'), []);

  return (
    <div className="app" data-motion={reduced ? 'reduce' : 'full'} style={{ '--speed': state.speed } as React.CSSProperties}>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="brand">
          <h1>The Debt Reaper</h1>
          <p className="tagline">Every ghost is a real financial fact.</p>
        </div>
        <nav aria-label="Views" className="tabs">
          <button type="button" aria-pressed={view === 'graveyard'} onClick={() => setView('graveyard')}>Graveyard</button>
          <button type="button" aria-pressed={view === 'fog'} onClick={() => setView('fog')}>Debt Fog</button>
          <button type="button" className="table-toggle" aria-pressed={view === 'table'} onClick={() => setView('table')}>Table view</button>
        </nav>
      </header>

      <section className="toolbar" aria-label="Demo tools">
        <span className="today">{view === 'fog' ? 'Move the demo date below to watch the fog form.' : `Demo date: ${TODAY}`}</span>
        <label className="btn small file">
          Import CSV
          <input ref={fileRef} type="file" accept=".csv,text/csv" onChange={onFile} />
        </label>
        <button type="button" className="btn small" onClick={reset}>Load demo data</button>
        <button type="button" className="btn small" aria-label={`Speed ${state.speed}x. Switch speed`} onClick={() => setState((s) => ({ ...s, speed: s.speed === 2 ? 1 : 2 }))}>
          Speed {state.speed}x
        </button>
      </section>

      <main id="main" tabIndex={-1}>
        {view === 'graveyard' && (
          <GraveyardView state={state} justBuried={justBuried} returnFocusId={returnFocusId} onCancel={cancel} onKeep={keep} onFocusReturned={clearFocus} lantern={lantern} onLantern={toggleLantern} onGoto={goto} />
        )}
        {view === 'table' && <TableView state={state} onCancel={cancel} onKeep={keep} />}
        {view === 'fog' && (
          <FogView state={state} lantern={lantern} onLantern={toggleLantern} onGoto={goto} onMessage={setMessage} />
        )}
      </main>

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true" data-testid="live">{message}</div>
      <p className="visible-msg" aria-hidden="true">{message}</p>

      <footer className="disclaimer">
        <strong>Demo, not legal advice.</strong> Rules are illustrative and some are unverified. Your data stays on this device.
      </footer>
    </div>
  );
}
