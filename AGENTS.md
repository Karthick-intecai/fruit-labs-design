# Fruit Labs Design

Design system and docs site for design.fruitlabs.online. Public repo: fruit-labs-org/fruit-labs-design.

## Stack and commands
pnpm workspace. Next.js 16 (`output: 'export'`), React 19, plain CSS, Cloudflare Worker.
`pnpm install` · `pnpm dev` · `pnpm build` (static site → `apps/web/out`) · `pnpm test` (build first)
Preview the Worker: `pnpm preview`. Deploy: `pnpm run deploy` (ask first).

## Layout
- `packages/react/src/*.ts`: components (createElement, one file per section); `bin/` is the `init` CLI
- `packages/react/styles/fruit.css`, `packages/tokens/`
- `apps/web/src/demos/*.jsx`: one example per component; shown on the site and used by the render test
- `apps/web/src/content/components.json`: group, description, guidelines, props per component
- `apps/web/scripts/generate.mjs`: registry (`/r`), MCP data (`/api`), llms.txt, sitemap (all gitignored)
- `packages/mcp/src/core.js`: MCP logic shared by the stdio bin and `worker/index.js`

## Conventions
- License MIT, copyright Fruit Labs; names and logo protected by `TRADEMARK.md`.
- A new component needs: export in `src/index.ts`, a `<Name>Props` interface in `src/types.ts`, a demo, a `components.json` entry, `demos/index.js`.
- Original source was imported once from the claude.ai "Fruit Design" artifact; this repo is now the source of truth.
- Read `apps/web/AGENTS.md` before changing Next.js code.

## Source and tests
- `packages/react/src/*.ts` is the source; public prop types are in `src/types.ts` (no hand-written index.d.ts).
- Built-in user-facing text goes through `useLocale().t` (named `tr` in components). Use CSS logical properties.
- Screenshots: `pnpm build && pnpm test:visual` (baselines in e2e/__screenshots__/<os>; add `--update-snapshots` after intended changes).
- `pnpm test` = unit tests; `pnpm test:e2e` = interaction + axe. Both e2e commands need a fresh `pnpm build`.
