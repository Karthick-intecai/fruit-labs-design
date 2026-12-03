import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Code } from '@/components/Code';
import { TemplateView } from '@/components/TemplateView';
import templates from '@/content/templates.json';
import { SITE } from '@/lib/site';

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => templates.map((t) => ({ slug: t.slug }));
const find = async ({ params }: Params) => {
  const { slug } = await params;
  return templates.find((t) => t.slug === slug)!;
};

export async function generateMetadata(props: Params): Promise<Metadata> {
  const t = await find(props);
  return { title: `React ${t.title.toLowerCase()} template`, description: t.description };
}

export default async function TemplatePage(props: Params) {
  const t = await find(props);
  const source = readFileSync(join(process.cwd(), `src/templates/${t.slug}.jsx`), 'utf8').replace(/^'use client';\n/, '');
  return (
    <>
      <h1>{t.title}</h1>
      <p className="lead">{t.description}</p>
      <TemplateView slug={t.slug} />
      <h2>Install</h2>
      <Code>{`npx shadcn@latest add ${SITE}/r/template-${t.slug}.json`}</Code>
      <h2>Code</h2>
      <Code>{source.trim()}</Code>
    </>
  );
}
