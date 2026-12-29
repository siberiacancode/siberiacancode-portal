<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Portal design

When adding or changing UI, update the shared components, their UI kit examples and the affected layouts in `public/design-kit/` together. For package artwork and icons, check both themes in the Arts and Icons galleries. Run `node scripts/design-artwork.mjs` after artwork changes and `pnpm validate:design` before implementing the site.
