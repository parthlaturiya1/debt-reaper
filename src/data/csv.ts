// CSV import/export. Spec: docs/data-spec.md. RFC 4180 minimal. Pure, no I/O. Lives outside src/engine on purpose.
import type { Cycle, Debt, Subscription } from '../engine/types';
import { parseDay } from '../engine/dates';

export const CSV_HEADER = [
  'kind', 'id', 'name', 'amount_minor', 'currency', 'cycle', 'next_renewal', 'last_used',
  'accrual_date', 'last_payment', 'last_written_ack', 'jurisdiction',
] as const;

export interface CsvRow { line: number; fields: string[] } // line = 1-based line where the row starts
export interface CsvError { line: number; message: string }
export interface CsvImport { subscriptions: Subscription[]; debts: Debt[]; errors: CsvError[] }

/** Split text into rows of fields. Blank lines are skipped. Throws on an unterminated quote. */
export function parseCsv(text: string): CsvRow[] {
  const rows: CsvRow[] = [];
  let fields: string[] = [];
  let cur = '';
  let inQuotes = false;
  let line = 1;
  let startLine = 1;
  let sawContent = false; // any char or separator on this row

  const endRow = () => {
    fields.push(cur);
    if (sawContent && !(fields.length === 1 && fields[0] === '')) rows.push({ line: startLine, fields });
    fields = [];
    cur = '';
    sawContent = false;
  };

  for (let i = 0; i < text.length; i++) {
    const c = text.charAt(i);
    if (inQuotes) {
      if (c === '"') {
        if (text.charAt(i + 1) === '"') { cur += '"'; i++; } else inQuotes = false;
      } else {
        if (c === '\n') line++;
        cur += c;
      }
      continue;
    }
    if (!sawContent) startLine = line;
    if (c === '"') { inQuotes = true; sawContent = true; }
    else if (c === ',') { fields.push(cur); cur = ''; sawContent = true; }
    else if (c === '\r' && text.charAt(i + 1) === '\n') continue;
    else if (c === '\n') { endRow(); line++; }
    else { cur += c; sawContent = true; }
  }
  if (inQuotes) throw new Error(`Unterminated quote starting on line ${startLine}`);
  endRow();
  return rows;
}

const needsQuote = /[",\r\n]/;
export const csvField = (v: string): string => (needsQuote.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
export const toCsv = (rows: string[][]): string => rows.map((r) => r.map(csvField).join(',')).join('\n') + '\n';

const CYCLES: readonly string[] = ['weekly', 'monthly', 'quarterly', 'yearly'];

function day(v: string | undefined, col: string, optional: boolean): string | null {
  if (!v) {
    if (optional) return null;
    throw new Error(`${col} is required`);
  }
  try { parseDay(v); } catch { throw new Error(`${col} "${v}" is not a real YYYY-MM-DD day`); }
  return v;
}

function money(f: Record<string, string>): { minor: number; currency: string } {
  const a = f.amount_minor ?? '';
  if (!/^\d+$/.test(a) || !Number.isSafeInteger(Number(a))) throw new Error(`amount_minor "${a}" must be a non-negative integer`);
  const currency = f.currency ?? '';
  if (!/^[A-Z]{3}$/.test(currency)) throw new Error(`currency "${currency}" must be 3 uppercase letters`);
  return { minor: Number(a), currency };
}

/** Parse a full CSV file. Bad rows are reported with their line number and skipped. */
export function importCsv(text: string): CsvImport {
  const out: CsvImport = { subscriptions: [], debts: [], errors: [] };
  let rows: CsvRow[];
  try { rows = parseCsv(text); } catch (e) {
    out.errors.push({ line: 1, message: (e as Error).message });
    return out;
  }
  const head = rows[0];
  if (!head) { out.errors.push({ line: 1, message: 'File is empty' }); return out; }
  const cols = head.fields.map((h) => h.trim());
  const missing = ['kind', 'id', 'name', 'amount_minor', 'currency'].filter((c) => !cols.includes(c));
  if (missing.length) { out.errors.push({ line: head.line, message: `Missing header column(s): ${missing.join(', ')}` }); return out; }

  const ids = new Set<string>();
  for (const row of rows.slice(1)) {
    const f: Record<string, string> = {};
    cols.forEach((c, i) => { f[c] = (row.fields[i] ?? '').trim(); });
    try {
      const id = f.id ?? '';
      if (!id) throw new Error('id is required');
      if (ids.has(id)) throw new Error(`duplicate id "${id}"`);
      const name = row.fields[cols.indexOf('name')] ?? '';
      if (!name.trim()) throw new Error('name is required');
      if (f.kind === 'subscription') {
        const cycle = f.cycle ?? '';
        if (!CYCLES.includes(cycle)) throw new Error(`cycle "${cycle}" must be weekly, monthly, quarterly or yearly`);
        out.subscriptions.push({
          id, name: name.trim(), amount: money(f), cycle: cycle as Cycle,
          nextRenewal: day(f.next_renewal, 'next_renewal', false) as string,
          lastUsed: day(f.last_used, 'last_used', true),
        });
      } else if (f.kind === 'debt') {
        if (!f.jurisdiction) throw new Error('jurisdiction is required');
        out.debts.push({
          id, label: name.trim(), amount: money(f),
          accrualDate: day(f.accrual_date, 'accrual_date', false) as string,
          lastPayment: day(f.last_payment, 'last_payment', true),
          lastWrittenAck: day(f.last_written_ack, 'last_written_ack', true),
          jurisdiction: f.jurisdiction,
        });
      } else {
        throw new Error(`kind "${f.kind ?? ''}" must be subscription or debt`);
      }
      ids.add(id);
    } catch (e) {
      out.errors.push({ line: row.line, message: (e as Error).message });
    }
  }
  return out;
}

/** Write subscriptions then debts, with the standard header. importCsv(exportCsv(x)) gives x back. */
export function exportCsv(subscriptions: Subscription[], debts: Debt[]): string {
  const rows: string[][] = [[...CSV_HEADER]];
  for (const s of subscriptions) {
    rows.push(['subscription', s.id, s.name, String(s.amount.minor), s.amount.currency, s.cycle, s.nextRenewal, s.lastUsed ?? '', '', '', '', '']);
  }
  for (const d of debts) {
    rows.push(['debt', d.id, d.label, String(d.amount.minor), d.amount.currency, '', '', '', d.accrualDate, d.lastPayment ?? '', d.lastWrittenAck ?? '', d.jurisdiction]);
  }
  return toCsv(rows);
}
