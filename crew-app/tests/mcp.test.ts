import { describe, expect, it } from 'vitest';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';

// Starts the real stdio server, as Kiro Crew would, and calls it.
async function withServer<T>(file: string, fn: (c: Client) => Promise<T>): Promise<T> {
  const t = new StdioClientTransport({
    command: process.platform === 'win32' ? 'npx.cmd' : 'npx', args: ['tsx', file], stderr: 'ignore',
    env: { ...(process.env as Record<string, string>), REAPER_CSV: 'demo-data.csv' },
  });
  const c = new Client({ name: 'test', version: '0' });
  await c.connect(t);
  try { return await fn(c); } finally { await c.close(); }
}

describe('stdio servers', () => {
  it('weekly_report answers over MCP', async () => {
    const text = await withServer('crew-app/mcp/watch-mcp.ts', async (c) => {
      const tools = (await c.listTools()).tools.map((x) => x.name);
      expect(tools).toEqual(['weekly_report']);
      const r = await c.callTool({ name: 'weekly_report', arguments: { today: '2026-12-01' } });
      return ((r.content as { text: string }[])[0] as { text: string }).text;
    });
    const rep = JSON.parse(text);
    expect(rep.alerts).toHaveLength(2);
    expect(rep.disclaimer).toMatch(/Not legal advice/);
  }, 60000);
  it('the bundled servers run with plain node from another folder (what the installed app does)', async () => {
    const run = async (file: string, call: string, args: object) => {
      const t = new StdioClientTransport({ command: process.execPath, args: [resolve(file)], cwd: tmpdir(), stderr: 'ignore' });
      const c = new Client({ name: 'test', version: '0' });
      await c.connect(t);
      try { return (await c.callTool({ name: call, arguments: args })) as { isError?: boolean; content: { text: string }[] }; } finally { await c.close(); }
    };
    const w = await run('crew-app/mcp/dist/watch-mcp.mjs', 'weekly_report', { today: '2026-12-01' });
    expect(w.isError).toBeFalsy();
    expect(JSON.parse(w.content[0].text).alerts).toHaveLength(2);
    const r = await run('crew-app/mcp/dist/reaper-mcp.mjs', 'list_rules', {});
    expect(r.isError).toBeFalsy();
  }, 60000);
  it('the existing reaper-mcp still lists its four tools', async () => {
    const names = await withServer('scripts/mcp/reaper-mcp.ts', async (c) => (await c.listTools()).tools.map((x) => x.name).sort());
    expect(names).toEqual(['evaluate_debt', 'list_rules', 'rank_priorities', 'subscription_costs']);
  }, 60000);
});
