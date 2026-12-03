'use client';
import * as React from 'react';
import { AttachmentChip, Badge, Chip, PromptInput } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 640,
      }}
    >
      <PromptInput
        {...{
          onAttach() {},
        }}
        attachments={
          <AttachmentChip
            name="brief.pdf"
            {...{
              onRemove() {},
            }}
          />
        }
        tools={
          <Chip icon="search" selected={false}>
            Web search
          </Chip>
        }
        model={<Badge>Fast</Badge>}
      />
    </div>
  );
}
