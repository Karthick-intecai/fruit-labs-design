'use client';
import * as React from 'react';
import { Slider } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 30,
        maxWidth: 420,
        paddingTop: 24,
      }}
    >
      <Slider label="Volume" defaultValue={62} iconStart="minus" iconEnd="plus" />
      <Slider
        label="Price"
        defaultValue={[200, 800]}
        min={0}
        max={1000}
        step={50}
        showValue
        format={(v) => '$' + v}
      />
    </div>
  );
}
