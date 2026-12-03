'use client';
import * as React from 'react';
import { TreeView } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 320,
      }}
    >
      <TreeView
        label="Files"
        defaultExpanded={['src', 'comp']}
        defaultSelected="btn"
        items={[
          {
            id: 'src',
            label: 'src',
            children: [
              {
                id: 'comp',
                label: 'components',
                meta: '3',
                children: [
                  {
                    id: 'btn',
                    label: 'Button.tsx',
                  },
                  {
                    id: 'tbl',
                    label: 'Table.tsx',
                  },
                  {
                    id: 'mdl',
                    label: 'Modal.tsx',
                  },
                ],
              },
              {
                id: 'app',
                label: 'App.tsx',
              },
            ],
          },
          {
            id: 'pkg',
            label: 'README.md',
          },
        ]}
      />
    </div>
  );
}
