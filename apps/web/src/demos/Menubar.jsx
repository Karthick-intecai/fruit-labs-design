'use client';
import * as React from 'react';
import { Menubar } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        minHeight: 230,
      }}
    >
      <Menubar
        menus={[
          {
            label: 'File',
            items: [
              {
                label: 'New file',
                shortcut: '⌘N',
              },
              {
                label: 'Open…',
                shortcut: '⌘O',
              },
              '-',
              {
                label: 'Export',
                icon: 'download',
              },
            ],
          },
          {
            label: 'Edit',
            items: [
              {
                label: 'Undo',
                shortcut: '⌘Z',
              },
              {
                label: 'Redo',
                shortcut: '⇧⌘Z',
              },
            ],
          },
          {
            label: 'View',
            items: [
              {
                label: 'Zoom in',
                shortcut: '⌘+',
              },
            ],
          },
        ]}
      />
    </div>
  );
}
