'use client';
import * as React from 'react';
import { Field, NumberInput } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 320,
      }}
    >
      <Field label="Team size" required hint="Billed per seat.">
        {(id) => <NumberInput id={id} defaultValue={5} min={1} suffix="seats" />}
      </Field>
    </div>
  );
}
