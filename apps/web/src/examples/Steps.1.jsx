'use client';
// title: Checkout
import { Steps } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Steps steps={['Cart', 'Address', 'Payment', 'Done']} current={2} />
    </div>
  );
}
