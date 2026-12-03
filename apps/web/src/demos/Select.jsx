'use client';
import * as React from 'react';
import { Select } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 340,
        minHeight: 330,
      }}
    >
      <Select
        label="Assignee"
        searchable
        defaultOpen
        placeholder="Choose a person"
        defaultValue="mk"
        options={[
          {
            value: 'al',
            label: 'Ada Lovelace',
            description: 'Design',
            group: 'Team',
          },
          {
            value: 'mk',
            label: 'Marco Kim',
            description: 'Engineering',
            group: 'Team',
          },
          {
            value: 'js',
            label: 'Jia Song',
            description: 'Engineering',
            group: 'Team',
          },
          {
            value: 'rt',
            label: 'Rosa Torres',
            description: 'Guest',
            group: 'Guests',
            meta: 'Invited',
          },
        ]}
      />
    </div>
  );
}
