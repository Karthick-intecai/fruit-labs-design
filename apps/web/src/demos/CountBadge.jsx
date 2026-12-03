'use client';
import * as React from 'react';
import { CountBadge } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
      }}
    >
      <CountBadge count={3} />
      <CountBadge count={120} />
    </div>
  );
}
