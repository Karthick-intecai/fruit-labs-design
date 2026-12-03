import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import { Code } from '@/components/Code';
import { PageHead } from '@/components/PageHead';
import { ViewTabs } from '@/components/ViewTabs';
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
      <PageHead color="tangerine" crumb={<Link href="/templates/">Templates</Link>} title={t.title} lead={t.description} />
      <h2 className="fd-sr" id="example">Example</h2>
      <ViewTabs name={t.title} preview={<TemplateView slug={t.slug} />} code={<Code>{source.trim()}</Code>} />
      <h2>Install</h2>
      <Code>{`npx shadcn@latest add ${SITE}/r/template-${t.slug}.json`}</Code>
      <h2>Made with</h2>
      <p>{t.uses}</p>
    </>
  );
}
