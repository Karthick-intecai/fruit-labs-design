'use client';
import * as React from 'react';
import { SearchField } from '@fruit-labs/design';

export default function Demo() {
  const [t, set] = React.useState(['status: active', 'owner: me']);
  return (
    <div
      style={{
        maxWidth: 460,
      }}
    >
      <SearchField placeholder="Search projects" tags={t} onTagsChange={set} />
    </div>
  );
}
