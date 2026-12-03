'use client';
import * as React from 'react';
import { IconButton } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        alignItems: 'center',
      }}
    >
      <IconButton icon="plus" label="Add" variant="filled" />
      <IconButton icon="heart" label="Favorite" />
      <IconButton icon="share" label="Share" variant="tinted" />
      <IconButton icon="trash" label="Delete" variant="destructive" />
      <IconButton icon="ellipsis" label="More" variant="plain" size="sm" />
    </div>
  );
}
