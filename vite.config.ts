import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// One build variable for the public address (GitHub Pages project site). Override with SITE_URL=... when building elsewhere.
const SITE_URL = (process.env.SITE_URL ?? 'https://parthlaturiya1.github.io/debt-reaper/').replace(/\/?$/, '/');

export default defineConfig({
  base: './', // relative, so the build also works under a GitHub Pages subpath (/debt-reaper/)
  plugins: [
    react(),
    // og:url, og:image and twitter:image must be absolute for crawlers. The page itself still loads everything relative, so local preview works.
    { name: 'site-url', transformIndexHtml: { order: 'pre', handler: (html: string) => html.replaceAll('__SITE_URL__', SITE_URL) } },
  ],
  // 20 s per test: jsdom + axe/userEvent tests pass in 1 to 3 s idle but passed 5 s only on a quiet machine. Same checks.
  test: { testTimeout: 20_000, globals: true, environment: 'node', include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.ts'] },
});
