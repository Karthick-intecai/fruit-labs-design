'use client';
// title: With label
import { Progress } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Progress label="Storage used" value={72} showValue />
      <Progress label="Syncing" value={null} />
    </div>
  );
}
