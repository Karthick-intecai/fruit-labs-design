'use client';
import * as React from 'react';
import { BarChart } from '@fruit-labs/design';

export default function Demo() {
  return (
    <BarChart
      title="Signups by plan"
      subtitle="Last 6 months · sample data"
      labels={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}
      series={[
        {
          name: 'Free',
          data: [120, 150, 170, 160, 210, 240],
        },
        {
          name: 'Pro',
          data: [40, 52, 61, 70, 82, 95],
        },
      ]}
    />
  );
}
