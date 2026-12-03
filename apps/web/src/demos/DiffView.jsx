'use client';
import * as React from 'react';
import { DiffView } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 560,
      }}
    >
      <DiffView
        filename="src/billing/charge.ts"
        lines={[
          ' export async function charge(id) {',
          '-  const amount = getAmount(id)',
          '+  const amount = await getAmount(id)',
          "+  if (!amount) throw new Error('No amount')",
          '   return stripe.charge(amount)',
          ' }',
        ]}
      />
    </div>
  );
}
