'use client';
import * as React from 'react';
import { TokenMeter } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 280,
      }}
    >
      <TokenMeter used={150000} limit={200000} label="Context" />
    </div>
  );
}
