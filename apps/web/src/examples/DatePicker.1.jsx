'use client';
// title: One date
import { DatePicker } from '@fruit-labs/design';

export default function Example() {
  return (
    <div style={{ maxWidth: 320, minHeight: 420 }}>
      <DatePicker label="Due date" />
    </div>
  );
}
