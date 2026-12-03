'use client';
// title: With icons
import { SegmentedControl } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <SegmentedControl label="View" options={[{ value: 'grid', label: 'Grid', icon: 'grid' }, { value: 'chart', label: 'Chart', icon: 'chart' }]} />
    </div>
  );
}
