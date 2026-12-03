'use client';
import * as React from 'react';
import { RadioGroup } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 40,
        flexWrap: 'wrap',
      }}
    >
      <RadioGroup label="Text size" options={['Small', 'Medium', 'Large']} defaultValue="Medium" />
      <RadioGroup label="Plan" required options={['Free', 'Pro']} error="Choose a plan." />
    </div>
  );
}
