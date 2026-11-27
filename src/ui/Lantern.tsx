import type { RankRow } from '../app/model';

export type Domain = 'subscription' | 'debt';

export interface LanternProps {
  on: boolean;
  onToggle: () => void;
  ranking: RankRow[];
  /** The view this Lantern sits in. If the top pick belongs to the other domain, a jump button shows. */
  scope: Domain;
  onGoto: (domain: Domain) => void;
}

/** Lantern glow radius in px, from priority_score (docs/design-direction.md). */
export const lanternRadius = (score: number): number => Math.round(80 + 140 * Math.min(score, 1));

/** One Lantern for both domains. Used by the Graveyard and by Debt Fog. */
export function Lantern({ on, onToggle, ranking, scope, onGoto }: LanternProps) {
  const top = ranking[0] ?? null;
  const lit = on && top ? top : null;
  const other: Domain = scope === 'subscription' ? 'debt' : 'subscription';
  return (
    <div className="lantern-box" data-lantern>
      {lit && (
        <div className="lantern-card">
          <p className="lantern-reason" role="status">{lit.reason}</p>
          <ol className="lantern-next" aria-label="Priority order, both domains">
            {ranking.slice(0, 3).map((r) => (
              <li key={`${r.kind}-${r.id}`}>
                <span>{r.name}</span> <span className="dim">{r.kind === 'debt' ? 'debt' : 'subscription'}, score {r.score.toFixed(2)}</span>
              </li>
            ))}
          </ol>
          {lit.kind === other && (
            <button type="button" className="btn small" onClick={() => onGoto(other)}>
              {other === 'debt' ? 'Show it in Debt Fog' : 'Show it in the Graveyard'}
            </button>
          )}
        </div>
      )}
      <button type="button" className="lantern-btn" aria-pressed={on} disabled={!top} onClick={onToggle}>
        <span className="lamp" aria-hidden="true" />
        {on && top ? 'Put the lantern down' : 'What should I deal with first?'}
      </button>
    </div>
  );
}
