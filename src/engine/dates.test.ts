import { describe, it, expect } from 'vitest';
import { parseDay, formatDay, diffDays, addYears, addMonthsClamped } from './dates';

describe('dates', () => {
  it('parseDay returns UTC day numbers', () => {
    expect(parseDay('1970-01-02')).toBe(1);
    expect(parseDay('2026-12-01') - parseDay('2026-11-30')).toBe(1);
  });
  it.each(['2026-02-30', '2026-13-01', 'abc', '2026-1-1'])('parseDay throws on %s', (s) => {
    expect(() => parseDay(s)).toThrow(/not a valid|invalid/i);
  });
  it('formatDay is the inverse of parseDay', () => {
    expect(formatDay(parseDay('2024-02-29'))).toBe('2024-02-29');
  });
  it('diffDays is day(a) - day(b)', () => {
    expect(diffDays('2026-12-03', '2026-12-01')).toBe(2);
    expect(diffDays('2026-12-01', '2026-12-03')).toBe(-2);
  });
  it('addYears: Feb 29 + 3y = Feb 28', () => expect(addYears('2024-02-29', 3)).toBe('2027-02-28'));
  it('addYears: Feb 29 + 4y = Feb 29', () => expect(addYears('2024-02-29', 4)).toBe('2028-02-29'));
  it('addYears: ordinary date', () => expect(addYears('2022-01-15', 3)).toBe('2025-01-15'));
  it.each([
    ['2026-01-31', 1, 31, '2026-02-28'],
    ['2026-02-28', 1, 31, '2026-03-31'],
    ['2028-01-31', 1, 31, '2028-02-29'],
    ['2026-12-15', 1, 15, '2027-01-15'],
    ['2026-03-31', 3, 31, '2026-06-30'],
  ])('addMonthsClamped(%s, %i, anchor %i) = %s', (d, m, a, out) => {
    expect(addMonthsClamped(d, m, a)).toBe(out);
  });
});
