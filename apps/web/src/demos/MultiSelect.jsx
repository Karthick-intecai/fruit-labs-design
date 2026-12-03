'use client';
import * as React from 'react';
import { MultiSelect } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 380,
        minHeight: 320,
      }}
    >
      <MultiSelect
        label="Labels"
        defaultOpen
        defaultValue={['bug', 'design']}
        options={[
          {
            value: 'bug',
            label: 'Bug',
          },
          {
            value: 'design',
            label: 'Design',
          },
          {
            value: 'docs',
            label: 'Docs',
          },
          {
            value: 'perf',
            label: 'Performance',
          },
          {
            value: 'sec',
            label: 'Security',
          },
        ]}
      />
    </div>
  );
}
