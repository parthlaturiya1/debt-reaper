// Fails if any file under src/ui imports from src/engine/internal.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'src/ui';
const BAD = /from\s+['"][^'"]*engine\/internal|import\(\s*['"][^'"]*engine\/internal|require\(\s*['"][^'"]*engine\/internal/;

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const bad = existsSync(ROOT)
  ? walk(ROOT).filter((f) => /\.(tsx?|jsx?|mjs)$/.test(f) && BAD.test(readFileSync(f, 'utf8')))
  : [];
if (bad.length) {
  console.error('src/ui must not import from src/engine/internal:\n' + bad.join('\n'));
  process.exit(1);
}
console.log('check-ui-imports: ok');
