// Pure UTC calendar-day math. Spec: docs/formulas.md section 0.
import type { Day } from './types';

const MS_DAY = 86400000;
const RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const pad = (n: number, w: number) => String(n).padStart(w, '0');
const lastDayOfMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate(); // m is 1-based

export function parseDay(s: Day): number {
  const m = RE.exec(s);
  if (!m) throw new Error(`"${s}" is not a valid day (YYYY-MM-DD)`);
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (mo < 1 || mo > 12 || d < 1 || d > lastDayOfMonth(y, mo)) throw new Error(`"${s}" is not a valid calendar day`);
  return Date.UTC(y, mo - 1, d) / MS_DAY;
}

export function formatDay(n: number): Day {
  const dt = new Date(n * MS_DAY);
  return `${pad(dt.getUTCFullYear(), 4)}-${pad(dt.getUTCMonth() + 1, 2)}-${pad(dt.getUTCDate(), 2)}`;
}

export function diffDays(a: Day, b: Day): number { return parseDay(a) - parseDay(b); }

export function addYears(d: Day, years: number): Day {
  parseDay(d);
  const [y = 0, mo = 1, da = 1] = d.split('-').map(Number);
  const ty = y + years;
  return `${pad(ty, 4)}-${pad(mo, 2)}-${pad(Math.min(da, lastDayOfMonth(ty, mo)), 2)}`;
}

export function addMonthsClamped(d: Day, months: number, anchorDay: number): Day {
  parseDay(d);
  const [y = 0, mo = 1] = d.split('-').map(Number);
  const idx = y * 12 + (mo - 1) + months;
  const ty = Math.floor(idx / 12);
  const tm = (idx % 12) + 1;
  return `${pad(ty, 4)}-${pad(tm, 2)}-${pad(Math.min(anchorDay, lastDayOfMonth(ty, tm)), 2)}`;
}
