import { describe, expect, it } from 'vitest';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

describe('reaper-mcp server (spawned over stdio)', () => {
  it('lists the 4 tools and answers the Friend loan question', async () => {
    const transport = new StdioClientTransport({
      command: process.execPath, args: ['node_modules/tsx/dist/cli.mjs', 'scripts/mcp/reaper-mcp.ts'], stderr: 'ignore',
    });
    const client = new Client({ name: 'test', version: '0' });
    await client.connect(transport);
    try {
      const { tools } = await client.listTools();
      expect(tools.map((t) => t.name).sort()).toEqual(['evaluate_debt', 'list_rules', 'rank_priorities', 'subscription_costs']);
      const res = (await client.callTool({
        name: 'evaluate_debt',
        arguments: { accrualDate: '2023-12-15', jurisdiction: 'IN-1963-ART19', today: '2026-12-25' },
      })) as { content: { text: string }[]; isError?: boolean };
      expect(res.isError).toBeFalsy();
      expect(JSON.parse(res.content[0]!.text).verdict).toBe('TIME_BARRED');
      const bad = (await client.callTool({ name: 'evaluate_debt', arguments: { accrualDate: 'nope', jurisdiction: 'x' } })) as { isError?: boolean };
      expect(bad.isError).toBe(true);
    } finally {
      await client.close();
    }
  }, 30000);
});
