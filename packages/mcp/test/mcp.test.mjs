// Drives the stdio server with the official MCP client against the built site data.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));

test('official client can use every tool', async () => {
  const client = new Client({ name: 'test', version: '1' });
  await client.connect(new StdioClientTransport({
    command: process.execPath, args: [at('../bin/fruit-design-mcp.js')],
    env: { FRUIT_DESIGN_URL: at('../../../apps/web/public/api') },
  }));
  const run = async (name, args = {}) => (await client.callTool({ name, arguments: args }));
  assert.equal((await client.listTools()).tools.length, 7);
  assert.match((await run('search_components', { query: 'date' })).content[0].text, /DatePicker/);
  assert.match((await run('get_component', { name: 'date-picker' })).content[0].text, /npx shadcn/);
  assert.match((await run('list_components', { group: 'forms' })).content[0].text, /TextField/);
  assert.match((await run('get_guide')).content[0].text, /Rules for coding agents/);
  assert.match((await run('get_custom_styles')).content[0].text, /--radius-lg/);
  assert.match((await run('get_tokens')).content[0].text, /accent/);
  assert.equal((await run('get_component', { name: '../../package' })).isError, true);
  assert.match((await run('get_changelog')).content[0].text, /Latest version: \d+\.\d+\.\d+/);
  await client.close();
});
