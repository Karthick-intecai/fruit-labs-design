import type { Metadata } from 'next';
import { Code } from '@/components/Code';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'MCP server' };

export default function Mcp() {
  return (
    <>
      <h1>MCP server</h1>
      <p className="lead">Your agent can search components and read their props, examples and tokens.</p>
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
    "fruit-design": { "command": "npx", "args": ["-y", "@fruit-labs/design-mcp"] }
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
            <tr><td><code>get_changelog</code></td><td>Latest version and what changed</td></tr>
            <tr><td><code>get_guide</code></td><td>Install steps and usage rules</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
