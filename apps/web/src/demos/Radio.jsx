'use client';
import * as React from 'react';
import { Radio } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 20,
      }}
    >
      <Radio name="r" defaultChecked>
        Monthly
      </Radio>
      <Radio name="r">Yearly</Radio>
    </div>
  );
}
