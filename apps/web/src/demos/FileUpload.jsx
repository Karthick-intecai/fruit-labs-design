'use client';
import * as React from 'react';
import { FileUpload } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        maxWidth: 440,
      }}
    >
      <FileUpload label="Attachments" hint="PNG, JPG or PDF up to 10 MB" multiple />
      <FileUpload
        label="Logo"
        size="sm"
        required
        title={
          <span>
            <b>Upload logo</b>
            {' · SVG or PNG'}
          </span>
        }
        error="Add a logo to continue."
      />
    </div>
  );
}
