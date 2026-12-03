'use client';
// title: Area
import { LineChart } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <LineChart area title="Active users" labels={['Jan', 'Feb', 'Mar', 'Apr']} series={[{ name: 'Users', data: [120, 180, 160, 240] }]} />
    </div>
  );
}
