// CLI: npx.cmd tsx crew-app/scripts/reaper-watch.ts [--csv file] [--today YYYY-MM-DD] [--format text|json]
// Reads one local CSV. No network. This edge is the only place that reads the clock.
import { readFileSync, existsSync } from 'node:fs';
import { buildReport, renderText } from '../src/watch';
import { resolveCsv, todayUtc } from '../src/io';

const arg = (k: string) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : undefined; };
const csv = resolveCsv(arg('--csv'));
if (!existsSync(csv)) { console.error(`No CSV at ${csv}. Copy crew-app/data/my-data.example.csv to my-data.csv.`); process.exit(2); }
const report = buildReport(readFileSync(csv, 'utf8'), arg('--today') ?? todayUtc(), csv.split(/[\\/]/).pop());
console.log(arg('--format') === 'json' ? JSON.stringify(report, null, 2) : renderText(report));
