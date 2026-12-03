'use client';
import * as React from 'react';
import { Badge, CountBadge } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
      }}
    >
      <Badge tone="accent">New</Badge>
      <Badge tone="success" dot>
        Active
      </Badge>
      <Badge tone="warning" dot>
        Review
      </Badge>
      <Badge tone="danger" dot>
        Blocked
      </Badge>
      <Badge>Draft</Badge>
      <CountBadge count={3} label="3 unread" />
    </div>
  );
}
