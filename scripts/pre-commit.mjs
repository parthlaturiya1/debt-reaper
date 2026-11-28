// Git pre-commit gate. Install once: node scripts/pre-commit.mjs --install
// Blocks the commit if engine tests fail, an axe check fails (when test:a11y exists), or src/ui imports src/engine/internal.
import { spawnSync } from 'node:child_process';
import { writeFileSync, chmodSync } from 'node:fs';

if (process.argv.includes('--install')) {
  writeFileSync('.git/hooks/pre-commit', '#!/bin/sh\nnode scripts/pre-commit.mjs\n');
  try { chmodSync('.git/hooks/pre-commit', 0o755); } catch {}
  console.log('installed .git/hooks/pre-commit');
  process.exit(0);
}

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const steps = [
  ['check:imports'],
  ['test:engine'],
  ['test:a11y', '--if-present'],
];
for (const s of steps) {
  const r = spawnSync(npm, ['run', ...s], { stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.status !== 0) {
    console.error(`pre-commit blocked: "npm run ${s.join(' ')}" failed`);
    process.exit(1);
  }
}
