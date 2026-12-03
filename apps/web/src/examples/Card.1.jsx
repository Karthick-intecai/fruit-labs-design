'use client';
// title: With actions
import { Button, Card } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Card title="Team plan" subtitle="8 of 10 seats used" actions={<Button size="sm" variant="tinted">Upgrade</Button>}>
        Renews on 1 June.
      </Card>
    </div>
  );
}
