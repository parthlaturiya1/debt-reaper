import { useId, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { checkDebt, checkSub, CYCLES, JURISDICTION_CHOICES, NOT_LOADED } from '../app/haunt';
import type { DebtForm, Errors, SubForm } from '../app/haunt';
import type { Debt, Subscription } from '../engine/types';
import { TODAY } from '../app/model';

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className="qa-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="qa-err" id={`${id}-err`}>{error}</p>}
    </div>
  );
}

const err = (id: string, e: Errors, k: string) => ({ id, 'aria-invalid': e[k] ? true : undefined, 'aria-describedby': e[k] ? `${id}-err` : undefined });

/** A small drawer inside a view (not a view). Closed by default; opening moves focus to the first field. */
function Drawer({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  const bodyId = useId();
  return (
    <div className="quick-add">
      <button type="button" className="btn small quiet" aria-expanded={open} aria-controls={bodyId} onClick={onToggle}>{title}</button>
      <div id={bodyId} hidden={!open} className="qa-body">{open ? children : null}</div>
    </div>
  );
}

const SUB_EMPTY: SubForm = { name: '', amount: '', currency: 'USD', cycle: 'monthly', nextRenewal: '', lastUsed: '', never: false };
const DEBT_EMPTY: DebtForm = { label: '', amount: '', currency: 'USD', lastActivity: '', jurisdiction: NOT_LOADED };

export function SubQuickAdd({ taken, onAdd }: { taken: string[]; onAdd: (s: Subscription) => void }) {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<SubForm>(SUB_EMPTY);
  const [e, setE] = useState<Errors>({});
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const set = (k: keyof SubForm, v: string | boolean) => setF((p) => ({ ...p, [k]: v }));
  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const r = checkSub(f, taken);
    if (!r.ok) {
      setE(r.errors);
      queueMicrotask(() => (formRef.current?.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus());
      return;
    }
    setE({}); setF(SUB_EMPTY); setOpen(false);
    onAdd(r.value);
  };
  return (
    <Drawer title="Haunt yourself: add a subscription" open={open} onToggle={() => setOpen((v) => !v)}>
      <form ref={formRef} className="qa-form" onSubmit={submit} noValidate aria-label="Add a subscription">
        <Field {...{ id: `${uid}n`, label: 'Name', error: e.name }}><input {...err(`${uid}n`, e, 'name')} autoFocus value={f.name} maxLength={80} onChange={(x) => set('name', x.target.value)} /></Field>
        <Field {...{ id: `${uid}a`, label: 'Amount', error: e.amount }}><input {...err(`${uid}a`, e, 'amount')} inputMode="decimal" placeholder="9.99" value={f.amount} onChange={(x) => set('amount', x.target.value)} /></Field>
        <Field {...{ id: `${uid}c`, label: 'Currency', error: e.currency }}><input {...err(`${uid}c`, e, 'currency')} maxLength={3} value={f.currency} onChange={(x) => set('currency', x.target.value)} /></Field>
        <Field {...{ id: `${uid}y`, label: 'Cycle', error: e.cycle }}>
          <select {...err(`${uid}y`, e, 'cycle')} value={f.cycle} onChange={(x) => set('cycle', x.target.value)}>{CYCLES.map((c) => <option key={c} value={c}>{c}</option>)}</select>
        </Field>
        <Field {...{ id: `${uid}r`, label: 'Next renewal', error: e.nextRenewal }}><input {...err(`${uid}r`, e, 'nextRenewal')} type="date" min={TODAY} value={f.nextRenewal} onChange={(x) => set('nextRenewal', x.target.value)} /></Field>
        <Field {...{ id: `${uid}u`, label: 'Last used', error: e.lastUsed }}>
          <input {...err(`${uid}u`, e, 'lastUsed')} type="date" max={TODAY} disabled={f.never} value={f.never ? '' : f.lastUsed} onChange={(x) => set('lastUsed', x.target.value)} />
        </Field>
        <label className="qa-check"><input type="checkbox" checked={f.never} onChange={(x) => set('never', x.target.checked)} /> Never used</label>
        <div className="qa-actions">
          <button type="submit" className="btn small hero">Add to the graveyard</button>
          <span className="qa-hint">Saved on this device only.</span>
        </div>
      </form>
    </Drawer>
  );
}

export function DebtQuickAdd({ taken, onAdd }: { taken: string[]; onAdd: (d: Debt) => void }) {
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<DebtForm>(DEBT_EMPTY);
  const [e, setE] = useState<Errors>({});
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const set = (k: keyof DebtForm, v: string) => setF((p) => ({ ...p, [k]: v }));
  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const r = checkDebt(f, taken);
    if (!r.ok) {
      setE(r.errors);
      queueMicrotask(() => (formRef.current?.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus());
      return;
    }
    setE({}); setF(DEBT_EMPTY); setOpen(false);
    onAdd(r.value);
  };
  return (
    <Drawer title="Haunt yourself: add a debt" open={open} onToggle={() => setOpen((v) => !v)}>
      <form ref={formRef} className="qa-form" onSubmit={submit} noValidate aria-label="Add a debt">
        <Field {...{ id: `${uid}l`, label: 'Label', error: e.label }}><input {...err(`${uid}l`, e, 'label')} autoFocus value={f.label} maxLength={80} onChange={(x) => set('label', x.target.value)} /></Field>
        <Field {...{ id: `${uid}a`, label: 'Amount', error: e.amount }}><input {...err(`${uid}a`, e, 'amount')} inputMode="decimal" placeholder="1200.00" value={f.amount} onChange={(x) => set('amount', x.target.value)} /></Field>
        <Field {...{ id: `${uid}c`, label: 'Currency', error: e.currency }}><input {...err(`${uid}c`, e, 'currency')} maxLength={3} value={f.currency} onChange={(x) => set('currency', x.target.value)} /></Field>
        <Field {...{ id: `${uid}d`, label: 'Last activity (last payment, or the day it started)', error: e.lastActivity }}>
          <input {...err(`${uid}d`, e, 'lastActivity')} type="date" max={TODAY} value={f.lastActivity} onChange={(x) => set('lastActivity', x.target.value)} />
        </Field>
        <Field {...{ id: `${uid}j`, label: 'Place (rule)', error: e.jurisdiction }}>
          <select {...err(`${uid}j`, e, 'jurisdiction')} value={f.jurisdiction} onChange={(x) => set('jurisdiction', x.target.value)}>
            {JURISDICTION_CHOICES.map((j) => <option key={j.id} value={j.id}>{j.label}</option>)}
          </select>
        </Field>
        <div className="qa-actions">
          <button type="submit" className="btn small hero">Add to Debt Fog</button>
          <span className="qa-hint">Saved on this device only. The rule decides the verdict.</span>
        </div>
      </form>
    </Drawer>
  );
}
