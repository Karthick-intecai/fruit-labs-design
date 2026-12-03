'use client';
import * as React from 'react';
import { CopyButton } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontFamily: 'ui-monospace,monospace',
        fontSize: 14,
      }}
    >
      proj_8f2c91
      <CopyButton text="proj_8f2c91" />
    </div>
  );
}
