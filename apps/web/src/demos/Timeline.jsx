'use client';
import * as React from 'react';
import { Timeline } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 420,
      }}
    >
      <Timeline
        items={[
          {
            title: 'Order placed',
            time: '10:02',
            status: 'done',
          },
          {
            title: 'Payment confirmed',
            time: '10:03',
            status: 'done',
          },
          {
            title: 'Packing',
            description: 'Usually under an hour',
            status: 'running',
          },
          {
            title: 'Shipped',
            status: 'pending',
          },
        ]}
      />
    </div>
  );
}
