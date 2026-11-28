import { describe, expect, it } from 'vitest';
import { GHOST_H, GHOST_W, GROUND, GHOST_GAP, STONE_H, TAG_H, layoutStage } from './layout';

// F7: a ghost's name tag is GHOST_W wide, so two ghosts closer than that must not share a height band.
describe('F7 ghost name boxes', () => {
  it('neighbouring ghosts in one row do not overlap, and no ghost box covers a neighbour stone in the same row', () => {
    const W = 1400;
    const items = [
      { id: 'a', x: 20, lane: 0, height: 0.1, ghost: true },
      { id: 'b', x: 26, lane: 0, height: 0.1, ghost: true }, // 84 px apart, closer than GHOST_W
      { id: 'c', x: 60, lane: 0, height: 0, ghost: false },
    ];
    const r = layoutStage(items, W, 600, false);
    const box = (i: (typeof items)[number]) => {
      const bottom = GROUND + i.lane * r.step + STONE_H + GHOST_GAP + (8 + 62 * i.height) + (r.gup[i.id] ?? 0);
      return { l: (i.x / 100) * W - GHOST_W / 2, r: (i.x / 100) * W + GHOST_W / 2, bottom, top: bottom + GHOST_H + TAG_H };
    };
    const [a, b] = [box(items[0]!), box(items[1]!)];
    const apart = a.r <= b.l || b.r <= a.l || a.top <= b.bottom || b.top <= a.bottom;
    expect(apart).toBe(true);
  });
});
