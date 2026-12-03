'use client';
import * as React from 'react';
import { NumberInput } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        maxWidth: 520,
      }}
    >
      <NumberInput label="Budget" prefix="$" defaultValue={1200} step={100} min={0} />
      <NumberInput label="Seats" suffix="seats" defaultValue={5} min={1} max={50} />
    </div>
  );
}
