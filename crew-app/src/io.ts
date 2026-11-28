// Edge helpers (file path, clock). Kept out of watch.ts so that file stays pure.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const APP = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const REPO = resolve(APP, '..');

/** CSV order: explicit arg, REAPER_CSV, crew-app/data/my-data.csv, then the repo's demo-data.csv. Must end in .csv. */
export function resolveCsv(arg?: string): string {
  const p = arg ?? process.env.REAPER_CSV ?? [resolve(APP, 'data/my-data.csv'), resolve(REPO, 'demo-data.csv')].find(existsSync) ?? resolve(APP, 'data/my-data.csv');
  const abs = resolve(p);
  if (!abs.toLowerCase().endsWith('.csv')) throw new Error('Only .csv files can be read.');
  return abs;
}

export const todayUtc = (): string => new Date().toISOString().slice(0, 10);
