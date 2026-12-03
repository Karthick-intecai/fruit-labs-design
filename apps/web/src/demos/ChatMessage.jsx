'use client';
import * as React from 'react';
import { AttachmentChip, ChatMessage, Citation, MessageActions } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        maxWidth: 640,
      }}
    >
      <ChatMessage role="user" attachments={<AttachmentChip name="q3-report.pdf" size="1.2 MB" />}>
        Summarize the attached report in three bullets.
      </ChatMessage>
      <ChatMessage
        name="Assistant"
        actions={
          <MessageActions
            text="..."
            {...{
              onRetry() {},
            }}
          />
        }
      >
        <p>
          Here are the key points
          <Citation n={1} />:
        </p>
        <p>Revenue grew in every region, led by APAC.</p>
      </ChatMessage>
      <ChatMessage name="Assistant" streaming>
        Drafting the follow-up email
      </ChatMessage>
    </div>
  );
}
