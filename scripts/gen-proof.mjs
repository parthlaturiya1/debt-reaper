// Proof facts for the tour end card, read from the latest reports in docs/verification. Never typed by hand.
// Usage: node scripts/gen-proof.mjs  (runs before every build; writes src/app/proof.generated.json)
// Reads, newest first (fN-report.md, fN-fps.json with the highest N that has the row):
//   "| vitest | ... 264 tests passed"   "| Playwright | 21 of 21 passed"   "| foreign requests | 0 |"   fps row "whole tour" on desktop.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const num = (name) => Number(/^[a-z]+(\d+)-/.exec(name)?.[1] ?? -1);
const newest = (dir, re) => readdirSync(dir).filter((n) => re.test(n)).sort((a, b) => num(b) - num(a));

export function readProof(root = ROOT) {
  const dir = join(root, 'docs', 'verification');
  const find = (files, pick) => {
    for (const f of files) { const v = pick(readFileSync(join(dir, f), 'utf8')); if (v !== null && v !== undefined) return { v, from: f }; }
    throw new Error('gen-proof: no report has the row');
  };
  const reports = newest(dir, /^f\d+-report\.md$/);
  const unit = find(reports, (t) => /\|\s*vitest\s*\|[^\n]*?(\d+) tests? passed/.exec(t)?.[1] ?? null);
  const e2e = find(reports, (t) => { const m = /\|\s*Playwright\s*\|\s*(\d+) of (\d+) passed/.exec(t); return m && m[1] === m[2] ? m[1] : null; });
  const foreign = find(reports, (t) => /\|\s*foreign requests\s*\|\s*(\d+)\s*\|/.exec(t)?.[1] ?? null);
  const fps = find(newest(dir, /^f\d+-fps\.json$/), (t) => JSON.parse(t).results?.find((r) => /^desktop/.test(r.view) && /whole tour/.test(r.label))?.fps ?? null);
  return {
    facts: [
      `${unit.v} unit tests and ${e2e.v} browser tests pass`,
      foreign.v === '0' ? '0 requests to other sites (e2e CSP test)' : `${foreign.v} requests to other sites`,
      `${fps.v} fps over the whole tour (software rendering)`,
    ],
    sources: { unit: unit.from, e2e: e2e.from, foreign: foreign.from, fps: fps.from },
  };
}

/** One source for the README: counts, fps and the newest Lighthouse run (docs/verification/fN-lighthouse*.json, or the newest one of any name). */
export function readProofJson(root = ROOT) {
  const dir = join(root, 'docs', 'verification');
  const { sources } = readProof(root);
  const fpsFile = JSON.parse(readFileSync(join(dir, sources.fps), 'utf8'));
  const lhFiles = readdirSync(dir).filter((n) => /lighthouse.*\.json$/.test(n)).sort((a, b) => num(b) - num(a) || b.localeCompare(a));
  const lh = lhFiles.length ? JSON.parse(readFileSync(join(dir, lhFiles[0]), 'utf8')) : null;
  const cat = (k) => (lh?.categories?.[k]?.score != null ? Math.round(lh.categories[k].score * 100) : null);
  const aud = (k) => lh?.audits?.[k]?.numericValue ?? null;
  const fpsOf = (re) => fpsFile.results?.find((r) => re.test(r.view) && /whole tour/.test(r.label))?.fps ?? null;
  return {
    unitTests: Number(/(\d+) unit/.exec(readProof(root).facts[0])?.[1]),
    browserTests: Number(/(\d+) browser/.exec(readProof(root).facts[0])?.[1]),
    foreignRequests: Number(/^(\d+)/.exec(readProof(root).facts[1])?.[1] ?? 0),
    fpsWholeTour: { desktop: fpsOf(/^desktop/), phone: fpsOf(/^phone/), machineCpuBusyPct: fpsFile.machineCpuBusyDuringRunPct ?? null },
    lighthouse: lh && { file: lhFiles[0], performance: cat('performance'), accessibility: cat('accessibility'), bestPractices: cat('best-practices'), seo: cat('seo'), tbtMs: aud('total-blocking-time') && Math.round(aud('total-blocking-time')), lcpMs: aud('largest-contentful-paint') && Math.round(aud('largest-contentful-paint')), cls: aud('cumulative-layout-shift') },
    sources: { ...sources, lighthouse: lhFiles[0] ?? null },
  };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  writeFileSync(join(ROOT, 'src', 'app', 'proof.generated.json'), JSON.stringify(readProof(), null, 2) + '\n');
  writeFileSync(join(ROOT, 'docs', 'verification', 'proof.json'), JSON.stringify(readProofJson(), null, 2) + '\n');
  console.log('proof.generated.json and docs/verification/proof.json written');
}
