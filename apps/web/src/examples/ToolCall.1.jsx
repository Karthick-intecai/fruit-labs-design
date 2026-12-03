'use client';
// title: Failed call
import { ToolCall } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <ToolCall name="deploy" summary="production" status="error" duration="4s" output="Build failed" defaultOpen />
    </div>
  );
}
