import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/PageHead';
import { Thumb } from '@/components/Thumb';
import templates from '@/content/templates.json';

export const metadata: Metadata = { title: 'Free React templates: dashboard, AI chat, pricing', description: 'Free React page templates for dashboards, AI chat, sign-in, settings, pricing and onboarding.' };

export default function Templates() {
  return (
    <>
      <PageHead crumb="Library" color="tangerine" title="Templates" lead="Whole screens, ready to use. Copy one and make it yours." />
      <div className="cards wide">
        {templates.map((t) => (
          <Link className="card" key={t.slug} href={`/templates/${t.slug}/`}>
            <Thumb slug={t.slug} />
            <strong>{t.title}</strong>
            <p>{t.description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
