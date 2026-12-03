'use client';
import * as React from 'react';
import { TimePicker } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 260,
        minHeight: 60,
      }}
    >
      <TimePicker label="Start time" defaultValue="09:30" startHour={7} endHour={20} />
    </div>
  );
}
