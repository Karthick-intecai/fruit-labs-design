#!/usr/bin/env node
// npx @fruit-labs/design init [--dry-run] [--no-install]
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const SITE = 'https://design.fruitlabs.online';
const [command, ...flags] = process.argv.slice(2);
const dry = flags.includes('--dry-run');
const cwd = process.cwd();
const read = (f) => readFileSync(join(cwd, f), 'utf8');
const has = (f) => existsSync(join(cwd, f));
const done = [];
const todo = [];
const write = (f, text, what) => {
  if (!dry) writeFileSync(join(cwd, f), text);
  done.push(`${what} (${f})`);
};

if (command !== 'init') {
  console.log('Usage: npx @fruit-labs/design init [--dry-run] [--no-install]');
  process.exit(command ? 1 : 0);
}
if (!has('package.json')) {
  console.error('No package.json here. Run this in your app folder.');
  process.exit(1);
}

const pkg = JSON.parse(read('package.json'));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };

// 1. Install the package
if (!deps['@fruit-labs/design']) {
  const lock = [['pnpm-lock.yaml', 'pnpm add'], ['yarn.lock', 'yarn add'], ['bun.lock', 'bun add'], ['bun.lockb', 'bun add']];
  const add = `${lock.find(([f]) => has(f))?.[1] ?? 'npm install'} @fruit-labs/design`;
  if (flags.includes('--no-install')) todo.push(`Run: ${add}`);
  else {
    if (!dry) execSync(add, { cwd, stdio: 'inherit' });
    done.push(`Installed with "${add}"`);
  }
}

// 2. Import the styles once
const entry = [
  'src/app/layout.tsx', 'app/layout.tsx', 'src/app/layout.jsx', 'app/layout.jsx',
  'src/pages/_app.tsx', 'pages/_app.tsx', 'src/main.tsx', 'src/main.jsx', 'src/index.tsx', 'src/index.jsx', 'src/main.ts', 'src/main.js',
].find(has);
const imports = "import '@fruit-labs/design/tokens.css';\nimport '@fruit-labs/design/styles.css';\n";
if (!entry) todo.push(`Add to your entry file:\n${imports}`);
else if (!read(entry).includes('@fruit-labs/design/styles.css')) {
  const source = read(entry);
  // Keep a leading 'use client' directive first.
  const directive = source.match(/^(['"])use (client|strict)\1;?\n/)?.[0] ?? '';
  write(entry, directive + imports + source.slice(directive.length), 'Imported the styles');
}

// 3. Rules for coding agents
const rules = `
## UI: Fruit Design
- Build UI with components from @fruit-labs/design and its CSS variables. Do not hand-build a component the library has.
- Docs for agents: ${SITE}/llms-full.txt, or the "fruit-design" MCP server. Never invent props.
- Check light, dark and a 375px width.
- Before UI work, compare the installed version with ${SITE}/api/version.json. If older, update to @latest, then build and check the screens. If something breaks, go back to the old version. Always tell the user what changed.
`;
const agents = has('AGENTS.md') ? read('AGENTS.md') : '';
if (!agents.includes('## UI: Fruit Design')) write('AGENTS.md', agents + rules, 'Added agent rules');

// 4. MCP server for the project
let mcp;
try {
  mcp = has('.mcp.json') ? JSON.parse(read('.mcp.json')) : {};
} catch {
  todo.push('.mcp.json is not valid JSON; add the fruit-design server yourself.');
}
if (mcp && !mcp.mcpServers?.['fruit-design']) {
  mcp.mcpServers = { ...mcp.mcpServers, 'fruit-design': { type: 'http', url: `${SITE}/mcp` } };
  write('.mcp.json', JSON.stringify(mcp, null, 2) + '\n', 'Added the MCP server');
}

console.log(`\n${dry ? 'Would do' : 'Done'}:\n${done.map((d) => `  - ${d}`).join('\n') || '  - Nothing: already set up'}`);
if (todo.length) console.log(`\nStill to do:\n${todo.map((d) => `  - ${d}`).join('\n')}`);
