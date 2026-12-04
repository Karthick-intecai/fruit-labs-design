'use client';
import * as React from 'react';
import { AttachmentChip } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8,
      }}
    >
      <AttachmentChip
        name="brief.pdf"
        size="1.2 MB"
        {...{
          onRemove() {},
        }}
      />
      <AttachmentChip name="data.csv" size="84 KB" />
    </div>
  );
}
