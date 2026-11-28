// Bundles the two MCP servers (and every import they need) into single files, so the installed
// app does not need the rest of the repo or node_modules. Run from the repo root:
//   node crew-app/scripts/build-mcp.mjs
import { build } from 'esbuild';
import { copyFileSync } from 'node:fs';

// reaper-mcp reads '../../demo-data.csv' beside its own file; from mcp/dist that is crew-app/demo-data.csv.
copyFileSync('demo-data.csv', 'crew-app/demo-data.csv');

for (const [entry, out] of [['scripts/mcp/reaper-mcp.ts', 'reaper-mcp'], ['crew-app/mcp/watch-mcp.ts', 'watch-mcp']]) {
  await build({
    entryPoints: [entry], outfile: `crew-app/mcp/dist/${out}.mjs`, bundle: true, platform: 'node', format: 'esm',
    target: 'node18', legalComments: 'none',
    // Some bundled packages use require(); give the ESM file one.
    banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
  });
  console.log('built', out);
}
