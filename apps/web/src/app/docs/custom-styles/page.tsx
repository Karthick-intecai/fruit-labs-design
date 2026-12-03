import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Button } from '@fruit-labs/design';
import { Code } from '@/components/Code';
import { PageHead } from '@/components/PageHead';

export const metadata: Metadata = { title: 'Custom styles', description: 'Change the border radius, colours, fonts and shadows of Fruit Design with CSS variables.' };

const inline = (s: string) =>
  s.split(/(`[^`]+`|https:\/\/\S+)/).map((p, i) =>
    p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code> : p.startsWith('https://') ? <a key={i} href={p}>{p}</a> : p,
  );

// The same file is sent to agents by the MCP server, so the two never disagree.
export default function CustomStyles() {
  const text = readFileSync(join(process.cwd(), 'src/content/custom-styles.md'), 'utf8');
  const [, lead, ...rest] = text.trim().match(/```[\s\S]*?```|[^\n](?:.|\n(?!\n))*/g)!;
  return (
    <>
      <PageHead crumb="Docs" title="Custom styles" lead={inline(lead)} />
      <p><Button href="/themes/">Open the theme builder</Button></p>
      {rest.map((b, i) => {
        if (b.startsWith('## ')) return <h2 key={i}>{b.slice(3)}</h2>;
        if (b.startsWith('```')) return <Code key={i}>{b.replace(/^```\w*\n|\n```$/g, '')}</Code>;
        if (b.startsWith('- ')) return <ul key={i}>{b.split('\n').map((l) => <li key={l}>{inline(l.slice(2))}</li>)}</ul>;
        return <p key={i}>{inline(b)}</p>;
      })}
    </>
  );
}
