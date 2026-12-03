'use client';
import * as React from 'react';
import { Button } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <Button>Continue</Button>
        <Button variant="tinted" icon="plus">
          Add to library
        </Button>
        <Button variant="gray">Cancel</Button>
        <Button variant="plain">Learn more</Button>
        <Button variant="destructive" icon="trash">
          Delete
        </Button>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'center',
        }}
      >
        <Button size="lg">Large</Button>
        <Button size="sm" variant="gray">
          Small
        </Button>
        <Button loading>Saving</Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  );
}
