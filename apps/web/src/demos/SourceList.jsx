'use client';
import * as React from 'react';
import { SourceList } from '@fruit-labs/design';

export default function Demo() {
  return (
    <SourceList
      sources={[
        {
          title: 'Q3 earnings report',
          domain: 'company.com',
        },
        {
          title: 'Market overview 2026',
          domain: 'example.org',
        },
        {
          title: 'Internal wiki: pricing',
          domain: 'wiki',
        },
      ]}
    />
  );
}
