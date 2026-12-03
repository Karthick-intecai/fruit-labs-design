'use client';
import * as React from 'react';
import { Spinner } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        alignItems: 'center',
      }}
    >
      <Spinner />
      <Spinner size={32} />
    </div>
  );
}
