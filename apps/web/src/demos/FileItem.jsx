'use client';
import * as React from 'react';
import { FileItem } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 380,
      }}
    >
      <FileItem name="invoice-december.pdf" size="214 KB" onRemove={() => {}} />
    </div>
  );
}
