'use client';
import * as React from 'react';
import { Calendar } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Calendar
      mode="range"
      defaultValue={{
        start: new Date(2026, 11, 8),
        end: new Date(2026, 11, 12),
      }}
      value={undefined}
    />
  );
}
