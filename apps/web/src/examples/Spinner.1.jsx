'use client';
// title: Sizes
import { Spinner } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Spinner size={16} />
      <Spinner />
      <Spinner size={36} />
    </div>
  );
}
