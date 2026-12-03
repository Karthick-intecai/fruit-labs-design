import type { Metadata } from 'next';
import { ThemeBuilder } from '@/components/ThemeBuilder';

export const metadata: Metadata = { title: 'Theme builder' };

export default function Themes() {
  return (
    <>
      <h1>Theme builder</h1>
      <p className="lead">Pick an accent, corner size and font, then copy the CSS into your app. Nothing leaves your browser.</p>
      <ThemeBuilder />
    </>
  );
}
