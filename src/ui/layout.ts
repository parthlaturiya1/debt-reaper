// Graveyard layout (layout only, no data meaning): row spacing and ghost placement so the first frame is a clean poster.
// Ghost height above its stone still comes from the engine (ghostHeight); this only moves a ghost up when it would touch a stone or another ghost.
export const STONE_W = 140;
export const STONE_H = 168;
export const GROUND = 56;
export const GHOST_W = 112; // ghost plus its named tag (112 px wide), so a tag never covers a neighbour's numbers
export const GHOST_H = 64;
export const TAG_H = 34;
export const GHOST_GAP = 18;
export const TOP_PAD = 14;
export const MIN_STEP = 176;
export const MAX_STEP = 280;
export const NOTES_H = 196; // Reveal mode: height of one stone's stacked notes, kept above the stone

export interface LItem { id: string; x: number /* percent */; lane: number; height: number; ghost: boolean }
export interface LayoutResult { step: number; stageH: number; gup: Record<string, number> }

const lift = (h: number) => 8 + 62 * h;

function ghostUps(items: LItem[], stageW: number, step: number, reveal: boolean, ghostW = GHOST_W): { gup: Record<string, number>; extent: number } {
  const cx = (i: LItem) => (i.x / 100) * stageW;
  const y0 = (i: LItem) => GROUND + i.lane * step;
  const gup: Record<string, number> = {};
  const placed: { x: number; bottom: number; top: number }[] = [];
  let extent = 0;
  for (const i of items) extent = Math.max(extent, y0(i) + STONE_H + (reveal ? NOTES_H + 4 : 0));
  const ghosts = items.filter((i) => i.ghost).sort((a, b) => b.lane - a.lane || a.x - b.x);
  for (const g of ghosts) {
    let up = 0;
    const base = y0(g) + STONE_H + GHOST_GAP + lift(g.height);
    for (let n = 0; n < 24; n++) {
      const bottom = base + up, top = bottom + GHOST_H + TAG_H;
      const stone = items.find((q) => q !== g && Math.abs(cx(q) - cx(g)) < STONE_W / 2 + ghostW / 2 && y0(q) < top + 4 && y0(q) + STONE_H + 6 > bottom);
      if (stone) { up += y0(stone) + STONE_H + 8 - bottom; continue; }
      const other = placed.find((r) => Math.abs(r.x - cx(g)) < ghostW + 4 && r.bottom - 4 < top && r.top + 4 > bottom);
      if (other) { up += other.top + 6 - bottom; continue; }
      break;
    }
    gup[g.id] = Math.round(up);
    const bottom = base + up;
    placed.push({ x: cx(g), bottom, top: bottom + GHOST_H + TAG_H });
    extent = Math.max(extent, bottom + GHOST_H + TAG_H);
  }
  return { gup, extent };
}

/** Largest row step at which everything fits the stage height; if none fits, the stage grows instead. */
export function layoutStage(items: LItem[], stageW: number, viewH: number, reveal: boolean, ghostW = GHOST_W): LayoutResult {
  const lanes = Math.max(1, ...items.map((i) => i.lane + 1));
  const base = Math.max(440, viewH);
  const minStep = reveal ? STONE_H + NOTES_H + 12 : MIN_STEP;
  if (lanes === 1) {
    const r = ghostUps(items, stageW, 190, reveal, ghostW);
    return { step: 190, stageH: Math.max(base, Math.round(r.extent + TOP_PAD)), gup: r.gup };
  }
  for (let s = Math.max(MAX_STEP, minStep); s >= minStep; s -= 4) {
    const r = ghostUps(items, stageW, s, reveal, ghostW);
    if (r.extent + TOP_PAD <= base) return { step: s, stageH: base, gup: r.gup };
  }
  const r = ghostUps(items, stageW, minStep, reveal, ghostW);
  return { step: minStep, stageH: Math.round(r.extent + TOP_PAD), gup: r.gup };
}
