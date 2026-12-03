'use client';
import * as React from 'react';
import { Toast } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        maxWidth: 380,
      }}
    >
      <Toast
        title="Project created"
        description="Mobile onboarding is ready."
        action={{
          label: 'View',
          onClick() {},
        }}
        {...{
          onDismiss() {},
        }}
      />
      <Toast
        tone="neutral"
        title="Moved to trash"
        description="1 file"
        action={{
          label: 'Undo',
          onClick() {},
        }}
      />
      <Toast
        tone="danger"
        title="Couldn’t save"
        description="Check your connection."
        {...{
          onDismiss() {},
        }}
      />
    </div>
  );
}
