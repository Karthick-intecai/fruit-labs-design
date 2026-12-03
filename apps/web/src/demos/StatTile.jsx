'use client';
import * as React from 'react';
import { StatTile } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
        gap: 12,
        maxWidth: 460,
      }}
    >
      <StatTile label="Revenue" value="₹4.2L" delta="12%" footnote="vs. last 30 days" />
      <StatTile
        label="Churn"
        value="2.1%"
        delta="0.4%"
        trend="up"
        good={false}
        footnote="vs. last 30 days"
      />
    </div>
  );
}
