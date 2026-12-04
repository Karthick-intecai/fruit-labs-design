import type { Metadata } from 'next';
import { PageHead } from '@/components/PageHead';
import { Code } from '@/components/Code';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'MCP server for React UI components', description: 'Give Claude Code, Cursor and other coding agents live component docs, props, examples and design tokens.' };

export default function Mcp() {
  return (
    <>
      <PageHead crumb="Docs" color="grape" title="MCP server" lead={<>Your agent can search components and read their props, examples and tokens.</>} />
      <h2>Remote (nothing to install)</h2>
      <Code>{`claude mcp add --transport http fruit-design ${SITE}/mcp`}</Code>
      <p>Cursor and other clients:</p>
      <Code>{`{
  "mcpServers": {
    "fruit-design": { "url": "${SITE}/mcp" }
  }
}`}</Code>
      <h2>Local (runs on your machine)</h2>
      <Code>{`{
  "mcpServers": {
    "fruit-design": { "command": "npx", "args": ["-y", "@fruit-labs/design-mcp@latest"] }
  }
}`}</Code>
      <h2>Tools</h2>
      <div className="tablewrap">
        <table className="doc">
          <tbody>
            <tr><td><code>list_components</code></td><td>All components, optionally by group</td></tr>
            <tr><td><code>search_components</code></td><td>Find a component by what it does</td></tr>
            <tr><td><code>get_component</code></td><td>Guidelines, props, example and install command</td></tr>
            <tr><td><code>get_tokens</code></td><td>Colour, type, spacing and radius tokens</td></tr>
            <tr><td><code>get_custom_styles</code></td><td>How to change border radius, colours, fonts and shadows</td></tr>
            <tr><td><code>get_changelog</code></td><td>Latest version and what changed</td></tr>
            <tr><td><code>get_guide</code></td><td>Install steps and usage rules</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Updates</h2>
      <ul>
        <li>Component docs are read from this site, so new releases appear without any change on your side.</li>
        <li>The remote server updates when the site is deployed. The local one uses <code>@latest</code> and updates when your agent restarts it.</li>
        <li><code>get_changelog</code> tells your agent whether your installed library is behind. It updates the library, checks your app, and tells you what changed. To be asked first, say so in your AGENTS.md.</li>
      </ul>
    </>
  );
}
