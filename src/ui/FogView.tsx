import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { dayWord, debtVMs, fullRanking, lightAt, remainingText, TODAY } from '../app/model';
import type { AppState, DebtVM } from '../app/model';
import { addYears, diffDays, formatDay, parseDay } from '../engine/dates';
import { verdictLabel } from '../engine/limitation';
import { LEGAL_HELP_LINE } from '../engine/rules';
import { hedgeVerdict } from './wording';
import { CROSS_PAST_DAYS, fogWall } from './fogCurve';
export { fogWall };
import { Lantern, lanternRadius } from './Lantern';
import type { Domain } from './Lantern';
import { ResponseCard, PAYMENT_WARNING } from './ResponseCard';
import { Scenery } from './Scenery';
import { DebtQuickAdd } from './QuickAdd';
import type { Debt } from '../engine/types';
import { debtNotes, reaperNote, RevealNotes } from './reveal';

// Geometry (px). Time runs downward. Top of a block = clock start, bottom = limitation expiry.
const COL_W_MAX = 176;
const COL_W_MIN = 120; // shortcut: below this the text no longer fits, so more columns scroll inside the stage
const AXIS_W = 64;
const HEADER_H = 156;
const AREA_H = 400;
const MAX_OFFSET = 120; // the demo date control reaches 120 days past DEMO_TODAY
const VIEW_DAYS = 5 * 365; // shortcut: fixed 5-year window; older blocks are clipped and marked, widen when real data needs it
const FOG_RAMP_DAYS = 30; // fog strength grows with days past expiry and is full at this many days
const FOG_FLOOR = 0.5; // a time-barred block is never fainter than this, so the verdict stays readable
const REAPER_W = 132;
const REAPER_H = 160;
const OFF_Y = REAPER_H + 8; // a debt older than the scale: its block is drawn clipped at the top edge, down to the Reaper

/** Fog strength 0..1 from days past the limitation date (0 while the debt is enforceable). */
export const fogStrength = (vm: DebtVM): number => {
  const r = vm.result;
  if (r.verdict !== 'TIME_BARRED' || r.daysRemaining === null) return 0;
  return FOG_FLOOR + (1 - FOG_FLOOR) * Math.min(1, Math.max(0, -r.daysRemaining) / FOG_RAMP_DAYS);
};

/** One-time before/after on the crossing: the day-0 ground state is swept away by the gold date line, revealing the fog. */
function CrossWipe({ top, height }: { top: number; height: number }) {
  return (
    <span className="xwipe" aria-hidden="true" style={{ top, height }}>
      <span className="xwipe-in"><span className="xwipe-ground" /><span className="xwipe-edge" /></span>
    </span>
  );
}

interface Col { vm: DebtVM; i: number; x: number; start: number | null; end: number | null }
const colWidth = (n: number, avail: number): number => Math.max(COL_W_MIN, Math.min(COL_W_MAX, Math.floor((avail - AXIS_W - 16) / Math.max(1, n))));

const statusText = (vm: DebtVM): string => {
  const r = vm.result;
  if (r.verdict === 'TIME_BARRED') return 'Fog';
  if (r.verdict === 'UNKNOWN') return 'No rule loaded';
  const n = r.daysRemaining as number;
  return n === 0 ? 'Solid ground, ends today' : `Solid ground, ${dayWord(n)} left`;
};

const groundText = (vm: DebtVM): string => {
  const d = vm.result.daysRemaining;
  return vm.result.verdict === 'ENFORCEABLE' && d !== null ? (d === 0 ? 'ends today' : `${d} d left`) : '';
};
const ruleText = (vm: DebtVM): string => (vm.result.rule ? vm.result.rule.label : 'This app cannot advise you');

// The name starts with all the visible text, in order (WCAG 2.5.3 label in name), then adds the date.
const colName = (vm: DebtVM, clipped: boolean): string => {
  const r = vm.result;
  const seen = [vm.debt.label, vm.amountText, vm.debt.amount.currency, statusText(vm), ruleText(vm), groundText(vm), r.verdict === 'UNKNOWN' ? '?' : '', clipped ? 'earlier than the scale' : '']
    .filter(Boolean).join(' ');
  return r.expiryDate ? `${seen}. Limitation date ${r.expiryDate}` : seen;
};

