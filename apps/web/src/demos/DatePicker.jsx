'use client';
import * as React from 'react';
import { DatePicker } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 320,
        minHeight: 420,
      }}
    >
      <DatePicker label="Date range" mode="range" />
    </div>
  );
}
