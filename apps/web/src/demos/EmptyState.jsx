'use client';
import * as React from 'react';
import { Button, EmptyState } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 420,
      }}
    >
      <EmptyState
        icon="grid"
        title="No projects yet"
        description="Create your first project to start inviting your team."
        action={<Button icon="plus">New project</Button>}
      />
    </div>
  );
}
