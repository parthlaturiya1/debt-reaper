// Edge helpers (file path, clock). Kept out of watch.ts so that file stays pure.
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The app folder is the nearest parent of this file (or of the bundle in mcp/dist) that holds app.json.
function findAppRoot(): string {
  let d = dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < 5; i++, d = dirname(d)) if (existsSync(resolve(d, 'app.json'))) return d;
  return resolve(dirname(fileURLToPath(import.meta.url)), '..');
}
const APP = findAppRoot();
const REPO = resolve(APP, '..');

/** CSV order: explicit arg, REAPER_CSV, <app>/data/my-data.csv, <app>/demo-data.csv, then the repo's demo-data.csv. Must end in .csv. */
export function resolveCsv(arg?: string): string {
  const p = arg ?? process.env.REAPER_CSV ?? [resolve(APP, 'data/my-data.csv'), resolve(APP, 'demo-data.csv'), resolve(REPO, 'demo-data.csv')].find(existsSync) ?? resolve(APP, 'data/my-data.csv');
  const abs = resolve(p);
  if (!abs.toLowerCase().endsWith('.csv')) throw new Error('Only .csv files can be read.');
  return abs;
}

export const todayUtc = (): string => new Date().toISOString().slice(0, 10);
