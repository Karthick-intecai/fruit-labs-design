#!/usr/bin/env node
// Local (stdio) MCP server. Reads the same JSON the website publishes.
import { createInterface } from 'node:readline';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { handle } from '../src/core.js';

const base = process.env.FRUIT_DESIGN_URL ?? 'https://design.fruitlabs.online/api/';
const load = async (path) => {
  if (!/^https?:/.test(base)) return JSON.parse(await readFile(join(base, path), 'utf8'));
  const res = await fetch(new URL(path, base));
  if (!res.ok) throw new Error(`Could not load ${path}: HTTP ${res.status}`);
  return res.json();
};

createInterface({ input: process.stdin }).on('line', async (text) => {
  if (!text.trim()) return;
  let res;
  try {
    res = await handle(JSON.parse(text), load);
  } catch {
    res = { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } };
  }
  if (res) process.stdout.write(`${JSON.stringify(res)}\n`);
});
