'use client';
import * as React from 'react';
import { ApprovalCard } from '@fruit-labs/design';

export default function Demo() {
  return (
    <div
      style={{
        maxWidth: 520,
      }}
    >
      <ApprovalCard
        title="Run a command in your terminal?"
        description="The agent wants to install dependencies in /web."
        detail="npm install @stripe/stripe-js"
        risk="medium"
        {...{
          onApprove() {},
        }}
        {...{
          onDeny() {},
        }}
        {...{
          onAlwaysAllow() {},
        }}
      />
    </div>
  );
}
