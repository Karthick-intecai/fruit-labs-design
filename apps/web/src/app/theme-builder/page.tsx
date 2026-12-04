import type { Metadata } from 'next';
import { CopyPrompt } from '@/components/CopyPrompt';
import { Berries } from '@/components/PageHead';
import { StudioBuilder } from '@/components/StudioBuilder';
import './builder.css';

export const metadata: Metadata = { title: 'Theme builder studio', description: 'Design themes, layouts, colours and fonts for your app, then copy the tokens or an AI prompt that builds it.' };

export default function ThemeBuilderPage() {
  return (
    <>
      <StudioBuilder />
      <div className="cta on-cherry">
        <Berries className="crop" />
        <h2>Build it with Fruit Design</h2>
        <p>Free and open source. Paste one prompt and your coding agent sets everything up.</p>
        <div className="actions tb-start"><CopyPrompt /></div>
      </div>
    </>
  );
}
