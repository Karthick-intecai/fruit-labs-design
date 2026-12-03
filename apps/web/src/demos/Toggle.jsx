'use client';
import * as React from 'react';
import { Stack, Toggle } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Stack direction="row" gap={2}>
      <Toggle icon="star" defaultPressed>
        Starred
      </Toggle>
      <Toggle icon="bell" label="Notifications" />
    </Stack>
  );
}
