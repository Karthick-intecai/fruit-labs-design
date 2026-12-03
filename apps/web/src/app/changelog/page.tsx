import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PageHead } from '@/components/PageHead';
import { REPO } from '@/lib/site';

export const metadata: Metadata = { title: 'Changelog', description: "Fruit Design releases and what changed in each version." };

const inline = (s: string) => s.split(/(`[^`]+`)/).map((p, i) => (p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code> : p));

export default function Changelog() {
  const blocks = readFileSync(join(process.cwd(), '../../CHANGELOG.md'), 'utf8').trim().split(/\n\n+/);
  return (
    <>
      {blocks.map((b) => {
        if (b.startsWith('# ')) return <PageHead key={b} crumb="Releases" color="tangerine" title={b.slice(2)} />;
        if (b.startsWith('## ')) return <h2 key={b}>{b.slice(3)}</h2>;
        if (b.startsWith('- ')) return <ul key={b}>{b.split(/\n(?=- )/).map((l) => <li key={l}>{inline(l.slice(2))}</li>)}</ul>;
        return <p key={b}>{inline(b)}</p>;
      })}
      <p>Found a bug? <a href={`${REPO}/issues/new?template=bug.md`}>Report it on GitHub</a>.</p>
    </>
  );
}
