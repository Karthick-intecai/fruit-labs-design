'use client';
import { useState, type ReactNode } from 'react';
import { SegmentedControl } from '@fruit-labs/design';

// Both views stay in the page, so the code is there for search engines and the demo keeps its state.
export function ViewTabs({ name, preview, code }: { name: string; preview: ReactNode; code: ReactNode }) {
  const [view, setView] = useState('preview');
  return (
    <div className="views">
      <SegmentedControl
        label={`${name} view`}
        value={view}
        onChange={setView}
        options={[{ value: 'preview', label: 'Preview' }, { value: 'code', label: 'Code' }]}
      />
      <div hidden={view !== 'preview'}>{preview}</div>
      <div hidden={view !== 'code'}>{code}</div>
    </div>
  );
}
