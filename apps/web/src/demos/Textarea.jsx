'use client';
import * as React from 'react';
import { Textarea } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 420,
      }}
    >
      <Textarea
        label="Description"
        optional
        placeholder="What is this project about?"
        maxLength={280}
        showCount
      />
    </div>
  );
}
