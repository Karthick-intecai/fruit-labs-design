'use client';
import * as React from 'react';
import { SegmentedControl } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 360,
      }}
    >
      <SegmentedControl
        options={['Day', 'Week', 'Month', 'Year']}
        defaultValue="Week"
        label="Range"
      />
    </div>
  );
}
