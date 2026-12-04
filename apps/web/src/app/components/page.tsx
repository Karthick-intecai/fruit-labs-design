import type { Metadata } from 'next';
import { ComponentList } from '@/components/ComponentList';
import { PageHead } from '@/components/PageHead';
import { components } from '@/lib/site';

export const metadata: Metadata = { title: 'React components: forms, charts, chat and agent UI', description: 'Browse accessible React components for forms, charts, overlays, navigation, AI chat and agent interfaces.' };

export default function Components() {
  return (
    <>
      <PageHead crumb="Library" color="cherry" title="Components" lead={`${components.length} ready-made pieces. Pick one to see it work and copy its code.`} />
      <ComponentList />
    </>
  );
}
