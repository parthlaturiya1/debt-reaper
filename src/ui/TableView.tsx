import { useMemo } from 'react';
import { CYCLE_WORD, dayWord, cancelledStatus, debtVMs, fullRanking, remainingText, subVMs } from '../app/model';
import type { AppState, SubVM } from '../app/model';

export interface TableProps {
  state: AppState;
  onCancel: (vm: SubVM) => void;
  onKeep: (vm: SubVM) => void;
}

export function TableView({ state, onCancel, onKeep }: TableProps) {
  const subs = useMemo(() => subVMs(state), [state]);
  const debts = useMemo(() => debtVMs(state), [state]);
  const ranking = useMemo(() => fullRanking(state), [state]);

  return (
    <section className="table-view" aria-labelledby="tv-h">
      <h2 id="tv-h">Table view</h2>
      <p className="lede">Every number the other views draw, as plain text.</p>

      <h3 id="tv-subs">Subscriptions</h3>
      <div className="tbl-scroll">
        <table aria-labelledby="tv-subs">
          <thead>
            <tr>
              <th scope="col">Name</th><th scope="col">Cost</th><th scope="col">Annual cost</th>
              <th scope="col">Next renewal</th><th scope="col">Days since last use</th>
              <th scope="col">Ghost strength</th><th scope="col">Cracks (0 to 5)</th><th scope="col">Status</th><th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subs.map((v) => (
              <tr key={v.sub.id} data-id={v.sub.id}>
                <th scope="row">{v.sub.name}</th>
                <td>{v.amountText} <span className="cur">{v.sub.amount.currency}</span> per {CYCLE_WORD[v.sub.cycle]}</td>
                <td>{v.annualText} <span className="cur">{v.sub.amount.currency}</span></td>
                <td>{v.sub.nextRenewal} ({v.daysUntil < 0 ? 'overdue' : `in ${dayWord(v.daysUntil)}`})</td>
                <td>{v.daysUnused}{v.sub.lastUsed === null ? ' (never)' : ''}</td>
                <td>{v.opacity > 0 ? `${Math.round(v.opacity * 100)}%` : 'none'}</td>
                <td>{v.cracks}</td>
                <td>{v.cancelled ? cancelledStatus(v.cancelled, v.sub.amount.currency) : v.reminder ? 'Active, reminder set' : 'Active'}</td>
                <td>
                  {v.cancelled ? <span className="dim">Done</span> : (
                    <span className="row-actions">
                      <button type="button" className="btn small danger" onClick={() => onCancel(v)}>Cancel {v.sub.name}</button>
                      <button type="button" className="btn small" onClick={() => onKeep(v)}>Keep {v.sub.name}, remind me</button>
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="foot-note">Weekly plans count 52 weeks a year. Ghost strength starts at 60 days unused.</p>

      <h3 id="tv-debts">Debts</h3>
      <div className="tbl-scroll">
        <table aria-labelledby="tv-debts">
          <thead>
            <tr>
              <th scope="col">Debt</th><th scope="col">Amount</th><th scope="col">Verdict</th>
              <th scope="col">Limitation ends</th><th scope="col">Days remaining</th><th scope="col">Rule and source</th>
            </tr>
          </thead>
          <tbody>
            {debts.map((d) => {
              const r = d.result;
              return (
                <tr key={d.debt.id} data-id={d.debt.id}>
                  <th scope="row">{d.debt.label}</th>
                  <td>{d.amountText} <span className="cur">{d.debt.amount.currency}</span></td>
                  <td>
                    <strong className={`verdict v-${r.verdict}`}>{r.verdict === 'TIME_BARRED' ? 'Time-barred' : r.verdict === 'ENFORCEABLE' ? 'Enforceable' : 'Unknown'}</strong>
                    <br />{d.reason}
                    {r.paymentWarning && r.rule && (
                      <span className="warn" role="note">
                        {' '}Do not make a partial payment without reading this first. A payment can restart the limitation clock in some places.
                      </span>
                    )}
                  </td>
                  <td>{r.expiryDate ?? 'n/a'}</td>
                  <td>{remainingText(r.daysRemaining)}</td>
                  <td>
                    {r.rule ? (
                      <>
                        <span className="rule-label">{r.rule.label}</span>
                        <br /><span className="rule-src">{r.rule.sourceNote}</span>
                        {r.rule.illustrative && <><br /><em>Illustrative rule for this demo.</em></>}
                      </>
                    ) : 'No rule loaded for this jurisdiction. This app cannot advise you.'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h3>Priority order (Lantern)</h3>
      <ol className="ranking">
        {ranking.map((r) => (
          <li key={r.id}><strong>{r.name}</strong> <span className="dim">{r.kind === 'subscription' ? 'subscription' : 'debt'}, score {r.score.toFixed(3)}</span><br />{r.reason}</li>
        ))}
      </ol>
    </section>
  );
}
