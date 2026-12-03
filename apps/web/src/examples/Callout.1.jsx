'use client';
// title: Tones
import { Callout } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Callout tone="success" title="Domain verified">Mail will now be delivered.</Callout>
      <Callout tone="danger" title="Payment failed">Update your card to keep access.</Callout>
    </div>
  );
}
