'use client';
// title: Variants
import { IconButton } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <IconButton icon="plus" label="Add" variant="filled" />
      <IconButton icon="share" label="Share" variant="tinted" />
      <IconButton icon="pencil" label="Edit" />
      <IconButton icon="trash" label="Delete" variant="destructive" />
    </div>
  );
}
