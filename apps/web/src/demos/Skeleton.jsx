'use client';
import * as React from 'react';
import { Skeleton } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      aria-busy="true"
      style={{
        display: 'flex',
        gap: 12,
        alignItems: 'center',
        maxWidth: 380,
      }}
    >
      <Skeleton width={40} height={40} circle />
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <Skeleton width="60%" />
        <Skeleton width="90%" height={10} />
      </div>
    </div>
  );
}
