# Project memory
_Last updated: 2026-12-03 by Claude_

## Current goal
Launch Fruit Design: docs site on Cloudflare (design.fruitlabs.online), npm packages, MCP.

## In progress
- [ ] First release. Site deployed 2026-12-03 to https://design.fruitlabs.online (Fruit Labs Cloudflare account). npm publish waits for the user's 2FA in their own terminal.

## Next steps
1. User runs in a terminal: `pnpm --filter @fruit-labs/design publish` and `pnpm --filter @fruit-labs/design-mcp publish`.
2. Verify with `npm view`, run `npx @fruit-labs/design init` in an empty app, update the README status, tag v0.4.0, GitHub release.
3. Set NEXT_PUBLIC_CF_ANALYTICS_TOKEN and redeploy (Cloudflare Web Analytics not enabled yet).
4. Try the homepage AI prompt in an empty project with a real agent.

## Decisions
- 2026-12-03: MIT + TRADEMARK.md (open source; names protected). Copyright "Fruit Labs".
- 2026-12-03: No native Expo components; guide page only.
- 2026-12-03: Remote MCP is a Worker beside the static export; a stdio package shares its core.
- 2026-12-03: Commits use the ms-vishwanath GitHub noreply identity (set in repo git config).

## Open questions / blockers
- Accessibility: automated checks pass; no manual screen reader audit.
- npm org `fruit-labs` exists (owner: user `fruit-labs-org`).

## Roadmap done, awaiting user review (user asked 2026-12-03; all static; no Figma)
- [x] 1 e2e: interaction, axe a11y, screenshots  - [x] 2 TypeScript source (screenshots unchanged)  - [x] 3 props tables + 28 extra examples
- [x] 4 page templates  - [x] 5 theme builder  - [x] 6 `init` CLI  - [x] 7 RTL + i18n

## Log
- 2026-12-03: v0.4.0 roadmap (tests, TS, props/examples, templates, themes, init, RTL/i18n) done; all tests pass. Not committed.
- 2026-12-03: Added policy page, MCP-aware AI prompt, example screens, mobile tokens, changelog and get_changelog (v0.3.2). See CHECKLIST.md.
- 2026-12-03: Redesigned homepage (hero, copy-paste AI prompt, bento), floating navbar/footer, 1280px width, unclipped previews, sample data in demos. Awaiting user review.
- 2026-12-03: Added the Berry Trio logo from artifact v0.3.2 (header, hero, favicons, app icons, og.png). SVG lockups not copied; PNG @2x used.
- 2026-12-03: Imported artifact v0.3.1, split into modules; 111 demos; docs site; registry; MCP; tests.
