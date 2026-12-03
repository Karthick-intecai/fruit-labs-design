'use client';
// title: With content
import { Tabs } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Tabs tabs={[
        { value: 'a', label: 'Profile', content: <p>Your public details.</p> },
        { value: 'b', label: 'Billing', content: <p>Cards and invoices.</p> },
      ]} />
    </div>
  );
}
