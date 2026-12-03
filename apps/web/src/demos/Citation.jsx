'use client';
import * as React from 'react';
import { Citation } from '@fruit-labs/design';

export default function Demo() {
  return (
    <p
      style={{
        margin: 0,
        fontSize: 15,
      }}
    >
      Revenue grew 12% year over year
      <Citation n={1} />.
    </p>
  );
}
