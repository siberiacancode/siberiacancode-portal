# siberiacancode-portal

## Design

Open `/design/kit/` to inspect the portal layouts, Open Graph cards and UI kit.
Run `pnpm design` to open the same project in the local Design viewer.

To refresh the board, start the portal with `pnpm dev`, then run these commands in another terminal.

```sh
pnpm exec playwright install chromium
pnpm sync:design http://localhost:3000
pnpm validate:design
```

Sync replaces the generated files in `public/design-kit/`. Edit the portal components or
`scripts/sync-design.mjs` to keep changes across captures. The board contains text layers,
component instances and raster fills for artwork, control surfaces and Open Graph images.
