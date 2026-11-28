import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

// Own config: the repo's vitest config only includes src/** and tests/**. Run from the repo root:
//   npx.cmd vitest run --config crew-app/vitest.config.ts
export default defineConfig({
  root: fileURLToPath(new URL('..', import.meta.url)),
  test: { globals: true, environment: 'node', include: ['crew-app/tests/**/*.test.ts'] },
});
