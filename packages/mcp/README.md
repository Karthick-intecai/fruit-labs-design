# @fruit-labs/design-mcp

Read-only MCP server for [Fruit Design](https://design.fruitlabs.online). It fetches the docs from that site, so it needs network access.

```json
{ "mcpServers": { "fruit-design": { "command": "npx", "args": ["-y", "@fruit-labs/design-mcp"] } } }
```

Or use the remote server: `https://design.fruitlabs.online/mcp`.

Tools: `get_guide`, `list_components`, `search_components`, `get_component`, `get_tokens`, `get_changelog`.
