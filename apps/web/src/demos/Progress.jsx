'use client';
import * as React from 'react';
import { Progress } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        maxWidth: 420,
      }}
    >
      <Progress value={45} label="Downloading 2.1 of 4.6 GB" showValue />
      <Progress label="Preparing…" />
    </div>
  );
}
