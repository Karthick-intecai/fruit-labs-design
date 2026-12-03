'use client';
import * as React from 'react';
import { Checkbox } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <Checkbox defaultChecked>Sync photos</Checkbox>
      <Checkbox indeterminate>Select all</Checkbox>
      <Checkbox hint="You can unsubscribe at any time.">Send me the newsletter</Checkbox>
      <Checkbox required error="Accept the terms to continue.">
        I accept the terms
      </Checkbox>
    </div>
  );
}
