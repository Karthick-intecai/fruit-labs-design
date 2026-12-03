'use client';
// title: Prefix, suffix and error
import { TextField } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <TextField label="Website" prefixAddon="https://" placeholder="example.com" />
      <TextField label="Weight" suffix="kg" type="number" />
      <TextField label="Email" defaultValue="ada@" error="Enter a full email address." />
    </div>
  );
}
