import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { CYCLE_WORD, dayWord, fullRanking, ghostTotals, inscription, lightAt, moneyText, placeStones, subVMs, TODAY } from '../app/model';
import type { AppState, SubVM } from '../app/model';
import { formatDay, parseDay } from '../engine/dates';
import { Tombstone } from './Tombstone';
import { Lantern, lanternRadius } from './Lantern';
import type { Domain } from './Lantern';
import { Scenery } from './Scenery';
import { copyText } from './ResponseCard';
import { headlineNote, RevealNotes, stoneNotes } from './reveal';
import { layoutStage, STONE_W } from './layout';
import { IMPACT_FACT } from '../app/facts';
import { SubQuickAdd } from './QuickAdd';
import type { Subscription } from '../engine/types';

export interface GraveyardProps {
  state: AppState;
  justBuried: string | null;
  returnFocusId: string | null;
  onCancel: (vm: SubVM) => void;
  onKeep: (vm: SubVM) => void;
  onFocusReturned: () => void;
  lantern: boolean;
  onLantern: () => void;
  onGoto: (domain: Domain) => void;
  /** True while the opening plays: the headline counts up from zero. */
  counting?: boolean;
  /** Reduced motion: the headline changes at once instead of counting. */
  reduced?: boolean;
  /** Reveal mode: every effect shows the number it comes from. */
  reveal?: boolean;
  /** Haunt yourself: a new subscription from the quick-add drawer. */
  onAddSub?: (s: Subscription) => void;
}

const TICKS = [0, 7, 30, 90];
const FOOTER_ROOM = 54; // fixed footer (46 px) plus a gap
const pct = (x: number) => `${x}%`;

