'use client';
// title: Order states
import { Badge } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Badge tone="success" dot>Paid</Badge>
      <Badge tone="warning" dot>Pending</Badge>
      <Badge tone="danger" dot>Refunded</Badge>
      <Badge tone="accent">New</Badge>
    </div>
  );
}
