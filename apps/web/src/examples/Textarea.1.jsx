'use client';
// title: Character count
import { Textarea } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Textarea label="Bio" maxLength={160} showCount hint="Shown on your profile." />
    </div>
  );
}
