'use client';
import * as React from 'react';
import { Banner, Link } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <Banner tone="warning" action={<Link href="#">Update</Link>}>
        <b>Payment failed.</b>
        {' Update your card to keep your plan.'}
      </Banner>
      <Banner onDismiss={() => {}}>New: dark mode is here.</Banner>
    </div>
  );
}