export interface FogProps {
  state: AppState;
  lantern: boolean;
  onLantern: () => void;
  onGoto: (domain: Domain) => void;
  onMessage: (m: string) => void;
  speed: number;
  reduced: boolean;
  /** Reveal mode: every effect shows the number it comes from. */
  reveal?: boolean;
  /** Haunt yourself: a new debt from the quick-add drawer. */
  onAddDebt?: (d: Debt) => void;
}

export function FogView({ state, lantern, onLantern, onGoto, onMessage, speed, reduced, reveal = false, onAddDebt }: FogProps) {
  const [offset, setOffset] = useState(0);
  const today = formatDay(parseDay(TODAY) + offset);
  const vms = useMemo(() => debtVMs(state, today), [state, today]);
  const base = useMemo(() => debtVMs(state, TODAY), [state]);
  const ranking = useMemo(() => fullRanking(state, today), [state, today]);

  const [selectedId, setSelectedId] = useState<string | null>(() => {
    const soon = base
      .filter((v) => v.result.daysRemaining !== null && v.result.daysRemaining >= 0)
      .sort((a, b) => (a.result.daysRemaining as number) - (b.result.daysRemaining as number))[0];
    return (soon ?? base[0])?.debt.id ?? null;
  });
  const [availW, setAvailW] = useState(1000);
  const wrapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const read = () => setAvailW(el.clientWidth || 1000);
    read();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [cardOpen, setCardOpen] = useState(false);
  const [crossing, setCrossing] = useState(false);
  const [baseOffset, setBaseOffset] = useState(0); // the offset the crossing started from, for the day-0 side of the before/after
  const reaperRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  // Scale. The window is fixed by the data and the control range, never by the current date, so the fog does not jump.
  const { lo, hi } = useMemo(() => {
    const exp = base.map((v) => (v.result.expiryDate ? parseDay(v.result.expiryDate) : 0));
    const top = Math.max(parseDay(TODAY) + MAX_OFFSET, ...exp) + 60;
    return { lo: top - VIEW_DAYS, hi: top };
  }, [base]);
  const y = (day: number) => Math.min(AREA_H, Math.max(0, ((day - lo) / (hi - lo)) * AREA_H));

  const COL_W = colWidth(vms.length, availW);
  const cols: Col[] = useMemo(() => {
    const order = [...vms].sort((a, b) => {
      const ea = a.result.expiryDate ?? '9999', eb = b.result.expiryDate ?? '9999';
      return ea < eb ? -1 : ea > eb ? 1 : a.debt.id < b.debt.id ? -1 : 1;
    });
    return order.map((vm, i) => {
      const r = vm.result;
      const end = r.expiryDate ? parseDay(r.expiryDate) : null;
      const start = r.expiryDate && r.rule ? parseDay(addYears(r.expiryDate, -r.rule.years)) : null;
      return { vm, i, x: AXIS_W + i * COL_W, start, end };
    });
  }, [vms, COL_W]);

  const sel = cols.find((c) => c.vm.debt.id === selectedId) ?? null;
  const ranked = lantern ? ranking[0] ?? null : null;
  const litDebtId = ranked?.kind === 'debt' ? ranked.id : null;
  const litCol = cols.find((c) => c.vm.debt.id === litDebtId) ?? null;
  const radius = lanternRadius(ranked?.score ?? 0);

  useEffect(() => {
    if (!cardOpen) return;
    cardRef.current?.focus({ preventScroll: true });
    // The card is the best moment: bring it into view (phone: it sits below the fog stage). Instant under reduced motion.
    document.getElementById('response-card')?.scrollIntoView?.({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
  }, [cardOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const closeCard = () => { setCardOpen(false); queueMicrotask(() => reaperRef.current?.focus()); };
  const pickDebt = (id: string) => {
    setSelectedId(id);
    setCardOpen(false);
    setCrossing(false);
  };

  const sv = sel?.vm ?? null;
  const reaperAt = sel && sel.end !== null ? sel : null;
  const offScale = reaperAt && reaperAt.end !== null && reaperAt.end < lo;
  const reaperY = reaperAt && reaperAt.end !== null ? (offScale ? OFF_Y : y(reaperAt.end)) : 0;
  const todayY = y(parseDay(today));

  const years: number[] = [];
  for (let yr = new Date((lo) * 86400000).getUTCFullYear() + 1; Date.UTC(yr, 0, 1) / 86400000 < hi; yr++) years.push(yr);

  const crossTarget = sv?.result.expiryDate && sv.result.verdict === 'ENFORCEABLE'
    ? Math.min(MAX_OFFSET, diffDays(sv.result.expiryDate, TODAY) + CROSS_PAST_DAYS) : null;
  const canCross = crossTarget !== null && sv !== null && sv.result.expiryDate !== null && diffDays(sv.result.expiryDate, TODAY) + 1 <= MAX_OFFSET;

  // The hero moment: move the date over the boundary, let the fog roll in, then open the Response Card.
  const cross = () => {
    if (crossTarget === null) return;
    setBaseOffset(offset);
    setOffset(crossTarget);
    onMessage(`Demo date moved to ${formatDay(parseDay(TODAY) + crossTarget)}.`);
    setCardOpen(false);
    setCrossing(!reduced);
    const wait = reduced ? 0 : 1500 / speed;
    timers.current.push(window.setTimeout(() => setCardOpen(true), wait));
    timers.current.push(window.setTimeout(() => setCrossing(false), reduced ? 0 : 2600 / speed));
  };

  const stageW = AXIS_W + cols.length * COL_W + 16;
  const stageStyle = { minWidth: stageW, height: HEADER_H + AREA_H + 24, '--header': `${HEADER_H}px`, '--area': `${AREA_H}px`, '--colw': `${COL_W}px` } as CSSProperties;
  const barredCount = vms.filter((v) => v.result.verdict === 'TIME_BARRED').length;
  const gloss = sv?.result.verdict === 'TIME_BARRED'
    ? 'In plain words: courts likely will not hear this case.'
    : sv?.result.verdict === 'ENFORCEABLE' ? 'In plain words: a court case to collect this is still possible until the limitation date.' : null;

  return (
    <section className="fog-view" aria-labelledby="fog-h">
      <h2 id="fog-h" className="sr-only">Debt Fog. {barredCount} of {vms.length} debts are in fog on {today}.</h2>

      <div className="view-head fog-head-row">
        <div className="date-ctl" role="group" aria-label="Demo date control">
          <label htmlFor="demo-date" className="dc-label">Demo date</label>
          <input
            id="demo-date" type="range" min={0} max={MAX_OFFSET} step={1} value={offset}
            aria-valuetext={today}
            onChange={(e) => { setOffset(Number(e.target.value)); setCrossing(false); }}
          />
          <output htmlFor="demo-date" className="dc-out">{today}</output>
          <button type="button" className="btn small" disabled={offset <= 0} onClick={() => setOffset((o) => Math.max(0, o - 1))}>Back 1 day</button>
          <button type="button" className="btn small" disabled={offset >= MAX_OFFSET} onClick={() => setOffset((o) => Math.min(MAX_OFFSET, o + 1))}>Forward 1 day</button>
          <button type="button" className="btn small hero" disabled={!canCross} onClick={cross}>
            Cross the boundary
          </button>
          <button type="button" className="btn small quiet" disabled={offset === 0} onClick={() => { setOffset(0); setCrossing(false); }}>Reset date</button>
        </div>
        <Lantern on={lantern} onToggle={onLantern} ranking={ranking} scope="debt" onGoto={onGoto} />
      </div>

      <div className="gy-layout fog-layout">
        <div className="stage-wrap" ref={wrapRef}>
          <div className={`fog-stage${ranked ? ' lantern-on' : ''}${crossing ? ' crossing' : ''}${reveal ? ' reveal' : ''}`} style={stageStyle} data-today={today}>
            <Scenery />
            <div className="fog-axis" aria-hidden="true">
              {years.map((yr) => (
                <span key={yr} className="y-tick" style={{ transform: `translateY(${y(Date.UTC(yr, 0, 1) / 86400000)}px)` }}>{yr}</span>
              ))}
            </div>
            <div className="today-line" aria-hidden="true" style={{ transform: `translateY(${todayY}px)` }}>
              <span>Demo date {today}</span>
            </div>

            <ul className="fog-cols" aria-label="Debts on a timeline. Each block runs from when the clock started to its limitation date">
              {cols.map((c) => {
                const r = c.vm.result;
                const barred = r.verdict === 'TIME_BARRED';
                const unknown = r.verdict === 'UNKNOWN';
                const clipped = c.start !== null && c.start < lo;
                const off = c.end !== null && c.end < lo;
                const top = off ? 0 : c.start !== null ? y(c.start) : y(parseDay(c.vm.debt.accrualDate));
                const bottom = off ? OFF_Y : c.end !== null ? y(c.end) : todayY;
                const h = Math.max(24, bottom - top);
                const selected = selectedId === c.vm.debt.id;
                const lit = litDebtId === c.vm.debt.id;
                const light = ranked === null ? null : litCol ? lightAt(Math.abs(c.x - litCol.x), radius) : 0;
                const fog = fogStrength(c.vm);
                const cls = ['fog-col', selected && 'selected', lit && 'lit', light !== null && 'lanterned', barred && 'is-barred', unknown && 'is-unknown']
                  .filter(Boolean).join(' ');
                return (
                  <li key={c.vm.debt.id}>
                    <button
                      type="button" className={cls} aria-pressed={selected} aria-label={colName(c.vm, clipped || off)}
                      data-id={c.vm.debt.id} data-verdict={r.verdict} data-fog={fog.toFixed(3)}
                      style={{ left: c.x, width: COL_W, '--i': c.i, '--fog': fog.toFixed(3), '--wall': fogWall(fog).toFixed(3), '--light': (light ?? 1).toFixed(3), '--glow-r': `${radius}px` } as CSSProperties}
                      onClick={() => pickDebt(c.vm.debt.id)}
                    >
                      {lit && <span className="lamp-glow" aria-hidden="true" />}
                      <span className="fog-head" aria-hidden="true">
                        <span className="t-name">{c.vm.debt.label}</span>{' '}
                        <span className="t-meta">{c.vm.amountText} <span className="cur">{c.vm.debt.amount.currency}</span></span>{' '}
                        <span className={`fog-status s-${r.verdict}`}>{statusText(c.vm)}</span>{' '}
                        <span className="fog-rule">{ruleText(c.vm)}</span>{' '}
                      </span>
                      <span className="fog-time" aria-hidden="true">
                        <span className="fog-spine" />
                        {crossing && selected && r.expiryDate && <CrossWipe top={top} height={h} />}
                        <span
                          className={`block${clipped || off ? ' clipped' : ''}`}
                          style={{ top, height: h } as CSSProperties}
                        >
                          <span className="ground-layer">
                            <span className="ground-label">{groundText(c.vm)}</span>{' '}
                          </span>
                          <span className="fog-layer">
                            <i className="f1" /><i className="f2" /><i className="f3" />
                          </span>
                          {unknown && <span className="unk-mark">?</span>}{' '}
                          {(clipped || off) && <span className="clip-mark">earlier than the scale</span>}
                        </span>
                      </span>
                    </button>
                    {reveal && (
                      <RevealNotes
                        className="rv-fogcol"
                        style={{ left: c.x + 28, top: HEADER_H + top + 8 + (clipped || off ? 52 : 0) } as CSSProperties}
                        notes={debtNotes(c.vm, { fog, lit, score: ranked?.score ?? null, radius })}
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            {crossing && sv && sv.result.expiryDate && (
              <div className="xbanner" aria-hidden="true" data-testid="cross-banner">
                <span className="xb-before"><b>Before</b> {dayWord(Math.max(0, diffDays(sv.result.expiryDate, formatDay(parseDay(TODAY) + baseOffset))))} left</span>
                <span className="xb-arrow">to</span>
                <span className="xb-after"><b>After</b> {dayWord(diffDays(today, sv.result.expiryDate))} past</span>
              </div>
            )}
            {crossing && sv && <div className="fog-sweep" aria-hidden="true" style={{ '--fog': fogStrength(sv).toFixed(3) } as CSSProperties} />}

            {reveal && reaperAt && reaperAt.end !== null && reaperNote(reaperAt.vm) && (
              <RevealNotes
                className="rv-reaper"
                style={{ left: reaperAt.x + COL_W / 2 + REAPER_W / 2 - 8, top: HEADER_H + (offScale ? reaperY : reaperY) - REAPER_H + 18 } as CSSProperties}
                notes={[reaperNote(reaperAt.vm)!]}
              />
            )}

            {reaperAt && reaperAt.end !== null && (
              <button
                ref={reaperRef} type="button" className="reaper-btn"
                aria-expanded={cardOpen} aria-controls="response-card"
                aria-label={`Reaper at the limitation boundary for ${reaperAt.vm.debt.label}, ${reaperAt.vm.result.expiryDate}. ${cardOpen ? 'Close' : 'Open'} the Response Card`}
                style={{ width: REAPER_W, height: REAPER_H, transform: `translate(${reaperAt.x + COL_W / 2 - REAPER_W / 2}px, ${HEADER_H + (offScale ? reaperY : reaperY) - REAPER_H}px)` }}
                onClick={() => (cardOpen ? closeCard() : setCardOpen(true))}
              >
                <span className="reaper-fig" key={reaperAt.vm.debt.id} aria-hidden="true">
                  <svg viewBox="0 0 72 88" width={REAPER_W} height={REAPER_H}>
                    <path className="scythe" d="M58 6 V84" />
                    <path className="blade" d="M58 8 Q36 0 22 18 Q38 10 58 16 Z" />
                    <path className="cloak" d="M20 84 L24 40 Q24 22 36 22 Q48 22 50 40 L54 84 L46 78 L40 84 L34 78 L28 84 Z" />
                    <path className="hood" d="M26 40 Q24 18 38 18 Q50 20 48 40 Q38 34 26 40 Z" />
                    <ellipse className="face-void" cx="38" cy="32" rx="6" ry="7" />
                    <circle className="eye" cx="35.5" cy="31" r="1.3" />
                    <circle className="eye" cx="40.5" cy="31" r="1.3" />
                  </svg>
                </span>
                <span className="reaper-line" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {sv && (
          <aside className={`panel fog-panel${cardOpen ? ' card-mode' : ''}`} aria-label={`Details: ${sv.debt.label}`}>
            <h3>{sv.debt.label} <span className="amt">{sv.amountText} <span className="cur">{sv.debt.amount.currency}</span></span></h3>
            <p className={`verdict v-${sv.result.verdict}`}>{hedgeVerdict(verdictLabel(sv.result))}</p>
            {sv.result.verdict === 'TIME_BARRED' && <p className="gloss help-line" data-testid="legal-help">{LEGAL_HELP_LINE}</p>}
            {gloss && <p className="gloss">{gloss}</p>}
            {!cardOpen && (
              <>
                {sv.result.paymentWarning && <p className="warn" role="note">{PAYMENT_WARNING}</p>}
                {reaperAt && <p className="note">Press the Reaper on the boundary to open the Response Card.</p>}
              </>
            )}
            {cardOpen && (
              <div id="response-card">
                <ResponseCard ref={cardRef} vm={sv} onClose={closeCard} onMessage={onMessage} />
              </div>
            )}
            {sv.result.rule ? (
              <details className="rule-details" open={cardOpen ? undefined : true}>
                <summary>Rule and source</summary>
                <section id="rule-entry" tabIndex={-1} aria-label="Rule entry" className="rule-entry">
                  <dl>
                    <dt>Rule</dt><dd>{sv.result.rule.label}</dd>
                    <dt>Source</dt><dd className="rule-src">{sourceLead(sv.result.rule.sourceNote)} <span className="src-unv" aria-hidden="true" />
                      <details className="src-more"><summary>Read the source</summary><p>{sv.result.rule.sourceNote}{sv.result.rule.illustrative ? ' Illustrative demo rule.' : ''}</p></details></dd>
                    <dt>Limitation date</dt><dd>{sv.result.expiryDate}</dd>
                    <dt>Days remaining</dt><dd>{remainingText(sv.result.daysRemaining)}</dd>
                  </dl>
                </section>
              </details>
            ) : (
              !cardOpen && <p className="note">No Reaper stands here, because there is no limitation date to mark.</p>
            )}

          </aside>
        )}
      </div>
      <div className="legend-row">
        <p className="legend">Each block runs from when the clock started (top) to the limitation date (bottom). Gold line: the demo date. Solid ground: a court case is still possible. Fog: likely barred, and thicker the more days have passed since the date.</p>
        {onAddDebt && <div className="head-tools"><DebtQuickAdd taken={state.debts.map((d) => d.id)} onAdd={onAddDebt} /></div>}
      </div>
    </section>
  );
}

/** Short lead of a source note for the folded line: the text up to the first "(" after the first colon (else the first 110 characters). The full text stays one click away. */
const sourceLead = (note: string): string => {
  const c = note.indexOf(':');
  const p = c >= 0 ? note.indexOf(' (', c) : -1;
  if (p > 0) return note.slice(0, p);
  return note.length <= 110 ? note : note.slice(0, 110).replace(/\s+\S*$/, '');
};