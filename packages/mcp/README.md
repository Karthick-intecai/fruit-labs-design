# @fruit-labs/design-mcp

Read-only MCP server for [Fruit Design](https://design.fruitlabs.online). It fetches the docs from that site, so it needs network access.

```json
{ "mcpServers": { "fruit-design": { "command": "npx", "args": ["-y", "@fruit-labs/design-mcp@latest"] } } }
```

Or use the remote server: `https://design.fruitlabs.online/mcp`.

Tools: `get_guide`, `list_components`, `search_components`, `get_component`, `get_tokens`, `get_custom_styles`, `get_changelog`.

## Updates

- **Docs and components:** both servers read the live site, so new releases show up without any change on your side.
- **The server itself:** the remote server updates on deploy. With `@latest`, the local one picks up new versions the next time your agent starts it.
- **The library:** at the start of UI work, agents compare `get_changelog` with your installed `@fruit-labs/design`, update it, check the app and tell you what changed. To be asked first, say so in your AGENTS.md.

Designed and developed by [Vishwanath](https://github.com/ms-vishwanath), open-source contributor.
