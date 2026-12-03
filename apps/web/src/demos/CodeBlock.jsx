'use client';
import * as React from 'react';
import { CodeBlock } from '@fruit-labs/design';

export default function Demo() {
  return (
    <CodeBlock
      title="Install"
      code={'npm install react react-dom\n# then import tokens.css and fruit.css'}
    />
  );
}
