'use client';
import * as React from 'react';
import { ToolCall } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        maxWidth: 560,
      }}
    >
      <ToolCall
        name="search_files"
        summary="“invoice” in /finance"
        status="done"
        duration="1.2s"
        icon="search"
        defaultOpen
        input={{
          query: 'invoice',
          path: '/finance',
        }}
        output="12 matches"
      />
      <ToolCall name="run_tests" summary="npm test" status="running" icon="play" />
      <ToolCall
        name="send_email"
        summary="to finance@"
        status="error"
        icon="mail"
        duration="0.4s"
      />
    </div>
  );
}
