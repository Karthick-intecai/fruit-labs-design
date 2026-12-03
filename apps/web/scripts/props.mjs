// Reads the real prop types and examples, and writes data the pages import.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const web = fileURLToPath(new URL('..', import.meta.url));
const lib = join(web, '../../packages/react/src');
const file = ts.createSourceFile('types.ts', readFileSync(join(lib, 'types.ts'), 'utf8'), ts.ScriptTarget.Latest, true);
const interfaces = new Map(file.statements.filter(ts.isInterfaceDeclaration).map((n) => [n.name.text, n]));
const components = JSON.parse(readFileSync(join(web, 'src/content/components.json'), 'utf8'));

const rows = (name) => {
  const node = interfaces.get(name);
  if (!node) return null;
  const inherits = node.heritageClauses?.flatMap((c) => c.types.map((t) => t.getText())) ?? [];
  return {
    inherits,
    props: node.members.filter(ts.isPropertySignature).map((m) => ({
      name: m.name.getText(),
      type: m.type.getText().replace(/\s+/g, ' '),
      required: !m.questionToken,
      note: (m.getSourceFile().text.slice(m.end).match(/^;?[ \t]*\/\/[ \t]*(.+)/)?.[1] ?? '').trim(),
    })),
  };
};
const alias = { Combobox: 'AutocompleteProps' };
const props = Object.fromEntries(components.map((c) => [c.name, rows(alias[c.name] ?? `${c.name}Props`)]).filter(([, v]) => v));

const examples = readdirSync(join(web, 'src/examples')).sort().map((f) => {
  const source = readFileSync(join(web, 'src/examples', f), 'utf8');
  const [name, n] = f.split('.');
  return { name, id: `${name}_${n}`, file: f, title: source.match(/\/\/ title: (.+)/)[1], source: source.replace(/^'use client';\n\/\/ title: .+\n/, '') };
});

mkdirSync(join(web, 'src/generated'), { recursive: true });
writeFileSync(join(web, 'src/generated/props.json'), JSON.stringify(props, null, 1));
writeFileSync(join(web, 'src/generated/examples.json'), JSON.stringify(examples.map(({ file, ...e }) => e), null, 1));
writeFileSync(join(web, 'src/generated/Example.tsx'), `'use client';
${examples.map((e) => `import ${e.id} from '@/examples/${e.file}';`).join('\n')}
import { Preview } from '@/components/Preview';

const all = { ${examples.map((e) => e.id).join(', ')} };

export function Example({ id }: { id: string }) {
  const C = all[id as keyof typeof all];
  return <Preview><C /></Preview>;
}
`);
console.log(`props for ${Object.keys(props).length}/${components.length} components, ${examples.length} extra examples`);
