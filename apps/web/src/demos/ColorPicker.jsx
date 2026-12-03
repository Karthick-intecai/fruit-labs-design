'use client';
import * as React from 'react';
import { ColorPicker } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 280,
      }}
    >
      <ColorPicker label="Project color" defaultValue="#7A4DFF" />
    </div>
  );
}
