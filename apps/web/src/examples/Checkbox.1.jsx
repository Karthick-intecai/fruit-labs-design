'use client';
// title: A group
import { Checkbox } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Checkbox defaultChecked>Product news</Checkbox>
      <Checkbox>Weekly digest</Checkbox>
      <Checkbox disabled>Security alerts (always on)</Checkbox>
    </div>
  );
}
