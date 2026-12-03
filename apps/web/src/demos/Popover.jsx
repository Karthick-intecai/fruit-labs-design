'use client';
import * as React from 'react';
import { Button, Popover, Switch } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        minHeight: 220,
      }}
    >
      <Popover
        defaultOpen
        label="Notifications"
        trigger={
          <Button variant="gray" icon="bell">
            Notify
          </Button>
        }
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <b>Notifications</b>
          <Switch label="Email me" showLabel defaultChecked />
          <Switch label="Push" showLabel />
        </div>
      </Popover>
    </div>
  );
}
