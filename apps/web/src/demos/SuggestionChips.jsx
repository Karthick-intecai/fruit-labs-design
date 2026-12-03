'use client';
import * as React from 'react';
import { SuggestionChips } from '@fruit-labs/design';

export default function Demo() {
  return (
    <SuggestionChips
      items={[
        {
          label: 'Summarize a document',
          icon: 'file',
        },
        {
          label: 'Draft an email',
          icon: 'mail',
        },
        {
          label: 'Analyze a spreadsheet',
          icon: 'chart',
        },
      ]}
    />
  );
}