/** Counts from 0 to target over ms, easing out. Writes the text node directly: no React re-render per frame. */
function useCountTo(target: number, fromZero: boolean, reduced: boolean, format: (n: number) => string, ms = 1500) {
  const ref = useRef<HTMLElement>(null);
  const shown = useRef<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const first = shown.current === null;
    const from = first ? (fromZero ? 0 : target) : (shown.current as number);
    if (reduced || from === target) { shown.current = target; el.textContent = format(target); return; }
    let raf = 0;
    const t0 = performance.now();
    const dur = first ? ms : 800; // the opening counts up; each cancel counts the headline down by that item's yearly cost
    const tick = () => {
      const k = Math.min(1, Math.max(0, (performance.now() - t0) / dur)); // same clock as t0 (the rAF timestamp can differ by a frame)
      shown.current = Math.round(from + (target - from) * (1 - (1 - k) ** 3));
      el.textContent = format(shown.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, fromZero, reduced, ms, format]);
  return ref;
}
export function GraveyardView({ state, justBuried, returnFocusId, onCancel, onKeep, onFocusReturned, lantern, onLantern, onGoto, counting = false, reduced = false, reveal = false, onAddSub }: GraveyardProps) {
  const vms = useMemo(() => subVMs(state), [state]);
  const { placed, maxDays } = useMemo(() => placeStones(vms), [vms]);
  const [openId, setOpenId] = useState<string | null>(null);
  const refs = useRef(new Map<string, HTMLButtonElement>());
  const panelRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageW, setStageW] = useState(1400);
  const [viewH, setViewH] = useState(() => (typeof window === 'undefined' ? 900 : window.innerHeight));
  useEffect(() => { const on = () => setViewH(window.innerHeight); window.addEventListener('resize', on); return () => window.removeEventListener('resize', on); }, []);
  // Page-top of the stage, so the scale-to-fit knows how much room is left above the footer.
  const wrapRef = useRef<HTMLDivElement>(null);
  const [stageTop, setStageTop] = useState(0);
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const read = () => setStageTop(Math.round(el.getBoundingClientRect().top + window.scrollY));
    read();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(read);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);

  const ranking = useMemo(() => fullRanking(state), [state]);
  const pick = ranking[0] ?? null;
  const lit = lantern && pick ? pick : null;
  const open = vms.find((v) => v.sub.id === openId) ?? null;
  const totals = useMemo(() => ghostTotals(vms), [vms]);
  const leadCur = totals[0]?.currency ?? 'USD';
  const fmt = useCallback((n: number) => moneyText(n, leadCur), [leadCur]);
  const leadRef = useCountTo(totals[0]?.minor ?? 0, counting, reduced, fmt);
  const ghostCount = vms.filter((v) => !v.cancelled && v.opacity > 0).length;
  const soon = vms.filter((v) => !v.cancelled && v.daysUntil >= 0 && v.daysUntil <= 30).length;

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStageW(el.clientWidth || 1400);
    read();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Cancel closes the panel and sends focus to the inscribed tombstone.
  useEffect(() => {
    if (!returnFocusId) return;
    refs.current.get(returnFocusId)?.focus();
    onFocusReturned();
  }, [returnFocusId, onFocusReturned]);

  // Opening the panel moves focus into it, so the next Tab reaches Cancel.
  useEffect(() => { if (openId) panelRef.current?.focus(); }, [openId]);

  const close = () => {
    const id = openId;
    setOpenId(null);
    if (id) queueMicrotask(() => refs.current.get(id)?.focus());
  };

  const litPlaced = lit?.kind === 'subscription' ? placed.find((p) => p.vm.sub.id === lit.id) : undefined;
  const radius = lit ? lanternRadius(lit.score) : 80;
  // Lantern light: a stone is as bright as it is close to the lit stone, within the radius set by priority_score.
  const lightOf = (p: { x: number; lane: number }): number | null => {
    if (!lit || !litPlaced) return lit ? 0 : null;
    const dx = ((p.x - litPlaced.x) / 100) * stageW;
    const dy = (p.lane - litPlaced.lane) * lay.step;
    return lightAt(Math.hypot(dx, dy), radius);
  };

  // Rows spread over the full stage height; a ghost steps up only to clear a stone or another ghost (layout only, see layout.ts).
  const phone = stageW < 800;
  const lay = useMemo(() => layoutStage(placed.map((p) => ({ id: p.vm.sub.id, x: p.x, lane: p.lane, height: p.vm.height, ghost: p.vm.opacity > 0 && !p.vm.cancelled })), stageW, viewH - 372, reveal), [placed, stageW, viewH, reveal]);
  // shortcut: on a short laptop screen (768 or less) the whole stage is scaled down to clear the fixed footer, not re-laid out; text shrinks with it (floor 0.7). Upgrade: a row-count aware compact layout.
  const fit = !phone && !reveal && stageTop > 0 ? Math.min(1, Math.max(0.7, (viewH - stageTop - FOOTER_ROOM) / lay.stageH)) : 1;
  const ghostUp = (p: { vm: { sub: { id: string } } }): number => (phone ? 0 : lay.gup[p.vm.sub.id] ?? 0);

  const [copied, setCopied] = useState(false);
  const copyHeadline = async () => {
    const t = totals[0];
    if (!t) return;
    setCopied(await copyText(`${moneyText(t.minor, t.currency)} ${t.currency} a year in ghosts`));
    window.setTimeout(() => setCopied(false), 2000);
  };

  const tickX = (d: number) => 7 + 86 * Math.sqrt(d / maxDays);
  const lanes = Math.max(1, ...placed.map((p) => p.lane + 1));
  const stageStyle = { '--lanes': lanes, '--lane-step': `${lay.step}px`, '--stage-h': `${lay.stageH}px`, '--stone-w': `${STONE_W}px` } as CSSProperties;

  // Pointer camera: writes one CSS variable. Layers and stones shift by depth. No data changes with the pointer.
  const onPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
  };

  return (
    <section className="graveyard" aria-labelledby="gy-h">
      <h2 id="gy-h" className="sr-only">Graveyard of subscriptions. {soon} renew within 30 days. {ghostCount} {ghostCount === 1 ? 'has a ghost' : 'have ghosts'}.</h2>
      <div className="view-head">
        <p className="headline" data-testid="headline">
          {totals.length === 0 ? (
            <span>No ghosts. Every active subscription was used in the last 60 days.</span>
          ) : (
            <>
              <span className="sr-only">{moneyText(totals[0]!.minor, totals[0]!.currency)} a year in ghosts ({totals[0]!.currency}){totals.slice(1).map((t) => `, plus ${moneyText(t.minor, t.currency)} ${t.currency}`).join('')}</span>
              <span aria-hidden="true">
                <strong className="big" ref={leadRef}>{moneyText(totals[0]!.minor, totals[0]!.currency)}</strong>{' '}
                <span className="cur">{totals[0]!.currency}</span> a year in ghosts
                {totals.slice(1).map((t) => <span key={t.currency} className="more"> + {moneyText(t.minor, t.currency)} <span className="cur">{t.currency}</span></span>)}
              </span>
              <button type="button" className="btn small quiet copy-head" onClick={copyHeadline}>{copied ? 'Copied' : 'Copy this line'}</button>
            </>
          )}
        </p>
        {reveal && totals.length > 0 && <RevealNotes notes={[headlineNote(ghostCount)]} className="rv-inline" />}
        <p className="fact" data-testid="impact-fact">{IMPACT_FACT.text} <span className="fact-src">{IMPACT_FACT.source}.</span> <a href={IMPACT_FACT.url} target="_blank" rel="noopener noreferrer">source<span className="sr-only"> (opens the C+R Research page)</span></a></p>
        <Lantern on={lantern} onToggle={onLantern} ranking={ranking} scope="subscription" onGoto={onGoto} />
      </div>
      <div className="gy-layout">
        <div ref={wrapRef} className={`stage-wrap${fit < 1 ? ' fitted' : ''}`} style={fit < 1 ? { height: Math.ceil(lay.stageH * fit) + 2 } : undefined}>
          <div ref={stageRef} className={`stage${lit ? ' lantern-on' : ''}${reveal ? ' reveal' : ''}`} style={fit < 1 ? { ...stageStyle, '--fit': fit } as CSSProperties : stageStyle} onPointerMove={onPointer}>
            <Scenery />
            <ul className="stones" aria-label="Subscriptions on a time axis, soonest renewal on the left">
              {placed.map((p, i) => (
                <li key={p.vm.sub.id}>
                  <Tombstone
                    ref={(el) => { if (el) refs.current.set(p.vm.sub.id, el); else refs.current.delete(p.vm.sub.id); }}
                    vm={p.vm} x={p.x} lane={p.lane} index={i}
                    selected={openId === p.vm.sub.id}
                    light={lightOf(p)}
                    lit={lit?.id === p.vm.sub.id}
                    lanternRadius={radius}
                    ghostUp={ghostUp(p)}
                    justBuried={justBuried === p.vm.sub.id}
                    onOpen={() => setOpenId(p.vm.sub.id)}
                  />
                  {reveal && (
                    <RevealNotes
                      className={`rv-stone${i % 2 ? ' left' : ''}`}
                      style={{ left: `${p.x}%`, bottom: `calc(56px + ${p.lane} * var(--lane-step))`, '--lift': `${(8 + 62 * p.vm.height).toFixed(1)}px`, '--gup': `${ghostUp(p)}px` } as CSSProperties}
                      notes={stoneNotes(p.vm, { light: lightOf(p), lit: lit?.id === p.vm.sub.id, score: pick?.score ?? null, radius })}
                    />
                  )}
                </li>
              ))}
            </ul>
            <div className="ground" aria-hidden="true">
              {TICKS.filter((d) => d <= maxDays).map((d) => (
                <span key={d} className="tick" style={{ left: pct(tickX(d)) }}>
                  <i />{d === 0 ? 'Today' : formatDay(parseDay(TODAY) + d)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {open && (
          <aside className="panel" ref={panelRef} tabIndex={-1} aria-label={`Details: ${open.sub.name}`} onKeyDown={(e) => { if (e.key === 'Escape') close(); }}>
            <h3>{open.sub.name}</h3>
            {open.cancelled ? <p className="inscr-big">{inscription(open.cancelled, open.sub.amount.currency)}</p> : null}
            <dl>
              <dt>Cost</dt><dd>{open.amountText} <span className="cur">{open.sub.amount.currency}</span> per {CYCLE_WORD[open.sub.cycle]}</dd>
              <dt>Annual cost</dt><dd>{open.annualText} <span className="cur">{open.sub.amount.currency}</span></dd>
              <dt>Next renewal</dt><dd>{open.sub.nextRenewal} ({open.daysUntil < 0 ? 'overdue' : `in ${dayWord(open.daysUntil)}`})</dd>
              <dt>Days since last use</dt><dd>{open.daysUnused}{open.sub.lastUsed === null ? ' (never used)' : ''}</dd>
              <dt>Ghost</dt><dd>{open.opacity > 0 ? `visible, ${Math.round(open.opacity * 100)}% strength` : 'none (used in the last 60 days)'}</dd>
            </dl>
            {open.reminder && !open.cancelled && <p className="note">Reminder saved on this device. No message is sent.</p>}
            <div className="actions">
              {!open.cancelled && (
                <>
                  <button type="button" className="btn danger" onClick={() => { setOpenId(null); onCancel(open); }}>Cancel {open.sub.name}</button>
                  <button type="button" className="btn" onClick={() => { onKeep(open); }}>Keep, but remind me</button>
                </>
              )}
              <button type="button" className="btn quiet" onClick={close}>Close</button>
            </div>
          </aside>
        )}
      </div>
      <div className="legend-row">
        <p className="legend">Left to right: soonest renewal first (the gaps grow with the square root of days). A ghost means no use for 60 days or more: fainter is newer, taller is more paid this cycle. Cracks show a close renewal. Moss shows a big yearly cost.</p>
        {onAddSub && <div className="head-tools"><SubQuickAdd taken={state.subs.map((s) => s.id)} onAdd={onAddSub} /></div>}
      </div>
    </section>
  );
}
