'use client';
import * as React from 'react';
import { Sparkline, Stack } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Stack direction="row" gap={3} align="center">
      <b
        style={{
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        1,284
      </b>
      <Sparkline data={[4, 6, 5, 8, 7, 9, 12]} label="Trend, rising" />
    </Stack>
  );
}
