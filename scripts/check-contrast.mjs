// Contrast check for every text/background pair the UI uses. Fails below 4.5:1.
import { readFileSync } from 'node:fs';

const css = readFileSync('src/ui/styles/tokens.css', 'utf8');
const tok = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})\s*;/g)].map((m) => [m[1], m[2]]));

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(tok[a]), lum(tok[b])].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const PAIRS = [
  ['text', 'bg-0'], ['text', 'bg-1'], ['text', 'bg-2'], ['text', 'stone-hi'], ['text', 'stone-lo'],
  ['text-dim', 'bg-0'], ['text-dim', 'bg-1'], ['text-dim', 'bg-2'], ['text-dim', 'stone-hi'], ['text-dim', 'stone-lo'], ['text-dim', 'ground'],
  ['gold', 'bg-0'], ['gold', 'bg-1'], ['gold', 'bg-2'], ['gold', 'stone-lo'],
  ['ghost', 'bg-0'], ['ghost', 'bg-1'],
  ['blood-text', 'bg-1'], ['blood-text', 'bg-0'],
];

let bad = 0;
for (const [fg, bg] of PAIRS) {
  const r = ratio(fg, bg);
  const ok = r >= 4.5;
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${fg} on ${bg}: ${r.toFixed(2)}`);
}
if (bad) { console.error(`${bad} pair(s) below 4.5:1`); process.exit(1); }
console.log('check-contrast: ok');
