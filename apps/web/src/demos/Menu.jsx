'use client';
import * as React from 'react';
import { IconButton, Menu } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        minHeight: 280,
      }}
    >
      <Menu
        defaultOpen
        label="Actions"
        trigger={<IconButton icon="ellipsis" label="More actions" />}
        items={[
          {
            label: 'Copy',
            icon: 'copy',
            shortcut: '⌘C',
          },
          {
            label: 'Share…',
            icon: 'share',
          },
          {
            label: 'Favorite',
            icon: 'star',
          },
          '-',
          {
            label: 'Delete',
            icon: 'trash',
            danger: true,
          },
        ]}
      />
    </div>
  );
}
