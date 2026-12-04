'use client';
import * as React from 'react';
import { TextField } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))',
        gap: 16,
      }}
    >
      <TextField label="Full name" required defaultValue="Ada Lovelace" clearable />
      <TextField label="Website" prefixAddon="https://" placeholder="yourcompany" suffix=".com" />
      <TextField
        label="Price"
        prefix="$"
        suffixAddon="USD"
        inputMode="decimal"
        defaultValue="49.00"
      />
      <TextField label="Weight" suffix="kg" size="sm" defaultValue="72" />
      <TextField
        label="Password"
        type="password"
        icon="lock"
        defaultValue="Fruit-2026!"
        showStrength
        required
      />
      <TextField
        label="Email"
        type="email"
        icon="mail"
        defaultValue="ada@"
        error="Enter a full email address, like name@company.com."
      />
    </div>
  );
}
