'use client';
import * as React from 'react';
import { Tabs } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
      }}
    >
      <Tabs
        tabs={[
          'Overview',
          'Activity',
          {
            value: 'files',
            label: 'Files',
            count: 12,
          },
          'Settings',
        ]}
      />
      <Tabs variant="pill" tabs={['All', 'Open', 'Closed']} defaultValue="Open" />
    </div>
  );
}
