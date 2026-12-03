'use client';
// title: With value and format
import { Slider } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <Slider label="Budget" showValue min={0} max={1000} step={50} defaultValue={400} format={(v) => '$' + v} />
    </div>
  );
}
