import type { Metadata } from 'next';
import { ComponentList } from '@/components/ComponentList';
import { PageHead } from '@/components/PageHead';
import { components } from '@/lib/site';

export const metadata: Metadata = { title: 'Components', description: "Browse every Fruit Design React component: forms, charts, overlays, navigation, chat and AI agent UI." };

export default function Components() {
  return (
    <>
      <PageHead crumb="Library" color="cherry" title="Components" lead={`${components.length} ready-made pieces. Pick one to see it work and copy its code.`} />
      <ComponentList />
    </>
  );
}
