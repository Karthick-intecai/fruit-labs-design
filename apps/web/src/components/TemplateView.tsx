'use client';
import { Preview } from './Preview';
import { templates } from '@/templates';

export function TemplateView({ slug }: { slug: string }) {
  const Screen = templates[slug];
  return <div className="template"><Preview><Screen /></Preview></div>;
}
