import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { Code } from '@/components/Code';
import { SITE } from '@/lib/site';
import { PROMPT } from '@/lib/prompt';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const metadata: Metadata = { title: 'Build React UI with Claude Code, Cursor and Codex', description: 'Use Fruit Design with AI coding agents such as Claude Code, Cursor, Codex and Copilot with one copy-paste prompt.' };

export default function Agents() {
  const guide = readFileSync(join(process.cwd(), 'src/content/guide.md'), 'utf8');
  const rules = guide.split('## Rules for coding agents')[1].trim();
  return (
    <>
      <PageHead crumb="Docs" color="grape" title="AI coding agents" lead={<>Make Claude Code, Cursor, Codex, Copilot and others use Fruit Design correctly.</>} />
      <h2>One prompt does the setup</h2>
      <p>Your agent connects the MCP server, reads your requirements and picks the components.</p>
      <Code>{PROMPT}</Code>
      <h2>Add the rules to your repo</h2>
      <p>Paste into <code>AGENTS.md</code> or <code>CLAUDE.md</code>.</p>
      <Code>{`## UI: Fruit Design\n\n${rules}`}</Code>
      <h2>Machine-readable docs</h2>
      <ul>
        <li><a href="/llms.txt">{SITE}/llms.txt</a>: index of components</li>
        <li><a href="/llms-full.txt">{SITE}/llms-full.txt</a>: every component with props and examples</li>
      </ul>
      <p>For live lookups, add the <a href="/docs/mcp/">MCP server</a>.</p>
    </>
  );
}
