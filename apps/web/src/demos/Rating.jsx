'use client';
import * as React from 'react';
import { Rating, Stack } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Stack direction="row" gap={6} align="center" style={{ flexWrap: 'wrap' }}>
      <Rating defaultValue={4} showValue />
      <Rating defaultValue={3} readOnly size={16} />
    </Stack>
  );
}
