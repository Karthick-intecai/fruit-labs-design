import type { Metadata } from 'next';
import Link from 'next/link';
import { components, groups } from '@/lib/site';

export const metadata: Metadata = { title: 'Components' };

export default function Components() {
  return (
    <>
      <h1>Components</h1>
      <p className="lead">{components.length} components. Press ⌘K or Ctrl+K to search.</p>
      {groups.map((g) => (
        <section key={g.group} id={g.group.toLowerCase()}>
          <h2>{g.group}</h2>
          <div className="cards">
            {g.items.map((c) => (
              <Link className="card" key={c.slug} href={`/components/${c.slug}/`}>
                <strong>{c.name}</strong>
                <p>{c.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
