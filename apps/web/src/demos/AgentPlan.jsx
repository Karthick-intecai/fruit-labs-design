'use client';
import * as React from 'react';
import { AgentPlan } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 440,
      }}
    >
      <AgentPlan
        title="Refactor billing module"
        steps={[
          {
            title: 'Read existing code',
            status: 'done',
            time: '12s',
          },
          {
            title: 'Write migration',
            status: 'done',
            time: '48s',
          },
          {
            title: 'Run test suite',
            status: 'running',
            description: '214 tests',
          },
          {
            title: 'Open pull request',
            status: 'pending',
          },
        ]}
      />
    </div>
  );
}
