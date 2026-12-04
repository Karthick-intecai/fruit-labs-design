// Writes the static machine-readable files: shadcn registry (/r), MCP data (/api), llms.txt, sitemap.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = fileURLToPath(new URL('..', import.meta.url));
const lib = join(web, '../../packages/react');
const SITE = 'https://design.fruitlabs.online';
const read = (p) => readFileSync(p, 'utf8');
const components = JSON.parse(read(join(web, 'src/content/components.json')));
const pub = join(web, 'public');
for (const d of ['r', 'api']) {
  rmSync(join(pub, d), { recursive: true, force: true });
  mkdirSync(join(pub, d), { recursive: true });
}
mkdirSync(join(pub, 'api/components'), { recursive: true });
const write = (p, data) => writeFileSync(join(pub, p), typeof data === 'string' ? data : JSON.stringify(data, null, 2));

// export name -> source module, from the package's index.js
const moduleOf = {};
for (const [, names, mod] of read(join(lib, 'src/index.ts')).matchAll(/export \{ (.+?) \} from '\.\/(.+?)';/g))
  for (const n of names.split(', ')) moduleOf[n.split(' as ').pop()] = mod;

const deps = (mod, seen = new Set()) => {
  if (seen.has(mod)) return seen;
  seen.add(mod);
  for (const [, d] of read(join(lib, `src/${mod}.ts`)).matchAll(/from '\.\/([\w-]+)'/g)) deps(d, seen);
  return seen;
};
const file = (path, target, header = '') => ({ path: target, target, type: 'registry:file', content: header + read(path) });
const item = (name, title, description, extra) => ({
  $schema: 'https://ui.shadcn.com/schema/registry-item.json', name, type: 'registry:component', title, description, ...extra,
});

const styles = item('styles', 'Fruit Design styles', 'Tokens and component CSS.', {
  files: [
    file(join(lib, '../tokens/tokens.css'), 'components/fruit/tokens.css'),
    file(join(lib, 'styles/fruit.css'), 'components/fruit/fruit.css'),
  ],
});
write('r/styles.json', styles);
const index = [styles];

const moduleFiles = (mods) => mods.map((m) => file(join(lib, `src/${m}.ts`), `components/fruit/${m}.ts`, m === 'types' ? '' : '// @ts-nocheck\n'));
const allModules = [...new Set(Object.values(moduleOf).flatMap((m) => [...deps(m)]))];
const all = item('all', 'Fruit Design', 'Every component, with styles and types.', {
  files: [
    ...moduleFiles(allModules),
    file(join(lib, 'src/index.ts'), 'components/fruit/index.ts', '// @ts-nocheck\n'),
    ...styles.files,
  ],
});
write('r/all.json', all);
index.push(all);

const missing = [];
for (const c of components) {
  const mod = moduleOf[c.name];
  if (!mod) { missing.push(c.name); continue; }
  const it = item(c.slug, c.name, c.description, { files: [...moduleFiles([...deps(mod)]), ...styles.files] });
  write(`r/${c.slug}.json`, it);
  index.push(it);
}
if (missing.length) throw new Error(`No export for: ${missing.join(', ')}`);
const templates = JSON.parse(read(join(web, 'src/content/templates.json')));
for (const t of templates) {
  const target = `components/templates/${t.slug}.jsx`;
  const it = { ...item(`template-${t.slug}`, `${t.title} template`, t.description, {
    dependencies: ['@fruit-labs/design'],
    files: [{ path: target, target, type: 'registry:file', content: read(join(web, `src/templates/${t.slug}.jsx`)) }],
  }), type: 'registry:block' };
  write(`r/${it.name}.json`, it);
  index.push(it);
}
write('r/registry.json', {
  $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'fruit-design', homepage: SITE,
  items: index.map(({ files, $schema, ...i }) => ({ ...i, files: files.map(({ content, ...f }) => f) })),
});

