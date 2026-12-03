'use client';
import * as React from 'react';
import { ScrollArea, Timeline } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 320,
      }}
    >
      <ScrollArea maxHeight={130} label="Changelog">
        <Timeline
          items={[
            {
              title: 'v0.3.0',
              description: 'Autocomplete, tags, forms',
            },
            {
              title: 'v0.2.0',
              description: 'DM Sans',
            },
            {
              title: 'v0.1.0',
              description: 'Initial release',
            },
            {
              title: 'v0.0.1',
              description: 'Canvas',
            },
          ]}
        />
      </ScrollArea>
    </div>
  );
}
