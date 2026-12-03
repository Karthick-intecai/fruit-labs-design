'use client';
// title: With action
import { Button, EmptyState } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <EmptyState icon="search" title="No results" description="Try a shorter search." action={<Button variant="tinted">Clear filters</Button>} />
    </div>
  );
}
