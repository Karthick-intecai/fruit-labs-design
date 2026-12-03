'use client';
// title: Stacked
import { BarChart } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <BarChart stacked title="Signups" labels={['Q1', 'Q2', 'Q3']} series={[{ name: 'Free', data: [40, 55, 70] }, { name: 'Pro', data: [12, 20, 31] }]} />
    </div>
  );
}
