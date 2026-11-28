// Save my graveyard: draws the current state to a canvas and returns a PNG. Local only: no network, no upload.
// Every number comes from the same view models the screen uses (subVMs, placeStones, ghostTotals).
import { ghostTotals, moneyText, placeStones, subVMs, TODAY } from '../app/model';
import type { AppState } from '../app/model';
import { GHOST_GAP, GROUND, layoutStage, STONE_H, STONE_W } from './layout';

export const PNG_W = 1200;
export const PNG_GHOST_W = 64; // the poster steps a ghost tag clear of other stones and tags itself (below), so the stage can stay compact
export const PNG_H = 630; // 1200x630: the share-image size
const TAGLINE = 'Every ghost is a real financial fact.';
const DISCLAIMER = 'Demo, not legal advice. Your data stays on this device.';
const SERIF = '"Cormorant Garamond", Georgia, serif';
const SANS = 'Inter, "Segoe UI", Arial, sans-serif';

export const pngFilename = (now: Date = new Date()): string => {
  const p = (n: number) => String(n).padStart(2, '0');
  return `debt-reaper-graveyard-${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}.png`;
};

function fit(ctx: CanvasRenderingContext2D, text: string, max: number): string {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}...`).width > max) t = t.slice(0, -1);
  return `${t.trimEnd()}...`;
}

/** Split a name into at most two lines that fit max px; the second line ends with "..." only if it still does not fit. */
export function twoLines(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  let first = '';
  let i = 0;
  while (i < words.length && ctx.measureText(first ? `${first} ${words[i]}` : words[i]!).width <= max) { first = first ? `${first} ${words[i]}` : words[i]!; i++; }
  if (!first) return [fit(ctx, text, max)];
  return i >= words.length ? [first] : [first, fit(ctx, words.slice(i).join(' '), max)];
}

/** Largest font size (from max down to min) at which the name fits in at most maxLines lines of max px. Words are never cut with "..." unless even the smallest size fails. */
export function fitLines(ctx: CanvasRenderingContext2D, text: string, max: number, startPx: number, minPx: number, setFont: (px: number) => void, maxLines = 2): { lines: string[]; size: number } {
  for (let s = startPx; s >= minPx; s -= 0.5) {
    setFont(s);
    if (ctx.measureText(text).width <= max) return { lines: [text], size: s };
    if (maxLines < 2) continue;
    const words = text.split(/\s+/).filter(Boolean);
    for (let cut = 1; cut < words.length; cut++) {
      const a = words.slice(0, cut).join(' '), b = words.slice(cut).join(' ');
      if (ctx.measureText(a).width <= max && ctx.measureText(b).width <= max) return { lines: [a, b], size: s };
    }
  }
  setFont(minPx);
  return { lines: maxLines < 2 ? [fit(ctx, text, max)] : twoLines(ctx, text, max), size: minPx };
}
/** Draw the graveyard and return a data URL ("data:image/png;base64,..."). */
export function renderGraveyardPng(state: AppState, canvas: HTMLCanvasElement = document.createElement('canvas')): string {
  canvas.width = PNG_W;
  canvas.height = PNG_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available in this browser.');
  const vms = subVMs(state);
  const totals = ghostTotals(vms);
  const { placed } = placeStones(vms);

  ctx.fillStyle = '#0b0d12';
  ctx.fillRect(0, 0, PNG_W, PNG_H);
  const sky = ctx.createLinearGradient(0, 0, 0, PNG_H);
  sky.addColorStop(0, '#141a26');
  sky.addColorStop(1, '#0b0d12');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PNG_W, PNG_H);

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#e8e6e1';
  ctx.font = `600 44px ${SERIF}`;
  ctx.fillText('The Debt Reaper', 48, 70);
  ctx.fillStyle = '#e0b95a';
  ctx.font = `italic 22px ${SERIF}`;
  ctx.fillText(TAGLINE, 48, 100);

  ctx.fillStyle = '#e8e6e1';
  ctx.font = `600 60px ${SERIF}`;
  const head = totals[0] ? `${moneyText(totals[0].minor, totals[0].currency)} ${totals[0].currency} a year in ghosts` : 'No ghosts';
  ctx.fillText(head, 48, 180);
  const more = totals.slice(1).map((t) => `+ ${moneyText(t.minor, t.currency)} ${t.currency}`).join('   ');
  if (more) { ctx.font = `22px ${SANS}`; ctx.fillStyle = '#b9b6ae'; ctx.fillText(more, 48, 212); }

  // Stones use the same layout as the screen (layoutStage), scaled by k to fit the poster. Ground and bases stay whole; a ghost keeps its own x and carries its stone name.
  const items = placed.map((p) => ({ id: p.vm.sub.id, x: p.x, lane: p.lane, height: p.vm.height, ghost: p.vm.opacity > 0 && !p.vm.cancelled }));
  const bottomY = PNG_H - 50; // stage bottom (units are measured up from here)
  const topY = 232;
  let k = 0.78;
  let lay = layoutStage(items, PNG_W / k, (bottomY - topY) / k, false, PNG_GHOST_W);
  while (k > 0.5 && lay.stageH * k > bottomY - topY + 1) { k = Math.round((k - 0.02) * 100) / 100; lay = layoutStage(items, PNG_W / k, (bottomY - topY) / k, false, PNG_GHOST_W); }
  const yOf = (u: number) => bottomY - u * k;
  const stoneW = STONE_W * k, stoneH = STONE_H * k;
  const groundTop = yOf(GROUND);
  ctx.fillStyle = '#10141c';
  ctx.fillRect(0, groundTop, PNG_W, PNG_H - groundTop);
  ctx.fillStyle = '#1a2030';
  ctx.fillRect(0, groundTop, PNG_W, 2);
  // One font size for every stone name (the smallest any name needs), so long names do not print smaller than short ones.
  const nameSize = Math.min(14, ...placed.map((p) => fitLines(ctx, p.vm.sub.name, stoneW - 12, 14, 9, (s) => { ctx.font = `600 ${s}px ${SANS}`; }).size));
  for (const p of [...placed].sort((a, b) => b.lane - a.lane)) {
    const cx = (p.x / 100) * PNG_W;
    const base = yOf(GROUND + p.lane * lay.step);
    const x = cx - stoneW / 2, y = base - stoneH;
    ctx.fillStyle = p.vm.cancelled ? '#2a2f3a' : '#232938';
    ctx.strokeStyle = p.vm.cancelled ? '#e0b95a' : '#3a4152';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x, y + 40 * k);
    ctx.quadraticCurveTo(x, y, cx, y);
    ctx.quadraticCurveTo(x + stoneW, y, x + stoneW, y + 40 * k);
    ctx.lineTo(x + stoneW, base);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e8e6e1';
    ctx.textAlign = 'center';
    const size = nameSize;
    ctx.font = `600 ${size}px ${SANS}`;
    const lines = fitLines(ctx, p.vm.sub.name, stoneW - 12, size, size, (s) => { ctx.font = `600 ${s}px ${SANS}`; }).lines;
    ctx.font = `600 ${size}px ${SANS}`;
    const ty = y + 44 * k + size;
    lines.forEach((ln, n) => ctx.fillText(ln, cx, ty + n * (size + 2)));
    ctx.font = `${Math.min(13, Math.max(10, size))}px ${SANS}`;
    ctx.fillStyle = '#b9b6ae';
    ctx.fillText(p.vm.cancelled ? 'cancelled' : `${p.vm.annualText}/yr`, cx, ty + lines.length * (size + 2) + 2);
    ctx.textAlign = 'left';
  }
  // Ghosts last, so a stone of another row never hides one. The tag holds the stone name and the unused days, and a thin line runs from the ghost down to its own stone.
  const tagH = 28, bodyH = 38;
  // Same rule for the ghost tags: one size, the smallest that fits the longest ghost name.
  const tagSize = Math.min(12, ...placed.filter((p) => p.vm.opacity > 0 && !p.vm.cancelled).map((p) => fitLines(ctx, p.vm.sub.name, stoneW + 8, 12, 8, (s) => { ctx.font = `600 ${s}px ${SANS}`; }, 1).size));
  const tagW = (p: (typeof placed)[number]): number => {
    const nm = fitLines(ctx, p.vm.sub.name, stoneW + 8, tagSize, tagSize, (s) => { ctx.font = `600 ${s}px ${SANS}`; }, 1);
    return Math.max(ctx.measureText(nm.lines[0]!).width, ctx.measureText(`unused ${p.vm.daysUnused}d`).width) + 10;
  };
  // Tags of neighbouring ghosts must not touch: a later ghost steps up (its line grows) until its tag and body clear the others.
  const extra = new Map<string, number>();
  // Other stones are obstacles too: a tag never sits on a neighbour's name or numbers.
  const boxes: { l: number; r: number; top: number; bottom: number; own?: string }[] = placed.map((q) => {
    const qx = (q.x / 100) * PNG_W, qb = yOf(GROUND + q.lane * lay.step);
    return { l: qx - stoneW / 2, r: qx + stoneW / 2, top: qb - stoneH, bottom: qb, own: q.vm.sub.id };
  });
  const ghostsHere = placed.filter((p) => p.vm.opacity > 0 && !p.vm.cancelled).sort((a, b) => a.x - b.x);
  for (const p of ghostsHere) {
    const cx = (p.x / 100) * PNG_W, w = Math.max(tagW(p), 30);
    const bottom0 = yOf(GROUND + p.lane * lay.step + STONE_H + GHOST_GAP + (8 + 62 * p.vm.height) + (lay.gup[p.vm.sub.id] ?? 0));
    let up = 0;
    for (let n = 0; n < 12; n++) {
      const top = bottom0 - up - tagH - bodyH, bottom = bottom0 - up;
      const hit = boxes.find((b) => b.own !== p.vm.sub.id && cx - w / 2 < b.r + 4 && b.l < cx + w / 2 + 4 && top < b.bottom + 4 && b.top < bottom + 4);
      if (!hit) break;
      up += bottom - hit.top + 6;
    }
    extra.set(p.vm.sub.id, up);
    boxes.push({ l: cx - w / 2, r: cx + w / 2, top: bottom0 - up - tagH - bodyH, bottom: bottom0 - up });
  }
  for (const p of placed) {
    if (!(p.vm.opacity > 0 && !p.vm.cancelled)) continue;
    const cx = (p.x / 100) * PNG_W;
    const stoneTop = yOf(GROUND + p.lane * lay.step + STONE_H);
    const tagBottom = yOf(GROUND + p.lane * lay.step + STONE_H + GHOST_GAP + (8 + 62 * p.vm.height) + (lay.gup[p.vm.sub.id] ?? 0)) - (extra.get(p.vm.sub.id) ?? 0);
    const gy = tagBottom - tagH; // bottom of the ghost body
    ctx.strokeStyle = 'rgba(159,211,232,0.55)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    // The leader runs only through free air: parts within 8 px of another stone's side are left out.
    let segs: [number, number][] = [[tagBottom, stoneTop]];
    for (const q of placed) {
      if (q === p) continue;
      const qx = (q.x / 100) * PNG_W, qb = yOf(GROUND + q.lane * lay.step), qt = qb - stoneH;
      if (Math.abs(qx - cx) >= stoneW / 2 + 8) continue;
      segs = segs.flatMap(([a, b]): [number, number][] => (qb < a || qt > b ? [[a, b]] : ([[a, Math.min(b, qt)], [Math.max(a, qb), b]] as [number, number][]).filter(([s, e]) => e > s)));
    }
    for (const [a, b] of segs) { ctx.beginPath(); ctx.moveTo(cx, a); ctx.lineTo(cx, b); ctx.stroke(); }
    ctx.setLineDash([]);
    ctx.globalAlpha = Math.max(0.35, p.vm.opacity);
    ctx.fillStyle = '#9fd3e8';
    ctx.beginPath();
    ctx.moveTo(cx - 13, gy);
    ctx.lineTo(cx - 13, gy - 20);
    ctx.quadraticCurveTo(cx - 13, gy - 36, cx, gy - 36);
    ctx.quadraticCurveTo(cx + 13, gy - 36, cx + 13, gy - 20);
    ctx.lineTo(cx + 13, gy);
    ctx.lineTo(cx + 6, gy - 6); ctx.lineTo(cx, gy); ctx.lineTo(cx - 6, gy - 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0b0d12';
    ctx.fillRect(cx - 6, gy - 26, 4, 6); ctx.fillRect(cx + 2, gy - 26, 4, 6);
    ctx.globalAlpha = 1;
    ctx.textAlign = 'center';
    const nm = fitLines(ctx, p.vm.sub.name, stoneW + 8, tagSize, tagSize, (s) => { ctx.font = `600 ${s}px ${SANS}`; }, 1);
    ctx.font = `600 ${nm.size}px ${SANS}`;
    const tag = `unused ${p.vm.daysUnused}d`;
    const tw = Math.max(ctx.measureText(nm.lines[0]!).width, ctx.measureText(tag).width) + 10;
    ctx.fillStyle = 'rgba(11,13,18,0.9)';
    ctx.fillRect(cx - tw / 2, gy + 2, tw, tagH - 2);
    ctx.fillStyle = '#e8e6e1';
    ctx.fillText(nm.lines[0]!, cx, gy + 14);
    ctx.font = `600 11px ${SANS}`;
    ctx.fillStyle = '#9fd3e8';
    ctx.fillText(tag, cx, gy + 26);
    ctx.textAlign = 'left';
  }
  ctx.fillStyle = '#b9b6ae';
  ctx.font = `15px ${SANS}`;
  ctx.fillText(`Demo date ${TODAY}`, 48, PNG_H - 52);
  ctx.fillStyle = '#e8e6e1';
  ctx.font = `600 15px ${SANS}`;
  ctx.fillText(DISCLAIMER, 48, PNG_H - 26);
  return canvas.toDataURL('image/png');
}

/** Download the picture. Uses a data URL and a temporary link: no network request. */
export function saveGraveyardPng(state: AppState, now: Date = new Date()): string {
  const url = renderGraveyardPng(state);
  const a = document.createElement('a');
  a.href = url;
  a.download = pngFilename(now);
  document.body.appendChild(a);
  a.click();
  a.remove();
  return a.download;
}
