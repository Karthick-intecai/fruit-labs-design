'use client';
import { useEffect, useState } from 'react';
import { AgentPlan, PromptInput } from '@fruit-labs/design';

// Illustrations for the three steps, made with the real components.
export function PasteStep() {
  const [mounted, setMounted] = useState(false);
  const [text, setText] = useState('Set up Fruit Design in this project and use it for every screen.');
  useEffect(() => setMounted(true), []);
  return <div className="step-ui">{mounted && <PromptInput value={text} onChange={setText} />}</div>;
}
export function BuildStep() {
  return (
    <div className="step-ui">
      <AgentPlan
        title="Building your app"
        steps={[
          { title: 'Set up Fruit Design', status: 'done' },
          { title: 'Pick the right pieces', status: 'done' },
          { title: 'Build your screens', status: 'running' },
        ]}
      />
    </div>
  );
}
