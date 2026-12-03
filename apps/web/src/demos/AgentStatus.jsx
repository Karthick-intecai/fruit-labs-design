'use client';
import * as React from 'react';
import { AgentStatus } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 16,
        flexWrap: 'wrap',
      }}
    >
      {['idle', 'thinking', 'running', 'waiting', 'done', 'error'].map((s) => (
        <AgentStatus key={s} status={s} />
      ))}
    </div>
  );
}
