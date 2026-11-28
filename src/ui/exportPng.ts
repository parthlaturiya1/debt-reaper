// Save my graveyard: draws the current state to a canvas and returns a PNG. Local only: no network, no upload.
// Every number comes from the same view models the screen uses (subVMs, placeStones, ghostTotals).
import { ghostTotals, moneyText, placeStones, subVMs, TODAY } from '../app/model';
import type { AppState } from '../app/model';

export const PNG_W = 1200;
export const PNG_H = 675;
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

  // Stones: x from the renewal date (same placement as the screen), rows from lane.
  const lanes = Math.max(1, ...placed.map((p) => p.lane + 1));
  const groundY = PNG_H - 96;
  const stoneW = 104, stoneH = 108;
  const rowStep = Math.min(130, (groundY - 250) / Math.max(1, lanes));
  ctx.fillStyle = '#10141c';
  ctx.fillRect(0, groundY, PNG_W, PNG_H - groundY);
  for (const p of [...placed].sort((a, b) => b.lane - a.lane)) {
    const cx = (p.x / 100) * PNG_W;
    const base = groundY - p.lane * rowStep;
    const x = cx - stoneW / 2, y = base - stoneH;
    ctx.fillStyle = p.vm.cancelled ? '#2a2f3a' : '#232938';
    ctx.strokeStyle = p.vm.cancelled ? '#e0b95a' : '#3a4152';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x, y + 40);
    ctx.quadraticCurveTo(x, y, cx, y);
    ctx.quadraticCurveTo(x + stoneW, y, x + stoneW, y + 40);
    ctx.lineTo(x + stoneW, base);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e8e6e1';
    ctx.textAlign = 'center';
    ctx.font = `600 14px ${SANS}`;
    const lines = twoLines(ctx, p.vm.sub.name, stoneW - 14);
    lines.forEach((ln, k) => ctx.fillText(ln, cx, y + 52 + k * 16));
    ctx.font = `13px ${SANS}`;
    ctx.fillStyle = '#b9b6ae';
    ctx.fillText(p.vm.cancelled ? 'cancelled' : `${p.vm.annualText}/yr`, cx, y + 52 + lines.length * 16 + 4);
    ctx.textAlign = 'left';
  }
  // Ghosts last, so a stone of another row never hides one. Each has a tag with its unused days.
  for (const p of placed) {
    if (!(p.vm.opacity > 0 && !p.vm.cancelled)) continue;
    const cx = (p.x / 100) * PNG_W;
    const gy = groundY - p.lane * rowStep - stoneH - 22 - 24 * p.vm.height;
    ctx.globalAlpha = Math.max(0.35, p.vm.opacity);
    ctx.fillStyle = '#9fd3e8';
    ctx.beginPath();
    ctx.moveTo(cx - 14, gy);
    ctx.lineTo(cx - 14, gy - 22);
    ctx.quadraticCurveTo(cx - 14, gy - 38, cx, gy - 38);
    ctx.quadraticCurveTo(cx + 14, gy - 38, cx + 14, gy - 22);
    ctx.lineTo(cx + 14, gy);
    ctx.lineTo(cx + 7, gy - 6); ctx.lineTo(cx, gy); ctx.lineTo(cx - 7, gy - 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#0b0d12';
    ctx.fillRect(cx - 7, gy - 28, 4, 6); ctx.fillRect(cx + 3, gy - 28, 4, 6);
    ctx.globalAlpha = 1;
    ctx.font = `600 12px ${SANS}`;
    ctx.textAlign = 'center';
    const tag = `unused ${p.vm.daysUnused}d`;
    const tw = ctx.measureText(tag).width + 10;
    ctx.fillStyle = 'rgba(11,13,18,0.85)';
    ctx.fillRect(cx - tw / 2, gy + 3, tw, 16);
    ctx.fillStyle = '#9fd3e8';
    ctx.fillText(tag, cx, gy + 15);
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
