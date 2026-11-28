// Reveal mode: every visual effect gets a small text note that names its source value and number.
// Each note carries the name of its row in the mapping table (.kiro/steering/product.md). A unit test checks both ways.
import type { CSSProperties } from 'react';
import type { DebtVM, SubVM } from '../app/model';
import { fogWall } from './fogCurve';

/** The row that covers the notes themselves. */
export const REVEAL_ROW = 'Reveal annotation (overlay)';

export interface Note {
  /** Unique within a view, e.g. "sub-netflix:cracks". */
  key: string;
  /** Visual column of the mapping table row this note explains. */
  row: string;
  text: string;
  /** Where the note sits on its stone, column or block. */
  slot: 'top' | 'mid' | 'low' | 'ghost' | 'ghost2' | 'fog' | 'fog2';
}

const d = (n: number): string => `${n} d`;

export function stoneNotes(vm: SubVM, o: { light: number | null; lit: boolean; score: number | null; radius: number }): Note[] {
  const id = vm.sub.id;
  const out: Note[] = [];
  if (vm.cracks > 0) out.push({ key: `${id}:cracks`, row: 'Tombstone cracks', slot: 'top', text: `cracks = renews in ${vm.daysUntil < 0 ? 'overdue' : d(vm.daysUntil)}` });
  if (o.lit && o.score !== null) out.push({ key: `${id}:lantern`, row: 'Lantern glow radius', slot: 'mid', text: `glow radius ${o.radius}px = priority ${o.score.toFixed(2)}` });
  else if (o.light !== null) out.push({ key: `${id}:light`, row: 'Lantern light on nearby stones', slot: 'mid', text: `light ${o.light.toFixed(2)} = near the lantern` });
  if (vm.cancelled) out.push({ key: `${id}:inscription`, row: 'Inscription text', slot: 'mid', text: `inscription = ${vm.annualText}/yr saved` });
  out.push({ key: `${id}:moss`, row: 'Tombstone moss', slot: 'low', text: `moss = ${vm.annualText}/yr ${vm.sub.amount.currency}` });
  if (vm.opacity > 0 && !vm.cancelled) {
    out.push({ key: `${id}:ghost-opacity`, row: 'Ghost opacity', slot: 'ghost', text: `opacity ${vm.opacity.toFixed(2)} = unused ${d(vm.daysUnused)}` });
    out.push({ key: `${id}:ghost-height`, row: 'Ghost height above ground', slot: 'ghost2', text: `height ${vm.height.toFixed(2)} = paid this cycle` });
  }
  return out;
}

export function headlineNote(ghosts: number): Note {
  return { key: 'headline', row: 'Headline "$X a year in ghosts"', slot: 'top', text: `headline = yearly cost of ${ghosts} ghost${ghosts === 1 ? '' : 's'}, added up` };
}

export function debtNotes(vm: DebtVM, o: { fog: number; lit: boolean; score: number | null; radius: number }): Note[] {
  const id = vm.debt.id;
  const r = vm.result;
  const out: Note[] = [];
  if (r.verdict === 'TIME_BARRED' && r.daysRemaining !== null) {
    out.push({ key: `${id}:fog`, row: 'Fog on a debt', slot: 'fog', text: 'fog = time-barred' });
    out.push({ key: `${id}:fog-strength`, row: 'Fog strength on a debt (opacity and roll-in)', slot: 'fog2', text: `strength ${o.fog.toFixed(2)} = ${d(-r.daysRemaining)} past limit, fog opacity ${fogWall(o.fog).toFixed(2)}` });
  } else if (r.verdict === 'ENFORCEABLE' && r.daysRemaining !== null) {
    out.push({ key: `${id}:ground`, row: 'Solid ground', slot: 'fog', text: `solid ground = ${d(r.daysRemaining)} before limit` });
  }
  if (o.lit && o.score !== null) out.push({ key: `${id}:lantern`, row: 'Lantern glow radius', slot: 'top', text: `glow radius ${o.radius}px = priority ${o.score.toFixed(2)}` });
  return out;
}

export function reaperNote(vm: DebtVM): Note | null {
  const e = vm.result.expiryDate;
  return e ? { key: `${vm.debt.id}:reaper`, row: 'Reaper position', slot: 'top', text: `Reaper stands on ${e} = limit date` } : null;
}

/** A column of notes. They draw in one after another (--n), each with a thin gold leader line. */
export function RevealNotes({ notes, className = '', style }: { notes: Note[]; className?: string; style?: CSSProperties }) {
  if (notes.length === 0) return null;
  return (
    <div className={`rv ${className}`} style={style} data-reveal>
      {notes.map((n, i) => (
        <p key={n.key} className={`rv-tag rv-${n.slot}`} data-row={n.row} data-note={n.key} style={{ '--n': i } as CSSProperties}>{n.text}</p>
      ))}
    </div>
  );
}
