'use client';
// title: Currency and limits
import { NumberInput } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <NumberInput label="Price" prefix="$" min={0} step={5} defaultValue={25} />
    </div>
  );
}
