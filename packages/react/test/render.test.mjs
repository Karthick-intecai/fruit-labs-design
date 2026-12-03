// Server-renders every docs demo against the built package: catches broken imports between modules.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';
import React from 'react';
import { renderToString } from 'react-dom/server';

const here = fileURLToPath(new URL('.', import.meta.url));
const demos = join(here, '../../../apps/web/src/demos');
const out = mkdtempSync(join(here, '.tmp-'));

test('every demo renders', async () => {
  const names = readdirSync(demos).filter((f) => f.endsWith('.jsx'));
  assert.ok(names.length > 100);
  await esbuild.build({
    entryPoints: names.map((f) => join(demos, f)), outdir: out, bundle: true, format: 'esm', platform: 'node',
    jsx: 'automatic', external: ['react', 'react-dom'], alias: { '@fruit-labs/design': join(here, '../dist/index.js') },
    outExtension: { '.js': '.mjs' }, logLevel: 'error',
  });
  const failures = [];
  for (const f of names) {
    try {
      const mod = await import(pathToFileURL(join(out, f.replace('.jsx', '.mjs'))));
      renderToString(React.createElement(mod.default));
    } catch (e) { failures.push(`${f}: ${e.message}`); }
  }
  assert.deepEqual(failures, []);
});
