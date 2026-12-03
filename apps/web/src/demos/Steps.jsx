'use client';
import * as React from 'react';
import { Steps } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 480,
      }}
    >
      <Steps steps={['Account', 'Workspace', 'Invite']} current={1} />
    </div>
  );
}
