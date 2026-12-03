import * as esbuild from 'esbuild';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');

// Type check, and write the declarations from the source.
execFileSync(process.execPath, [createRequire(import.meta.url).resolve('typescript/bin/tsc'), '-p', '.'], { stdio: 'inherit' });
writeFileSync('dist/index.d.ts', "export * from './types/index.js';\n");

await esbuild.build({
  entryPoints: ['src/index.ts'], bundle: true, format: 'esm', outfile: 'dist/index.js',
  external: ['react', 'react-dom'], target: 'es2020', banner: { js: "'use client';" }, logLevel: 'warning',
});

// <script> build: React comes from the page as window.React.
const globalReact = {
  name: 'global-react',
  setup(b) {
    b.onResolve({ filter: /^react$/ }, () => ({ path: 'react', namespace: 'g' }));
    b.onLoad({ filter: /.*/, namespace: 'g' }, () => ({ contents: 'module.exports = window.React', loader: 'js' }));
  },
};
await esbuild.build({
  entryPoints: ['src/index.ts'], bundle: true, format: 'iife', globalName: 'FruitDesign',
  outfile: 'dist/fruit-design.umd.js', plugins: [globalReact], target: 'es2020', logLevel: 'warning',
});

copyFileSync('src/types.ts', 'dist/types/types.d.ts');
// Node-style module resolution needs file extensions in declaration imports.
for (const f of readdirSync('dist/types')) {
  const p = `dist/types/${f}`;
  writeFileSync(p, readFileSync(p, 'utf8').replace(/(from |import\()(['"])(\.\/[\w-]+)\2/g, '$1$2$3.js$2'));
}
copyFileSync('styles/fruit.css', 'dist/fruit.css');
copyFileSync('../tokens/tokens.css', 'dist/tokens.css');
copyFileSync('../tokens/tokens.json', 'dist/tokens.json');
