'use client';
import * as React from 'react';
import { PhoneInput } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 360,
      }}
    >
      <PhoneInput
        label="Mobile number"
        required
        defaultValue="98765 43210"
        hint="We’ll send a code to verify it."
      />
    </div>
  );
}
