import { forwardRef } from 'react';
import type { CSSProperties } from 'react';
import { CYCLE_WORD, inscription, inscriptionShort } from '../app/model';
import type { SubVM } from '../app/model';

// Five crack paths, drawn in order. The engine's crackCount says how many show.
// They hug the stone's edges (x <= 11 or x >= 93, or y <= 29 or y >= 108) so they never cross the text (see Tombstone.test.tsx).
export const CRACKS = [
  'M52 4 L47 13 L55 21 L50 29',
  'M5 54 L10 66 L5 80 L10 96',
  'M99 50 L94 64 L99 78 L94 94',
  'M5 104 L11 112 L6 120 L10 126',
  'M99 108 L93 114 L98 121 L92 127',
];
const TUFTS = [
  'M6 124 Q10 106 16 122 Q20 108 26 124 Z',
  'M78 124 Q84 104 90 122 Q94 110 98 124 Z',
  'M8 52 Q14 40 20 52 Q16 58 8 52 Z',
];

export interface TombstoneProps {
  vm: SubVM;
  x: number;
  lane: number;
  index: number;
  selected: boolean;
  /** Lantern light on this stone, 0..1. null = lantern off. */
  light: number | null;
  lit: boolean;
  lanternRadius: number;
  /** Extra rise in px so the ghost clears a stone in a row above instead of covering its name. */
  ghostUp?: number;
  justBuried: boolean;
  onOpen: () => void;
}

export function accessibleName(vm: SubVM): string {
  const s = vm.sub;
  if (vm.cancelled) return `${s.name}, ${inscription(vm.cancelled, s.amount.currency)}`;
  const renew = vm.daysUntil < 0 ? 'renewal overdue' : vm.daysUntil === 0 ? 'renews today' : `renews in ${vm.daysUntil} ${vm.daysUntil === 1 ? 'day' : 'days'}`;
  const ghost = vm.opacity > 0 ? `, ghost: unused ${vm.daysUnused} days` : '';
  // Starts with the visible text (name, annual cost, days) so the name contains the label (WCAG 2.5.3).
  const short = vm.daysUntil < 0 ? 'overdue' : vm.daysUntil === 0 ? 'today' : `in ${vm.daysUntil}d`;
  const seen = `${s.name}, ${vm.annualText}/yr ${s.amount.currency} ${short}${vm.reminder ? ' Reminder' : ''}${vm.opacity > 0 ? ` unused ${vm.daysUnused}d` : ''}`;
  return `${seen}. ${vm.amountText} per ${CYCLE_WORD[s.cycle]}, ${renew}, ${vm.annualText} per year${ghost}${vm.reminder ? ', reminder set' : ''}`;
}

export const Tombstone = forwardRef<HTMLButtonElement, TombstoneProps>(function Tombstone(
  { vm, x, lane, index, selected, light, lit, lanternRadius, ghostUp = 0, justBuried, onOpen }, ref,
) {
  const dead = vm.cancelled !== null;
  const mossW = 18 + 70 * vm.moss; // px of skirt width, from mossLevel
  const tufts = vm.moss < 0.1 ? 0 : vm.moss < 0.4 ? 1 : vm.moss < 0.75 ? 2 : 3;
  const style = {
    left: `${x}%`,
    bottom: `calc(56px + ${lane} * var(--lane-step))`,
    '--depth': lane === 0 ? 1 : 0.6,
    zIndex: 10 - lane,
    '--i': index,
    '--op': vm.opacity.toFixed(3),
    '--lift': `${(8 + 62 * vm.height).toFixed(1)}px`,
    '--amp': `${(2 + 6 * vm.opacity).toFixed(2)}px`,
    '--light': (light ?? 1).toFixed(3),
    '--glow-r': `${lanternRadius}px`,
    '--gup': `${ghostUp}px`,
  } as CSSProperties;
  const cls = ['tomb', light !== null && 'lanterned', light !== null && !lit && 'dimmed', lit && 'lit', selected && 'selected', dead && 'dead', justBuried && 'just-buried']
    .filter(Boolean).join(' ');

  return (
    <button
      ref={ref}
      type="button"
      className={cls}
      style={style}
      aria-label={accessibleName(vm)}
      aria-pressed={selected}
      data-id={vm.sub.id}
      data-cracks={vm.cracks}
      data-ghost-opacity={vm.opacity.toFixed(3)}
      onClick={onOpen}
    >
      {lit && <span className="lamp-glow" aria-hidden="true" />}
      <svg className="stone" viewBox="0 0 104 128" aria-hidden="true">
        <defs>
          <linearGradient id={`g-${index}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--stone-hi)" />
            <stop offset="1" stopColor="var(--stone-lo)" />
          </linearGradient>
        </defs>
        <path d="M3 128 V50 Q3 4 52 4 Q101 4 101 50 V128 Z" fill={`url(#g-${index})`} stroke="var(--line)" strokeWidth="1.5" />
        <path d="M9 50 Q9 10 52 10" fill="none" stroke="rgba(232,230,225,.12)" strokeWidth="1.5" />
        <g className="cracks" fill="none" stroke="var(--blood)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {CRACKS.slice(0, vm.cracks).map((d, i) => (
            <path key={i} d={d} pathLength={1} style={{ '--c': i } as CSSProperties} />
          ))}
        </g>
        <g className="moss">
          <rect x="3" y="122" width={Math.min(98, mossW)} height="5" fill="var(--moss)" opacity="0.9" />
          {TUFTS.slice(0, tufts).map((d, i) => <path key={i} d={d} fill="var(--moss)" />)}
          <rect x="3" y="126" width={Math.min(98, mossW)} height="2" fill="var(--moss-dim)" />
        </g>
      </svg>
      <span className="face" aria-hidden="true">
        {dead ? (
          <span className="inscr">
            <span className="inscr-long">{inscription(vm.cancelled!, vm.sub.amount.currency)}</span>
            <span className="inscr-short">{inscriptionShort(vm.cancelled!, vm.sub.amount.currency)}</span>
          </span>
        ) : (
          <>
            <span className="t-name">{vm.sub.name}</span>{' '}
            <span className="t-meta">{vm.annualText}/yr <span className="cur">{vm.sub.amount.currency}</span></span>{' '}
            <span className="t-meta">{vm.daysUntil < 0 ? 'overdue' : vm.daysUntil === 0 ? 'today' : `in ${vm.daysUntil}d`}</span>
          </>
        )}
        {vm.reminder && !dead && <span className="t-flag">Reminder</span>}
      </span>
      {' '}
      {vm.opacity > 0 && (!dead || justBuried) && (
        <span className="ghost" aria-hidden="true" data-ghost>
          <svg className="ghost-body" viewBox="0 0 56 64" width="56" height="64">
            <path d="M6 62 V26 Q6 4 28 4 Q50 4 50 26 V62 L42 54 L35 62 L28 54 L21 62 L14 54 Z" />
            <ellipse cx="20" cy="26" rx="3.4" ry="4.6" className="eye" />
            <ellipse cx="36" cy="26" rx="3.4" ry="4.6" className="eye" />
          </svg>
          <i className="mote m1" /><i className="mote m2" /><i className="mote m3" />
          {ghostUp > 0 && <span className="ghost-link" data-testid="ghost-link" />}<span className={`ghost-tag${ghostUp > 0 ? ' named' : ''}`}>{ghostUp > 0 && <span className="gname" data-n={vm.sub.name} />}unused {vm.daysUnused}d</span>
        </span>
      )}
    </button>
  );
});
