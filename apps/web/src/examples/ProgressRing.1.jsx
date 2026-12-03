'use client';
// title: Values
import { ProgressRing } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <ProgressRing value={25} label="Setup" />
      <ProgressRing value={90} size={72} label="Profile" />
    </div>
  );
}
