# Project memory
_Last updated: 2026-12-03 by Claude_

## Current goal
Launch Fruit Design: docs site on Cloudflare (design.fruitlabs.online), npm packages, MCP.

## In progress
- [ ] Publish and deploy. Repo pushed 2026-12-03, `main` protected (code owner review; admins can bypass), CI green. Not on npm, not deployed.

## Next steps
1. User: `npx wrangler logout`, then `npx wrangler login` with the Fruit Labs account. The login seen on 2026-12-03 was a different (work) account: check the zone fruitlabs.online is visible before deploying.
2. Add `"routes": [{ "pattern": "design.fruitlabs.online", "custom_domain": true }]` to wrangler.jsonc, then `pnpm run deploy`.
3. npm: logged in as user `fruit-labs-org`, but scope `@fruit-labs` does not exist. User to create the free org `fruit-labs` (or choose `@fruit-labs-org/*` and rename everywhere). Then publish both packages, tag v0.4.0, GitHub release (see CONTRIBUTING.md).
4. Set NEXT_PUBLIC_CF_ANALYTICS_TOKEN at build time.
5. After deploy: check /mcp, /r/*.json, install commands and the AI prompt against the live domain.

## Decisions
- 2026-12-03: MIT + TRADEMARK.md (open source; names protected). Copyright "Fruit Labs".
- 2026-12-03: No native Expo components; guide page only.
- 2026-12-03: Remote MCP is a Worker beside the static export; a stdio package shares its core.
- 2026-12-03: Commits use the ms-vishwanath GitHub noreply identity (set in repo git config).

## Open questions / blockers
- Fruit Labs Cloudflare tools are not exposed through Toolport to Claude Code.
- Waiting on the user's npm scope choice.
- Accessibility: automated checks pass; no manual screen reader audit.

## Roadmap done, awaiting user review (user asked 2026-12-03; all static; no Figma)
- [x] 1 e2e: interaction, axe a11y, screenshots  - [x] 2 TypeScript source (screenshots unchanged)  - [x] 3 props tables + 28 extra examples
- [x] 4 page templates  - [x] 5 theme builder  - [x] 6 `init` CLI  - [x] 7 RTL + i18n

## Log
- 2026-12-03: v0.4.0 roadmap (tests, TS, props/examples, templates, themes, init, RTL/i18n) done; all tests pass. Not committed.
- 2026-12-03: Added policy page, MCP-aware AI prompt, example screens, mobile tokens, changelog and get_changelog (v0.3.2). See CHECKLIST.md.
- 2026-12-03: Redesigned homepage (hero, copy-paste AI prompt, bento), floating navbar/footer, 1280px width, unclipped previews, sample data in demos. Awaiting user review.
- 2026-12-03: Added the Berry Trio logo from artifact v0.3.2 (header, hero, favicons, app icons, og.png). SVG lockups not copied; PNG @2x used.
- 2026-12-03: Imported artifact v0.3.1, split into modules; 111 demos; docs site; registry; MCP; tests.
