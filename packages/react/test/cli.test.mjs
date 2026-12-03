import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const bin = fileURLToPath(new URL('../bin/fruit-design.mjs', import.meta.url));

test('init sets up a project once, and keeps what was there', () => {
  const dir = mkdtempSync(join(tmpdir(), 'fd-'));
  mkdirSync(join(dir, 'src'));
  writeFileSync(join(dir, 'package.json'), '{}');
  writeFileSync(join(dir, 'src/main.tsx'), "'use client';\nconsole.log(1);\n");
  writeFileSync(join(dir, 'AGENTS.md'), '# Mine\n');
  writeFileSync(join(dir, '.mcp.json'), '{"mcpServers":{"other":{"url":"x"}}}');
  const run = (...f) => execFileSync(process.execPath, [bin, 'init', '--no-install', ...f], { cwd: dir, encoding: 'utf8' });
  const file = (f) => readFileSync(join(dir, f), 'utf8');

  run('--dry-run');
  assert.equal(file('AGENTS.md'), '# Mine\n');
  run();
  assert.match(file('src/main.tsx'), /^'use client';\nimport '@fruit-labs\/design\/tokens.css';/);
  assert.match(file('AGENTS.md'), /^# Mine\n[\s\S]*## UI: Fruit Design/);
  assert.deepEqual(Object.keys(JSON.parse(file('.mcp.json')).mcpServers), ['other', 'fruit-design']);
  const before = file('src/main.tsx') + file('AGENTS.md');
  assert.match(run(), /already set up/);
  assert.equal(file('src/main.tsx') + file('AGENTS.md'), before);
  assert.ok(existsSync(join(dir, '.mcp.json')));
});
