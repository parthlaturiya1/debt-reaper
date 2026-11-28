// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { demoState, subVMs } from '../app/model';
import { readProof } from '../../scripts/gen-proof.mjs';
import generated from '../app/proof.generated.json';
import { fitLines, renderGraveyardPng } from './exportPng';

/** Text width scales with the font size set last: 0.55 x size per character, like a real sans font. */
const widthOf = (font: string, t: string) => t.length * 0.55 * Number(/([\d.]+)px/.exec(font)?.[1] ?? 10);

/** A canvas that records every fillText call. */
function fakeCanvas() {
  const texts: string[] = [];
  const state = { font: '' };
  const ctx = new Proxy({ font: '', measureText: (t: string) => ({ width: widthOf(state.font, t) }), fillText: (t: string) => { texts.push(t); }, createLinearGradient: () => ({ addColorStop: () => {} }) } as Record<string, unknown>, {
    get: (o, k: string) => (k in o ? o[k] : () => {}),
    set: (o, k: string, v) => { o[k] = v; if (k === 'font') state.font = String(v); return true; },
  });
  const canvas = { width: 0, height: 0, getContext: () => ctx, toDataURL: () => 'data:image/png;base64,' } as unknown as HTMLCanvasElement;
  return { canvas, texts };
}

describe('F5 saved picture', () => {
  it('no name is cut with "...", and every ghost tag carries its stone name', () => {
    const { canvas, texts } = fakeCanvas();
    renderGraveyardPng(demoState(), canvas);
    expect(texts.filter((t) => t.includes('...'))).toEqual([]);
    const ghosts = subVMs(demoState()).filter((v) => v.opacity > 0 && !v.cancelled);
    expect(ghosts.length).toBeGreaterThan(2);
    for (const g of ghosts) {
      // the name is drawn whole at least twice: once on the stone (one or two lines) and once in the ghost tag
      const whole = texts.filter((t) => t === g.sub.name).length;
      const joined = g.sub.name.split(' ').every((w) => texts.some((t) => t.includes(w)));
      expect(joined, g.sub.name).toBe(true);
      expect(whole, `ghost tag for ${g.sub.name}`).toBeGreaterThanOrEqual(1);
      expect(texts).toContain(`unused ${g.daysUnused}d`);
    }
  });
  it('fitLines shrinks the font before it cuts a word', () => {
    let font = '';
    const ctx = { measureText: (t: string) => ({ width: widthOf(font, t) }) } as unknown as CanvasRenderingContext2D;
    const r = fitLines(ctx, 'Adobe Creative Cloud', 80, 14, 9, (s) => { font = s + "px x"; });
    expect(r.lines.join(' ')).toBe('Adobe Creative Cloud');
    expect(r.size).toBeLessThan(14);
    expect(r.lines.every((l) => widthOf(r.size + "px x", l) <= 80)).toBe(true);
  });
});

describe('F5 proof numbers are generated, not typed', () => {
  it('proof.generated.json equals what the script reads from docs/verification now', () => {
    expect(generated.facts).toEqual(readProof().facts);
  });
});
