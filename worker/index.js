// Cloudflare Worker: serves the static site and answers MCP at /mcp (stateless Streamable HTTP).
import { handle } from '../packages/mcp/src/core.js';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version',
};
const json = (body, status = 200) => Response.json(body, { status, headers: cors });
const MAX_BODY = 64 * 1024;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.replace(/\/$/, '') !== '/mcp') return env.ASSETS.fetch(request);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return new Response('MCP endpoint: send POST', { status: 405, headers: { ...cors, Allow: 'POST, OPTIONS' } });

    const text = await request.text();
    if (text.length > MAX_BODY) return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Request too large' } }, 413);
    let msg;
    try { msg = JSON.parse(text); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400); }

    const load = async (path) => {
      const res = await env.ASSETS.fetch(new URL(`/api/${path}`, url));
      if (!res.ok) throw new Error(`Could not load ${path}`);
      return res.json();
    };
    const res = await handle(msg, load);
    return res ? json(res) : new Response(null, { status: 202, headers: cors });
  },
};
