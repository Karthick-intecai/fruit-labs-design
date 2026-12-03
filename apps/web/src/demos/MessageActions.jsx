'use client';
import * as React from 'react';
import { MessageActions } from '@fruit-labs/design';

export default function Demo() {
  return (
    <MessageActions
      text="Hello"
      {...{
        onRetry() {},
      }}
    />
  );
}
