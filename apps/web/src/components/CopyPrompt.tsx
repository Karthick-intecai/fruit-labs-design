'use client';
import { useState } from 'react';
import { Button } from '@fruit-labs/design';
import { PROMPT } from '@/lib/prompt';

export function CopyPrompt({ variant = 'filled' }: { variant?: 'filled' | 'gray' }) {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROMPT);
      setState('done');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 4000);
  };
  return (
    <>
      <Button size="lg" variant={variant} icon={state === 'done' ? 'check' : 'copy'} onClick={copy}>
        {state === 'done' ? 'Copied. Now paste it' : 'Copy the prompt'}
      </Button>
      <span className="fd-sr" role="status">{state === 'done' ? 'Prompt copied' : ''}</span>
      {state === 'failed' && <span className="copy-failed" role="alert">Could not copy. Open “Read the full prompt” and copy it from there.</span>}
    </>
  );
}
