'use client';
import * as React from 'react';
import { ModelPicker } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        minHeight: 200,
      }}
    >
      <ModelPicker options={['Fast', 'Balanced', 'Deep']} defaultValue="Fast" />
    </div>
  );
}
