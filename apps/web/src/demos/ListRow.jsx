'use client';
import * as React from 'react';
import { List, ListRow } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 420,
      }}
    >
      <List>
        <ListRow icon="lock" title="Privacy" subtitle="Location, camera, contacts" href="#" />
      </List>
    </div>
  );
}
