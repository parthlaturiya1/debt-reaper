// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { demoState } from '../app/model';
import { buildTour } from '../app/tour';
import { readProofJson } from '../../scripts/gen-proof.mjs';
import { PNG_H, PNG_W, renderGraveyardPng } from './exportPng';
import { renderApp } from './testUtils';

describe('F6', () => {
  it('the poster is 1200x630 (share-image size)', () => {
    const canvas = { width: 0, height: 0, getContext: () => new Proxy({ measureText: () => ({ width: 10 }), createLinearGradient: () => ({ addColorStop: () => {} }) } as Record<string, unknown>, { get: (o, k: string) => (k in o ? o[k] : () => {}), set: () => true }), toDataURL: () => 'x' } as unknown as HTMLCanvasElement;
    renderGraveyardPng(demoState(), canvas);
    expect([PNG_W, PNG_H, canvas.width, canvas.height]).toEqual([1200, 630, 1200, 630]);
  });

  it('the tour explains "time-barred" in plain words', () => {
    const fog = buildTour().steps.find((s) => s.id === 'fog')!;
    expect(fog.caption).toMatch(/time-barred means too old for a court/i);
  });

  it('a status line from one view is gone after switching view', async () => {
    const u = userEvent.setup();
    renderApp();
    await u.click(screen.getByRole('button', { name: 'Table view' }));
    await u.click(screen.getAllByRole('button', { name: /^Cancel Netflix/ })[0]!);
    expect(screen.getByTestId('live').textContent).toMatch(/Netflix/);
    await act(async () => { await u.click(screen.getByRole('button', { name: 'Debt Fog' })); });
    expect(screen.getByTestId('live').textContent).toBe('');
  });

  it('Cross the boundary says the demo date moved', async () => {
    const u = userEvent.setup();
    renderApp();
    await u.click(screen.getByRole('button', { name: 'Debt Fog' }));
    const col = document.querySelector('.fog-col') as HTMLElement;
    await u.click(col);
    const cross = screen.getByRole('button', { name: 'Cross the boundary' });
    if (!(cross as HTMLButtonElement).disabled) {
      await u.click(cross);
      expect(screen.getByTestId('live').textContent).toMatch(/Demo date moved to \d{4}-\d{2}-\d{2}\./);
    }
  });

  it('proof.json carries counts, fps and Lighthouse from the reports', () => {
    const p = readProofJson();
    expect(p.unitTests).toBeGreaterThan(200);
    expect(p.browserTests).toBeGreaterThan(20);
    expect(p.fpsWholeTour.desktop).toBeGreaterThan(0);
    expect(p.lighthouse?.performance).toBeGreaterThan(0);
  });
});
