import type { Metadata } from 'next';
import Link from 'next/link';
import templates from '@/content/templates.json';

export const metadata: Metadata = { title: 'Templates' };

export default function Templates() {
  return (
    <>
      <h1>Templates</h1>
      <p className="lead">Whole screens built from the library. Copy one and change it.</p>
      <div className="cards">
        {templates.map((t) => (
          <Link className="card" key={t.slug} href={`/templates/${t.slug}/`}>
            <strong>{t.title}</strong>
            <p>{t.description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
