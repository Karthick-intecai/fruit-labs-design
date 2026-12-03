'use client';
import * as React from 'react';
import { DonutChart } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 460,
      }}
    >
      <DonutChart
        title="Traffic sources"
        subtitle="Sample data"
        data={[
          {
            label: 'Search',
            value: 46,
          },
          {
            label: 'Direct',
            value: 24,
          },
          {
            label: 'Social',
            value: 18,
          },
          {
            label: 'Referral',
            value: 12,
          },
        ]}
      />
    </div>
  );
}
