'use client';
import * as React from 'react';
import { Avatar, AvatarGroup } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        alignItems: 'center',
      }}
    >
      <Avatar name="Ada Lovelace" />
      <Avatar name="Marco Kim" size={32} />
      <AvatarGroup people={['Ada L', 'Marco K', 'Jia S', 'Rosa T', 'Sam P', 'Lee W']} />
    </div>
  );
}
