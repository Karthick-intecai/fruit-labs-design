'use client';
// title: Disabled
import { Switch } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Switch label="Backups (managed by your admin)" showLabel disabled defaultChecked />
    </div>
  );
}
