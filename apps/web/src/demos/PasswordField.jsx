'use client';
import * as React from 'react';
import { PasswordField } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 360,
      }}
    >
      <PasswordField
        label="New password"
        autoComplete="new-password"
        showStrength
        defaultValue="fruit"
      />
    </div>
  );
}
