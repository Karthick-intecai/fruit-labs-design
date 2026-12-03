'use client';
import * as React from 'react';
import { TagInput } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 420,
        minHeight: 260,
      }}
    >
      <TagInput
        label="Skills"
        defaultValue={['React', 'Figma']}
        defaultQuery="Ty"
        defaultOpen
        suggestions={['TypeScript', 'Typography', 'Testing', 'Swift', 'Python']}
        max={8}
      />
    </div>
  );
}
