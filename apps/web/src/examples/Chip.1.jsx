'use client';
// title: Filters
import { Chip } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Chip selected>Open</Chip>
      <Chip>Closed</Chip>
      <Chip variant="dashed" icon="plus">Add filter</Chip>
    </div>
  );
}
