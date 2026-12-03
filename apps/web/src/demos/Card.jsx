'use client';
import * as React from 'react';
import { Button, Card, Progress } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Card
      title="Storage"
      subtitle="84 GB of 128 GB used"
      actions={
        <Button size="sm" variant="gray">
          Manage
        </Button>
      }
      style={{
        maxWidth: 420,
      }}
    >
      <Progress value={66} />
    </Card>
  );
}
