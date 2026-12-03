'use client';
import * as React from 'react';
import { Stepper } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 20,
      }}
    >
      <Stepper label="Quantity" defaultValue={2} min={0} showValue />
      <Stepper label="Zoom" />
    </div>
  );
}
