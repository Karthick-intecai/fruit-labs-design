'use client';
import * as React from 'react';
import { Button, Toaster, toast } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div>
      <Button
        variant="gray"
        onClick={() =>
          toast({
            title: 'Saved to library',
            description: 'Morning Focus',
          })
        }
      >
        Show toast
      </Button>
      <Toaster />
    </div>
  );
}
