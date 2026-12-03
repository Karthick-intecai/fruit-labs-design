'use client';
import * as React from 'react';
import { Reasoning } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        maxWidth: 560,
      }}
    >
      <Reasoning thinking />
      <Reasoning duration="8s" defaultOpen>
        The user wants three bullets. The report has four sections; merge cost and margin.
      </Reasoning>
    </div>
  );
}
