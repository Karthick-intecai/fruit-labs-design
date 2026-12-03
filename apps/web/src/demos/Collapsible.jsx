'use client';
import * as React from 'react';
import { Collapsible } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 380,
      }}
    >
      <Collapsible title="Advanced settings" defaultOpen>
        Webhooks, API keys and data retention.
      </Collapsible>
    </div>
  );
}
