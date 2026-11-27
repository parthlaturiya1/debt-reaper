import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { CYCLE_WORD, inscription, lanternPick, placeStones, subVMs, TODAY } from '../app/model';
import type { AppState, SubVM } from '../app/model';
import { formatDay, parseDay } from '../engine/dates';
import { Tombstone } from './Tombstone';

export interface GraveyardProps {
  state: AppState;
  justBuried: string | null;
  returnFocusId: string | null;
  onCancel: (vm: SubVM) => void;
  onKeep: (vm: SubVM) => void;
  onFocusReturned: () => void;
}

const TICKS = [0, 7, 30, 90];
const pct = (x: number) => `${x}%`;

export function GraveyardView({ state, justBuried, returnFocusId, onCancel, onKeep, onFocusReturned }: GraveyardProps) {
  const vms = useMemo(() => subVMs(state), [state]);
  const { placed, maxDays } = useMemo(() => placeStones(vms), [vms]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [lantern, setLantern] = useState(false);
  const refs = useRef(new Map<string, HTMLButtonElement>());
  const panelRef = useRef<HTMLElement>(null);

  const pick = useMemo(() => lanternPick(state), [state]);
  const lit = lantern && pick ? pick : null;
  const lanes = Math.max(1, ...placed.map((p) => p.lane + 1));
  const open = vms.find((v) => v.sub.id === openId) ?? null;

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

  const litPlaced = lit ? placed.find((p) => p.vm.sub.id === lit.id) : undefined;
  const radius = lit ? Math.round(80 + 140 * Math.min(lit.score, 1)) : 80;
  const stageStyle = { '--lanes': lanes } as CSSProperties;

  const tickX = (d: number) => 7 + 86 * Math.sqrt(d / maxDays);

  return (
    <section className="graveyard" aria-labelledby="gy-h">
      <h2 id="gy-h" className="sr-only">Graveyard of subscriptions</h2>
      <div className="gy-layout">
        <div className="stage-wrap">
          <div className={`stage${lit ? ' lantern-on' : ''}`} style={stageStyle}>
            <ul className="stones" aria-label="Subscriptions on a time axis, soonest renewal on the left">
              {placed.map((p, i) => (
                <li key={p.vm.sub.id}>
                  <Tombstone
                    ref={(el) => { if (el) refs.current.set(p.vm.sub.id, el); else refs.current.delete(p.vm.sub.id); }}
                    vm={p.vm} x={p.x} lane={p.lane} index={i}
                    selected={openId === p.vm.sub.id}
                    dimmed={lit !== null && lit.id !== p.vm.sub.id}
                    lit={lit?.id === p.vm.sub.id}
                    lanternRadius={radius}
                    justBuried={justBuried === p.vm.sub.id}
                    onOpen={() => setOpenId(p.vm.sub.id)}
                  />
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
            {lit && litPlaced && (
              <svg className="lantern-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <line x1="94" y1="92" x2={litPlaced.x} y2={100 - ((56 + litPlaced.lane * 44 + 64) / (320 + lanes * 44)) * 100} />
              </svg>
            )}
            <div className="lantern-box">
              {lit && <p className="lantern-reason" role="status">{lit.reason}</p>}
              <button type="button" className="lantern-btn" aria-pressed={lantern} disabled={!pick} onClick={() => setLantern((v) => !v)}>
                <span className="lamp" aria-hidden="true" />
                {lantern && pick ? 'Put the lantern down' : 'What should I deal with first?'}
              </button>
            </div>
          </div>
        </div>

        {open && (
          <aside className="panel" ref={panelRef} tabIndex={-1} aria-label={`Details: ${open.sub.name}`} onKeyDown={(e) => { if (e.key === 'Escape') close(); }}>
            <h3>{open.sub.name}</h3>
            {open.cancelled ? <p className="inscr-big">{inscription(open.cancelled, open.sub.amount.currency)}</p> : null}
            <dl>
              <dt>Cost</dt><dd>{open.amountText} per {CYCLE_WORD[open.sub.cycle]}</dd>
              <dt>Annual cost</dt><dd>{open.annualText}</dd>
              <dt>Next renewal</dt><dd>{open.sub.nextRenewal} ({open.daysUntil < 0 ? 'overdue' : `in ${open.daysUntil} days`})</dd>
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
    </section>
  );
}
