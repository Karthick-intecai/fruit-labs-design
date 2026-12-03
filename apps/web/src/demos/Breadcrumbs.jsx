'use client';
import * as React from 'react';
import { Breadcrumbs } from '@fruit-labs/design';

export default function Demo() {
  return (
    <Breadcrumbs
      items={[
        {
          label: 'Workspace',
          href: '#',
        },
        {
          label: 'Projects',
          href: '#',
        },
        {
          label: 'Mobile onboarding',
        },
      ]}
    />
  );
}
