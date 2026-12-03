'use client';
// title: Multiple
import { Select } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Select label="Channels" multiple clearable options={['Email', 'SMS', 'Push', 'Slack']} defaultValue={['Email', 'Push']} />
    </div>
  );
}