const code = (name) => read(join(web, `src/demos/${name}.jsx`)).replace(/^'use client';\n/, '');
const propsData = JSON.parse(read(join(web, 'src/generated/props.json')));
const examplesData = JSON.parse(read(join(web, 'src/generated/examples.json')));
const propsText = (name) => propsData[name]?.props.map((p) => `${p.name}${p.required ? '' : '?'}: ${p.type};${p.note ? ` // ${p.note}` : ''}`).join('\n');
const doc = (c) => [
  `# ${c.name}`, c.description,
  c.guidelines && `## Guidelines\n\n${c.guidelines}`,
  propsText(c.name) && `## Props\n\n\`\`\`ts\n${propsText(c.name)}\n\`\`\``,
  `## Example\n\n\`\`\`jsx\n${code(c.name)}\`\`\``,
  ...examplesData.filter((e) => e.name === c.name).map((e) => `## ${e.title}\n\n\`\`\`jsx\n${e.source}\`\`\``),
  `## Install\n\n\`\`\`bash\nnpx shadcn@latest add ${SITE}/r/${c.slug}.json\n\`\`\``,
].filter(Boolean).join('\n\n');

write('api/components.json', components.map(({ name, slug, group, description }) => ({ name, slug, group, description })));
for (const c of components)
  write(`api/components/${c.slug}.json`, { name: c.name, slug: c.slug, group: c.group, doc: doc(c) });
const { version } = JSON.parse(read(join(lib, 'package.json')));
write('api/version.json', { version, changelog: read(join(lib, '../../CHANGELOG.md')) });
write('api/tokens.json', read(join(lib, '../tokens/tokens.json')));
const customStyles = read(join(web, 'src/content/custom-styles.md'));
write('api/custom-styles.json', { guide: customStyles });
write('api/guide.json', { guide: read(join(web, 'src/content/guide.md')) });

// Token files for mobile apps, generated from the same tokens.json as the web CSS.
const tokens = JSON.parse(read(join(lib, '../tokens/tokens.json')));
const camel = (n) => n.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const px = (v) => parseFloat(v);
const toArgb = (v) => {
  let m = v.match(/^#([0-9a-f]{6})$/i);
  if (m) return `0xFF${m[1].toUpperCase()}`;
  m = v.match(/^rgba?\(([^)]+)\)$/);
  if (!m) throw new Error(`Unsupported colour: ${v}`);
  const [r, g, b, a = 1] = m[1].split(',').map(Number);
  return `0x${[Math.round(a * 255), r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
};
const colour = (t, theme) => (typeof t.value === 'string' ? t.value : t.value[theme]);
const colours = tokens.color.tokens;
// Some colours are aliases such as var(--accent): follow them.
const resolve = (v, theme) => {
  const m = v.match(/^var\(--([\w-]+)\)$/);
  return m ? resolve(colour(colours.find((c) => c.name === m[1]), theme), theme) : v;
};
const sizes = [...tokens.spacing.tokens, ...tokens.radius.tokens].map((t) => [camel(t.name), px(t.value)]);
const header = '// Fruit Design tokens. Generated from tokens.json; do not edit.';
mkdirSync(join(pub, 'tokens'), { recursive: true });
const palette = (theme) => colours.map((t) => [camel(t.name), resolve(colour(t, theme), theme)]);
write('tokens/fruit-tokens.ts', [header,
  ...['light', 'dark'].map((th) => `export const ${th} = {\n${palette(th).map(([n, v]) => `  ${n}: '${v}',`).join('\n')}\n} as const;`),
  `export const size = {\n${sizes.map(([n, v]) => `  ${n}: ${v},`).join('\n')}\n} as const;`, ''].join('\n\n'));
write('tokens/fruit_tokens.dart', [header, "import 'dart:ui';",
  `class FruitColors {\n  const FruitColors({\n${colours.map((t) => `    required this.${camel(t.name)},`).join('\n')}\n  });\n\n${colours.map((t) => `  final Color ${camel(t.name)};`).join('\n')}\n\n${['light', 'dark'].map((th) => `  static const ${th} = FruitColors(\n${palette(th).map(([n, v]) => `    ${n}: Color(${toArgb(v)}),`).join('\n')}\n  );`).join('\n\n')}\n}`,
  `abstract final class FruitSize {\n${sizes.map(([n, v]) => `  static const double ${n} = ${v};`).join('\n')}\n}`, ''].join('\n\n'));
write('tokens/tokens.json', tokens);

write('llms.txt', `# Fruit Design\n\n> Calm, glassy, rounded React components and CSS, light and dark. MIT.\n\n- [Install and rules](${SITE}/llms-full.txt)\n\n## Components\n\n${components.map((c) => `- [${c.name}](${SITE}/api/components/${c.slug}.json): ${c.description}`).join('\n')}\n`);
write('llms-full.txt', [read(join(web, 'src/content/guide.md')), customStyles, ...components.map(doc)].join('\n\n---\n\n'));

const pages = ['', 'components', ...['installation', 'theming', 'custom-styles', 'foundations', 'forms', 'agents', 'mcp', 'mobile', 'i18n'].map((p) => `docs/${p}`), ...components.map((c) => `components/${c.slug}`), 'trademark', 'changelog', 'templates', 'themes', 'theme-builder', ...JSON.parse(read(join(web, 'src/content/templates.json'))).map((t) => `templates/${t.slug}`)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${SITE}/${p}${p ? '/' : ''}</loc></url>`).join('')}</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`generated registry (${index.length}), api (${components.length}), llms.txt, sitemap`);
