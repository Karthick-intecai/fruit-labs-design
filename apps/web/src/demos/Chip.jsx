'use client';
import * as React from 'react';
import { Chip } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
      }}
    >
      <Chip selected>All</Chip>
      <Chip selected={false}>Music</Chip>
      <Chip selected={false}>Podcasts</Chip>
      <Chip variant="dashed" icon="plus">
        Status
      </Chip>
    </div>
  );
}
