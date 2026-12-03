'use client';
import * as React from 'react';
import { ProgressRing } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
      }}
    >
      <ProgressRing value={68} label="Upload" />
      <ProgressRing value={25} size={32} strokeWidth={4} />
    </div>
  );
}
