// Dev-only MCP server (stdio) for Kiro. The web app never imports this. Read-only, no network.
// Run: npm.cmd run mcp   (logs go to stderr only; stdout is the protocol channel)
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { debtShape, evaluateDebtTool, listRulesTool, rankPrioritiesTool, rankShape, subShape, subscriptionCostsTool } from './tools';

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

function wrap<A>(fn: (a: A) => unknown) {
  return async (args: A) => {
    try {
      return { content: [{ type: 'text' as const, text: JSON.stringify(fn(args), null, 2) }] };
    } catch (e) {
      const msg = e instanceof z.ZodError
        ? e.issues.map((i) => `${i.path.join('.') || 'input'}: ${i.message}`).join('; ')
        : (e as Error).message;
      return { isError: true, content: [{ type: 'text' as const, text: `Invalid input or failure: ${msg}` }] };
    }
  };
}

export function createServer(): McpServer {
  const server = new McpServer({ name: 'reaper-mcp', version: '0.1.0' });
  server.registerTool('evaluate_debt', {
    description: 'Time-bar verdict for one debt (ENFORCEABLE, TIME_BARRED, UNKNOWN) with expiry date, days remaining, rule label, sourceNote and paymentWarning. Uses the real limitation engine. Illustrative rules, not legal advice.',
    inputSchema: debtShape, annotations: READ_ONLY,
  }, wrap(evaluateDebtTool));
  server.registerTool('subscription_costs', {
    description: 'Annual cost, days until renewal and ghost opacity for one subscription, from the renewal engine.',
    inputSchema: subShape, annotations: READ_ONLY,
  }, wrap(subscriptionCostsTool));
  server.registerTool('rank_priorities', {
    description: 'Rank subscriptions and debts by lantern priority with a reason each. With no items given it ranks demo-data.csv.',
    inputSchema: rankShape, annotations: READ_ONLY,
  }, wrap(rankPrioritiesTool));
  server.registerTool('list_rules', {
    description: 'List all jurisdiction rules (id, years, restart flags, sourceNote). Check this before changing or relying on a rule.',
    inputSchema: {}, annotations: READ_ONLY,
  }, wrap(listRulesTool));
  return server;
}

await createServer().connect(new StdioServerTransport());
console.error('reaper-mcp ready (stdio, read-only)');
