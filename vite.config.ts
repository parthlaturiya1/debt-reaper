import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './', // relative, so the build also works under a GitHub Pages subpath (/debt-reaper/)
  plugins: [react()],
  test: { globals: true, environment: 'node', include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.ts'] },
});
