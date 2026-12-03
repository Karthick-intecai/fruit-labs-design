'use client';
import * as React from 'react';
import { Accordion } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 460,
      }}
    >
      <Accordion
        defaultValue={['0']}
        items={[
          {
            title: 'What’s included in the free plan?',
            content: 'Up to 3 projects and 5 collaborators.',
          },
          {
            title: 'Can I change plans later?',
            content: 'Yes, any time from Settings.',
          },
          {
            title: 'How do refunds work?',
            content: 'Contact support within 14 days.',
          },
        ]}
      />
    </div>
  );
}
