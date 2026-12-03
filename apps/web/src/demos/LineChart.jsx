'use client';
import * as React from 'react';
import { LineChart } from '@fruit-labs/design';

export default function Demo() {
  return (
    <LineChart
      title="Active users"
      subtitle="Weekly · sample data"
      area
      labels={['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8']}
      series={[
        {
          name: 'Active users',
          data: [820, 910, 880, 1040, 1120, 1090, 1260, 1340],
        },
      ]}
    />
  );
}
