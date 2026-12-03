import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PageHead } from '@/components/PageHead';

export const metadata: Metadata = { title: 'Name and logo policy', description: "How the Fruit, Fruit Design and Fruit Labs names and logos may be used." };

const inline = (s: string) =>
  s.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((p, i) =>
    p.startsWith('`') ? <code key={i}>{p.slice(1, -1)}</code> : p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p,
  );

// Renders the repository's TRADEMARK.md, so the policy lives in one place.
export default function Trademark() {
  const blocks = readFileSync(join(process.cwd(), '../../TRADEMARK.md'), 'utf8').trim().split(/\n\n+/);
  return (
    <>
      {blocks.map((b) => {
        if (b.startsWith('# ')) return <PageHead key={b} crumb="Policy" color="grape" title={b.slice(2)} />;
        if (b.startsWith('- ')) return <ul key={b}>{b.split(/\n(?=- )/).map((l) => <li key={l}>{inline(l.slice(2))}</li>)}</ul>;
        return <p key={b}>{inline(b)}</p>;
      })}
    </>
  );
}
