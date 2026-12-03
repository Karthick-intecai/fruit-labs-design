import { SITE } from './site';

export const PROMPT = `Set up the Fruit Design UI library in this project and use it for all UI.

About the MCP server: "fruit-design" is a read-only server with the live docs of the library.
Tools: get_guide (install and rules), list_components, search_components, get_component
(props, guidelines, example), get_tokens, get_custom_styles (border radius,
colours, fonts), get_changelog (latest version and changes).
URL: ${SITE}/mcp (HTTP). Local alternative: npx -y @fruit-labs/design-mcp@latest (stdio).

1. Add that MCP server to the config of the agent you are (Claude Code:
   claude mcp add --transport http --scope project fruit-design ${SITE}/mcp
   Others: add it under "mcpServers" in their MCP config file). If tools only load after a
   restart, tell me, and meanwhile read ${SITE}/llms-full.txt.
2. Call get_guide. Detect my stack and install accordingly. For React:
   npm install @fruit-labs/design@latest, then import "@fruit-labs/design/tokens.css" and
   "@fruit-labs/design/styles.css" once. Flutter, Expo or React Native: use the token files at
   ${SITE}/docs/mobile/. Other web stacks: use the CSS and tokens.
3. Read this project's requirements (README, specs, existing screens, my messages). List each
   screen and the UI it needs, then pick the matching components yourself with
   search_components and get_component. Never invent props, and never hand-build a component
   the library already has.
4. Add the usage rules to AGENTS.md (or CLAUDE.md) so later sessions follow them too.
5. Build the screens, then check light, dark and a 375px width.
6. From now on, keep Fruit Design on the latest version. Each time you start UI work, check
   get_changelog. If my version is older, update it without asking (with the project's package
   manager, to @latest), then build and check the screens. If something breaks and the changelog
   does not explain a simple fix, go back to the old version and tell me. Always tell me what
   changed. Put this rule in AGENTS.md (or CLAUDE.md) too. If you find a library bug, draft a GitHub
   issue for me instead of patching node_modules.

Tell me which components you chose and why. Ask before replacing existing UI.`;
