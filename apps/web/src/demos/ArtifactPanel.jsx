'use client';
import * as React from 'react';
import { ArtifactPanel, CodeBlock, IconButton } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 560,
      }}
    >
      <ArtifactPanel
        title="landing-page.html"
        subtitle="Updated just now"
        icon="file"
        tabs={['Preview', 'Code']}
        tab="Code"
        actions={<IconButton icon="download" label="Download" size="sm" variant="plain" />}
      >
        <CodeBlock
          title="index.html"
          code={'<main class="hero">\n  <h1>Spring launch plan</h1>\n</main>'}
        />
      </ArtifactPanel>
    </div>
  );
}
