// Crew app MCP server (stdio, read-only, no network): one tool, weekly_report, over one local CSV.
// It sits beside scripts/mcp/reaper-mcp.ts, which stays the source of evaluate_debt / rank_priorities etc.
import { readFileSync } from 'node:fs';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { buildReport } from '../src/watch';
import { resolveCsv, todayUtc } from '../src/io';

const server = new McpServer({ name: 'reaper-watch', version: '0.1.0' });
server.registerTool('weekly_report', {
  description: 'Read the owner\'s local CSV (same columns as demo-data.csv) and return ranked items plus alerts: a debt limitation ending within 30 days, a subscription renewing within 3 days. Includes the not-legal-advice line. Read-only.',
  inputSchema: {
    csvPath: z.string().optional().describe('Path to a .csv. Default: REAPER_CSV, crew-app/data/my-data.csv, then demo-data.csv.'),
    today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('YYYY-MM-DD. Default: today (UTC).'),
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
}, async ({ csvPath, today }) => {
  try {
    const p = resolveCsv(csvPath);
    return { content: [{ type: 'text' as const, text: JSON.stringify(buildReport(readFileSync(p, 'utf8'), today ?? todayUtc(), p.split(/[\\/]/).pop()), null, 2) }] };
  } catch (e) {
    return { isError: true, content: [{ type: 'text' as const, text: `Could not build report: ${(e as Error).message}` }] };
  }
});
await server.connect(new StdioServerTransport());
console.error('reaper-watch ready (stdio, read-only)');
