'use client';
import * as React from 'react';
import { Heading, Stack } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Stack gap={1}>
      <Heading level={1}>Large title</Heading>
      <Heading level={2}>Title 1</Heading>
      <Heading level={3}>Title 2</Heading>
    </Stack>
  );
}
