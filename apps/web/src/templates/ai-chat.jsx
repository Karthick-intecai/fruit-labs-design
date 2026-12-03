'use client';
import { ChatMessage, PromptInput, Reasoning, Stack, ToolCall } from '@fruit-labs/design';

export default function Template() {
  return (
    <Stack gap={4}>
      <ChatMessage role="user">Which invoices are overdue?</ChatMessage>
      <ChatMessage role="assistant" name="Orchard AI">
        <Reasoning duration="3s">Checking invoices past their due date.</Reasoning>
        <ToolCall name="search_invoices" summary="status = overdue" status="done" />
        Two invoices are overdue: A-1031 (9 days) and A-1038 (2 days). Shall I draft reminders?
      </ChatMessage>
      <PromptInput placeholder="Ask a follow-up…" />
    </Stack>
  );
}
