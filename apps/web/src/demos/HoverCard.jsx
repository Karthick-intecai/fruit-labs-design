'use client';
import * as React from 'react';
import { Avatar, HoverCard, Link, Stack, Text } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        minHeight: 190,
      }}
    >
      <HoverCard defaultOpen label="Ada Lovelace" trigger={<Link href="#">@ada</Link>}>
        <Stack direction="row" gap={3}>
          <Avatar name="Ada Lovelace" size={48} />
          <Stack gap={1}>
            <b>Ada Lovelace</b>
            <Text size="footnote" tone="secondary">
              Design lead · Joined 2024
            </Text>
            <Text size="footnote">Building the Fruit Design system.</Text>
          </Stack>
        </Stack>
      </HoverCard>
    </div>
  );
}
