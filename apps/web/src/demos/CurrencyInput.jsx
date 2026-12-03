'use client';
import * as React from 'react';
import { CurrencyInput } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        maxWidth: 560,
      }}
    >
      <CurrencyInput label="Annual CTC" currency="INR" locale="en-IN" defaultValue={1200000} />
      <CurrencyInput label="Price" currency="USD" locale="en-US" decimals={2} defaultValue={49} />
    </div>
  );
}
