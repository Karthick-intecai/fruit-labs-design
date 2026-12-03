'use client';
// title: Read only
import { Rating } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Rating value={4} readOnly showValue label="Average rating" />
    </div>
  );
}
