// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../app/App';
import { demoState, debtVMs, placeStones, subVMs } from '../app/model';
import { IMPACT_FACT } from '../app/facts';
import { LEGAL_HELP_LINE } from '../engine/rules';
import { fogStrength, fogWall } from './FogView';
import { layoutStage, GHOST_H, GHOST_W, GROUND, STONE_H, STONE_W, TAG_H } from './layout';
import { hedgeVerdict } from './wording';
import { setReducedMotion } from './testUtils';

beforeEach(() => { setReducedMotion(false); localStorage.clear(); });
afterEach(() => cleanup());

describe('F2 #2 fog wall curve (same strength value, stronger picture)', () => {
  it('is 0 on solid ground, rises fast, and is solid at full strength', () => {
    expect(fogWall(0)).toBe(0);
    const at10 = 0.5 + 0.5 * (10 / 30); // strength 10 days past the limit
    expect(fogWall(at10)).toBeGreaterThanOrEqual(0.85); // reads as a wall
    expect(fogWall(at10)).toBeGreaterThan(at10);
    expect(fogWall(1)).toBe(1);
    expect(fogWall(0.5)).toBeLessThan(fogWall(0.7));
  });
  it('the strength formula itself is unchanged', () => {
    const vm = debtVMs(demoState(), '2026-12-25').find((v) => v.debt.label.startsWith('Friend loan'))!;
    expect(fogStrength(vm)).toBeCloseTo(0.5 + 0.5 * (10 / 30), 3);
  });
});

describe('F2 #1 graveyard layout', () => {
  const vms = subVMs(demoState());
  const { placed } = placeStones(vms);
  for (const [w, h] of [[1440, 582], [1280, 480], [1920, 760]] as const) {
    it(`no ghost touches a stone or another ghost at stage width ${w}`, () => {
      const items = placed.map((p) => ({ id: p.vm.sub.id, x: p.x, lane: p.lane, height: p.vm.height, ghost: p.vm.opacity > 0 }));
      const lay = layoutStage(items, w, h, false);
      const rect = (i: (typeof items)[number]) => ({ x: (i.x / 100) * w, y0: GROUND + i.lane * lay.step });
      const ghosts = items.filter((i) => i.ghost).map((i) => {
        const b = rect(i).y0 + STONE_H + 18 + 8 + 62 * i.height + (lay.gup[i.id] ?? 0);
        return { id: i.id, x: rect(i).x, bottom: b, top: b + GHOST_H + TAG_H };
      });
      for (const g of ghosts) {
        for (const q of items) {
          if (q.id === g.id) continue;
          const r = rect(q);
          const clashX = Math.abs(r.x - g.x) < STONE_W / 2 + GHOST_W / 2;
          const clashY = r.y0 < g.top && r.y0 + STONE_H > g.bottom;
          expect(clashX && clashY, `${g.id} on ${q.id}`).toBe(false);
        }
        for (const o of ghosts) {
          if (o.id === g.id) continue;
          expect(Math.abs(o.x - g.x) < GHOST_W && o.bottom < g.top && o.top > g.bottom, `${g.id} on ghost ${o.id}`).toBe(false);
        }
        expect(g.top).toBeLessThanOrEqual(lay.stageH); // nothing above the stage top
      }
    });
  }
  it('rows use the stage height (no big empty band) and Reveal makes room for its notes', () => {
    const items = placed.map((p) => ({ id: p.vm.sub.id, x: p.x, lane: p.lane, height: p.vm.height, ghost: p.vm.opacity > 0 }));
    const a = layoutStage(items, 1440, 582, false);
    expect(a.stageH).toBeLessThanOrEqual(660); // the whole scene fits one 1440x900 screen under the header
    expect(a.step).toBeGreaterThanOrEqual(176);
    const r = layoutStage(items, 1440, 582, true);
    expect(r.step).toBeGreaterThanOrEqual(STONE_H + 150);
  });
});

describe('F2 wording', () => {
  it('hedges the verdict and removes the double dash', () => {
    expect(hedgeVerdict('Time-barred: a court case to collect this is likely barred. The debt may still exist.')).toMatch(/^Appears time-barred: /);
    expect(hedgeVerdict('No rule loaded for this jurisdiction -- this app cannot advise you.')).toBe('No rule loaded for this jurisdiction. This app cannot advise you.');
  });

  it('no double dash in any visible text of the three views and the card', async () => {
    render(<App />);
    expect(document.body.textContent).not.toMatch(/--/);
    await userEvent.click(screen.getByRole('button', { name: /^Netflix,/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancel Netflix' }));
    expect(document.body.textContent).not.toMatch(/--/);
    await userEvent.click(screen.getByRole('button', { name: 'Debt Fog' }));
    for (const name of [/^Old personal loan/, /^Friend loan/, /^Card "Gold"/, /^Clinic bill/]) {
      await userEvent.click(screen.getByRole('button', { name }));
      expect(document.body.textContent).not.toMatch(/--/);
    }
    await userEvent.click(screen.getByRole('button', { name: 'Table view' }));
    expect(document.body.textContent).not.toMatch(/--/);
  });

  it('time-barred panel says "Appears time-barred" and shows the legal-help line; enforceable and unknown do not', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Debt Fog' }));
    await userEvent.click(screen.getByRole('button', { name: /^Old personal loan/ }));
    const panel = screen.getByRole('complementary', { name: /Details: Old personal loan/ });
    expect(within(panel).getByText(/^Appears time-barred:/)).toBeTruthy();
    expect(within(panel).getByTestId('legal-help').textContent).toBe(LEGAL_HELP_LINE);
    await userEvent.click(screen.getByRole('button', { name: /^Card "Gold"/ }));
    expect(screen.queryByTestId('legal-help')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: /^Clinic bill/ }));
    expect(screen.queryByTestId('legal-help')).toBeNull();
  });
});

describe('F2 impact fact and phone More control', () => {
  it('one cited fact under the headline with a source link to the verified page', () => {
    render(<App />);
    const fact = screen.getByTestId('impact-fact');
    expect(fact.textContent).toContain('$86 a month');
    expect(fact.textContent).toContain('$219');
    expect(fact.textContent).toContain('C+R Research, 2022');
    const a = within(fact).getByRole('link');
    expect(a.getAttribute('href')).toBe(IMPACT_FACT.url);
    expect(a.getAttribute('rel')).toContain('noopener');
    expect(document.body.textContent).not.toMatch(/click-to-cancel|FTC/i);
  });

  it('More toggles the demo tools (a control, not a view)', async () => {
    render(<App />);
    const more = screen.getByRole('button', { name: 'More' });
    expect(more.getAttribute('aria-expanded')).toBe('false');
    await userEvent.click(more);
    expect(screen.getByRole('button', { name: 'Less' }).getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('region', { name: 'Demo tools' }).className).toContain('open');
  });
});
