// Judge tour: the 30-second story as data. Captions use numbers from the engines on the demo data, never typed-in numbers.
import { dayWord, debtVMs, demoState, fullRanking, ghostTotals, moneyText, subVMs, TODAY } from './model';
import type { AppState } from './model';
import { CROSS_PAST_DAYS } from '../ui/fogCurve';

export type TourAction = 'intro' | 'lantern' | 'cancel' | 'reveal' | 'fog' | 'cross' | 'card' | 'end';
export interface TourStep { id: TourAction; caption: string; ms: number }
export interface TourPlan { steps: TourStep[]; netflixId: string | null }

const total = (s: AppState): string => {
  const t = ghostTotals(subVMs(s))[0];
  return t ? moneyText(t.minor, t.currency) : '$0';
};

export const END_LINE = 'Every ghost is a real financial fact.';
export const INTRO_LINE = 'You are being haunted by money you cannot see.';

export function buildTour(demo: AppState = demoState()): TourPlan {
  const top = fullRanking(demo).find((r) => r.kind === 'subscription') ?? null;
  const topVm = subVMs(demo).find((v) => v.sub.id === top?.id) ?? null;
  const cancelled: AppState = top && topVm ? { ...demo, cancelled: { [top.id]: { at: TODAY, saved: topVm.annual } } } : demo;
  const debts = debtVMs(demo);
  const barred = debts.filter((d) => d.result.verdict === 'TIME_BARRED').length;
  const soon = debts
    .filter((d) => d.result.daysRemaining !== null && d.result.daysRemaining >= 0)
    .sort((a, b) => (a.result.daysRemaining as number) - (b.result.daysRemaining as number))[0] ?? null;
  const left = soon?.result.daysRemaining ?? 0;
  const name = topVm?.sub.name ?? 'the top item';
  const steps: TourStep[] = [
    { id: 'intro', ms: 3200, caption: `${INTRO_LINE} Here it is: ${total(demo)} a year in ghosts.` },
    { id: 'lantern', ms: 3200, caption: `The Lantern points at ${name} first. ${top?.reason ?? ''}` },
    { id: 'cancel', ms: 3600, caption: `Cancel ${name}: the headline falls from ${total(demo)} to ${total(cancelled)} a year in ghosts.` },
    { id: 'reveal', ms: 3000, caption: 'Reveal the data: every mark names the number it comes from.' },
    { id: 'fog', ms: 3000, caption: `Debt Fog: ${barred} of ${debts.length} debts are time-barred on ${TODAY}. Time-barred means too old for a court to enforce, likely. That is the fog.` },
    { id: 'cross', ms: 3600, caption: soon ? `Cross the boundary: ${soon.debt.label} goes from ${dayWord(left)} left to ${dayWord(CROSS_PAST_DAYS)} past its limitation date.` : 'Cross the boundary.' },
    { id: 'card', ms: 3800, caption: 'The Reaper stands on the date. Its card shows the rule, the source and a script to send.' },
    { id: 'end', ms: 3500, caption: END_LINE },
  ];
  return { steps, netflixId: top?.id ?? null };
}
