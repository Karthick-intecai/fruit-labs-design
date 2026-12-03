# Contributing

Issues and pull requests are welcome. Only Fruit Labs maintainers merge into `main`.

1. Fork and create a branch.
2. `pnpm install`, then `pnpm dev`.
3. Run `pnpm build && pnpm test`.
4. Open a pull request that says what changed and why. Check light, dark and a 375px screen.

Forks are welcome too. Please read `TRADEMARK.md` before publishing a changed version.

## Releasing (maintainers)

1. Bump `version` in `packages/react/package.json` and `src/index.ts` (and `packages/mcp` if it changed).
2. Add the changes to `CHANGELOG.md` and replace "not yet published" with the date.
3. `pnpm build && pnpm test && pnpm test:e2e && pnpm test:visual`
4. Publish: `pnpm --filter @fruit-labs/design publish` (and `@fruit-labs/design-mcp`).
5. Tag the published commit `vX.Y.Z` and create a GitHub release with the changelog entry.
6. `pnpm run deploy`
