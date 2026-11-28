// F7: starts one vite server on 5188, runs the two screenshot scripts against it, stops it. Usage: node scripts/f7-shots.mjs
import { spawn, spawnSync } from 'node:child_process';
const BASE = 'http://127.0.0.1:5188';
const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5188', '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 4000));
try {
  for (const s of ['shots-f5.mjs', 'shots.mjs']) console.log(s, spawnSync(process.execPath, [`scripts/${s}`, BASE], { stdio: 'inherit' }).status);
} finally { srv.kill(); }
