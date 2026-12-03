# Project memory
_Last updated: 2026-12-03 by Claude_

## Current goal
Launch Fruit Design: docs site on Cloudflare (design.fruitlabs.online), npm packages, MCP.

## In progress
- Nothing. v0.5.0 and MCP 0.2.0 released 2026-12-03: site, MCP, npm, tag and GitHub release done.

## Next steps
- 0.5.1 / MCP 0.2.1 are in main; after the user publishes to npm: deploy the site, tag v0.5.1, GitHub release.
0. Not tested yet: real phone (touch date drag), Safari.
1. Check visits appear in Cloudflare Web Analytics (token is in apps/web/src/app/layout.tsx).
2. Try the homepage AI prompt in an empty project with a real agent.
3. See CHECKLIST.md "After launch".

## Decisions
- 2026-12-03: Agents update the library to the latest version without asking, then check the app, undo if broken, and report (user's choice). Project rules that pin or ask first win.
- npm publish needs the user's own sign-in approval (agents cannot); new versions appear a few minutes later.
- 2026-12-03: Commits have the user as sole author: no Co-Authored-By or AI attribution lines.
- 2026-12-03: Site look: colour blocks lead, plus big berries and glass. Homepage is for non-technical people (copy prompt, paste, build).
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
- 2026-12-03: 0.5.0 / MCP 0.2.0: range drag in Calendar and DatePicker, all corners follow --radius-*, custom styles guide (apps/web/src/content/custom-styles.md feeds the page, MCP get_custom_styles and llms-full.txt).
- 2026-12-03: Site redesign (PageHead, Toc, ViewTabs, CopyPrompt, ComponentList, Thumb). Keep heading styles scoped to direct children of main so they do not leak into previews.
- 2026-12-03: SEO (canonicals, unique descriptions, titles, JSON-LD, npm keywords, GitHub topics). User still to add Search Console and Bing. npm keywords ship with the next publish.
- 2026-12-03: Released v0.4.0 (npm uses staged publishing: placeholder showed for a few minutes).
- 2026-12-03: v0.4.0 roadmap (tests, TS, props/examples, templates, themes, init, RTL/i18n) done; all tests pass. Not committed.
- 2026-12-03: Added policy page, MCP-aware AI prompt, example screens, mobile tokens, changelog and get_changelog (v0.3.2). See CHECKLIST.md.
- 2026-12-03: Redesigned homepage (hero, copy-paste AI prompt, bento), floating navbar/footer, 1280px width, unclipped previews, sample data in demos. Awaiting user review.
- 2026-12-03: Added the Berry Trio logo from artifact v0.3.2 (header, hero, favicons, app icons, og.png). SVG lockups not copied; PNG @2x used.
- 2026-12-03: Imported artifact v0.3.1, split into modules; 111 demos; docs site; registry; MCP; tests.
