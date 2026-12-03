'use client';
import * as React from 'react';
import { Autocomplete } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 380,
        minHeight: 300,
      }}
    >
      <Autocomplete
        label="City"
        defaultValue="Ban"
        defaultOpen
        options={[
          {
            value: 'blr',
            label: 'Bangalore',
            description: 'Karnataka, India',
          },
          {
            value: 'bkk',
            label: 'Bangkok',
            description: 'Thailand',
          },
          {
            value: 'bcn',
            label: 'Barcelona',
            description: 'Spain',
          },
          {
            value: 'ban',
            label: 'Banff',
            description: 'Canada',
          },
        ]}
      />
    </div>
  );
}
