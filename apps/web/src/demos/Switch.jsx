'use client';
import * as React from 'react';
import { Switch } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: 24,
          alignItems: 'center',
        }}
      >
        <Switch defaultChecked label="Wi-Fi" />
        <Switch label="Bluetooth" />
      </div>
      <Switch label="Email me product updates" showLabel hint="About once a month." />
      <Switch
        label="Enable two-factor sign-in"
        showLabel
        required
        error="Turn on two-factor to continue."
      />
    </div>
  );
}
