'use client';
// title: A loading row
import { Skeleton } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Skeleton circle width={40} height={40} />
      <Skeleton width="60%" height={14} />
      <Skeleton width="40%" height={14} />
    </div>
  );
}
