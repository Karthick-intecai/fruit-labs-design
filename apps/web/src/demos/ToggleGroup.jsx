'use client';
import * as React from 'react';
import { Stack, ToggleGroup } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Stack direction="row" gap={4}>
      <ToggleGroup
        label="View"
        defaultValue="grid"
        items={[
          {
            value: 'grid',
            icon: 'grid',
            label: 'Grid',
          },
          {
            value: 'list',
            icon: 'menu',
            label: 'List',
          },
          {
            value: 'table',
            icon: 'table',
            label: 'Table',
          },
        ]}
      />
      <ToggleGroup
        label="Filters"
        type="multiple"
        defaultValue={['star']}
        items={[
          {
            value: 'star',
            icon: 'star',
            label: 'Starred',
          },
          {
            value: 'lock',
            icon: 'lock',
            label: 'Private',
          },
        ]}
      />
    </Stack>
  );
}
