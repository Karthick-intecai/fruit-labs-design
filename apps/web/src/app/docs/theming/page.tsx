import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { Code } from '@/components/Code';

export const metadata: Metadata = { title: 'React theming with CSS variables and dark mode', description: 'Theme Fruit Design with CSS variables: light and dark mode, accent colour, radius and fonts.' };

export default function Theming() {
  return (
    <>
      <PageHead crumb="Docs" color="grape" title="Theming" lead={<>Every colour has a light and a dark value, held in CSS variables.</>} />
      <h2>Light and dark</h2>
      <p>Set <code>data-theme</code> on <code>html</code>. Without it, the tokens follow the operating system.</p>
      <Code>{`<html data-theme="dark">`}</Code>
      <h2>Your accent colour</h2>
      <p>Override the accent tokens. Check that <code>--accent-ink</code> has 4.5:1 contrast on <code>--surface</code>.</p>
      <Code>{`:root {
  --accent: #7A4DFF;
  --accent-ink: #6236E0;
  --accent-tint: rgba(122, 77, 255, 0.12);
}`}</Code>
      <p>For border radius, fonts and more, see <a href="/docs/custom-styles/">Custom styles</a>.</p>
      <h2>Tailwind CSS</h2>
      <Code>{`// tailwind.config.js
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)', surface: 'var(--surface)', label: 'var(--label)', 'label-2': 'var(--label-2)',
        separator: 'var(--separator)', accent: 'var(--accent)', 'accent-ink': 'var(--accent-ink)',
        success: 'var(--success)', warning: 'var(--warning)', danger: 'var(--danger)',
      },
      borderRadius: { xs: '6px', sm: '10px', md: '14px', lg: '22px', xl: '30px' },
      boxShadow: { card: 'var(--shadow-card)', float: 'var(--shadow-float)', modal: 'var(--shadow-modal)' },
    },
  },
};`}</Code>
    </>
  );
}
