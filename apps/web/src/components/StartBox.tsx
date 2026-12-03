'use client';
import { useState } from 'react';
import { CopyButton, SegmentedControl } from '@fruit-labs/design';
import { PROMPT } from '@/lib/prompt';
import { SITE } from '@/lib/site';

const options = {
  prompt: { label: 'AI prompt', hint: 'Paste into Claude Code, Cursor, Codex or Copilot', text: PROMPT },
  npm: { label: 'npm', hint: 'React 18 or newer', text: 'npm install @fruit-labs/design' },
  shadcn: { label: 'shadcn', hint: 'Copies the source into your project', text: `npx shadcn@latest add ${SITE}/r/all.json` },
  mcp: { label: 'MCP', hint: 'Live component docs for your agent', text: `claude mcp add --transport http fruit-design ${SITE}/mcp` },
};
type Key = keyof typeof options;

export function StartBox() {
  const [key, setKey] = useState<Key>('prompt');
  const o = options[key];
  return (
    <div className="start">
      <SegmentedControl
        label="Install method"
        value={key}
        onChange={(v: string) => setKey(v as Key)}
        options={(Object.keys(options) as Key[]).map((k) => ({ value: k, label: options[k].label }))}
      />
      <div className="start-box">
        <div className="start-head">
          <span>{o.hint}</span>
          <CopyButton key={key} text={o.text} variant="tinted" label={`Copy ${o.label}`} />
        </div>
        <pre tabIndex={0}>{o.text}</pre>
      </div>
    </div>
  );
}
