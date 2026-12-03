import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { ThemeBuilder } from '@/components/ThemeBuilder';

export const metadata: Metadata = { title: 'Theme builder', description: "Pick an accent colour, corner size and font, preview it, and copy the CSS for your app." };

export default function Themes() {
  return (
    <>
      <PageHead crumb="Themes" color="cherry" title="Theme builder" lead={<>Pick an accent, corner size and font, then copy the CSS into your app. Nothing leaves your browser.</>} />
      <ThemeBuilder />
    </>
  );
}
