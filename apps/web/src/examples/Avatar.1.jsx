'use client';
// title: Sizes
import { Avatar } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Avatar name="Ada Lovelace" size={28} />
      <Avatar name="Marco Kim" size={40} />
      <Avatar name="Jia Song" size={56} />
    </div>
  );
}
