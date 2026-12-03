'use client';
import * as React from 'react';
import { GlassPanel } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        position: 'relative',
        height: 170,
        borderRadius: 22,
        overflow: 'hidden',
        background: 'var(--bg)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 140,
          height: 140,
          borderRadius: '50%',
          background: 'var(--fruit-tangerine)',
          left: 30,
          top: -20,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 160,
          height: 160,
          borderRadius: '50%',
          background: 'var(--fruit-grape)',
          left: 200,
          top: 40,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: 'var(--fruit-kiwi)',
          left: 420,
          top: -10,
        }}
      />
      <div
        style={{
          position: 'relative',
          display: 'flex',
          gap: 16,
          padding: 40,
        }}
      >
        <GlassPanel
          style={{
            padding: '18px 24px',
            borderRadius: 24,
            fontWeight: 700,
          }}
        >
          Glass
        </GlassPanel>
        <GlassPanel
          strong
          style={{
            padding: '18px 24px',
            borderRadius: 24,
            fontWeight: 700,
          }}
        >
          Glass strong
        </GlassPanel>
      </div>
    </div>
  );
}
