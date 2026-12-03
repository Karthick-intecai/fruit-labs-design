'use client';
import * as React from 'react';
import { Switch, useTheme } from '@fruit-labs/design';

export default function Demo() {
  const [t, set] = useTheme();
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <Switch
        label="Dark mode"
        showLabel
        checked={t === 'dark'}
        onChange={(v) => set(v ? 'dark' : 'light')}
      />
    </div>
  );
}
