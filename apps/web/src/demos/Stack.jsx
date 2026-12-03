'use client';
import * as React from 'react';
import { Avatar, Stack, Text } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Stack direction="row" gap={3} align="center">
      <Avatar name="Ada Lovelace" />
      <Stack gap={0}>
        <b>Ada Lovelace</b>
        <Text size="footnote" tone="secondary">
          Owner
        </Text>
      </Stack>
    </Stack>
  );
}
