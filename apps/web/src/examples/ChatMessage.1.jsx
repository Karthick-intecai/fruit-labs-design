'use client';
// title: Streaming reply
import { ChatMessage } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
      <ChatMessage role="assistant" name="Orchard AI" streaming>Reading your invoices</ChatMessage>
    </div>
  );
}
