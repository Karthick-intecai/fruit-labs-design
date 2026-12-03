'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SegmentedControl } from '@fruit-labs/design';
import { Preview } from './Preview';
import { templates } from '@/templates';
import meta from '@/content/templates.json';

export function Examples() {
  const [slug, setSlug] = useState('dashboard');
  const current = meta.find((m) => m.slug === slug)!;
  const Screen = templates[slug];
  return (
    <div className="examples">
      <SegmentedControl
        label="Example screen"
        value={slug}
        onChange={(v: string) => setSlug(v)}
        options={meta.slice(0, 4).map((m) => ({ value: m.slug, label: m.title }))}
      />
      <div className="screen">
        <Preview><Screen key={slug} /></Preview>
      </div>
      <p>
        Built with {current.uses}. <Link href={`/templates/${slug}/`}>Get the code</Link>
      </p>
    </div>
  );
}
