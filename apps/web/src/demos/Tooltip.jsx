'use client';
import * as React from 'react';
import { IconButton, Tooltip } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        paddingTop: 40,
      }}
    >
      <Tooltip content="Copy link" shortcut="⌘L" open>
        <IconButton icon="copy" label="Copy link" />
      </Tooltip>
    </div>
  );
}
