'use client';
import * as React from 'react';
import { Stack, Text } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Stack gap={1}>
      <Text>Default subhead text.</Text>
      <Text tone="secondary" size="footnote">
        Secondary footnote.
      </Text>
      <Text tone="danger" size="footnote">
        Danger text.
      </Text>
    </Stack>
  );
}
