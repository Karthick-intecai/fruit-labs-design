'use client';
import * as React from 'react';
import { Callout } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        maxWidth: 440,
      }}
    >
      <Callout title="Heads up">Sync resumes when you’re back on Wi-Fi.</Callout>
      <Callout tone="success" title="All set">
        Your changes are saved.
      </Callout>
      <Callout tone="warning" title="Storage almost full">
        Free up space to keep backing up.
      </Callout>
      <Callout tone="danger" title="Upload failed">
        Check your connection and try again.
      </Callout>
    </div>
  );
}
