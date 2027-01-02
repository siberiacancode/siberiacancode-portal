# SiberiaCanCode portal

This repository powers [siberiacancode.dev](https://siberiacancode.dev/), including the package catalog, documentation and blog in English and Russian.

## Local development

```sh
pnpm install
pnpm dev
```

Open [the portal](http://localhost:3000/) or [the Russian version](http://localhost:3000/ru/).
Run `pnpm typecheck` to check types and `pnpm build` to generate the static site in `out/`.

## Package documentation

The [Frost landing page](https://siberiacancode.dev/frost/) shows a sample dependency report. The [Frost guide](https://siberiacancode.dev/docs/frost/) covers installation and CLI usage.
Edit [the English guide](content/docs/frost/index.mdx) and [the Russian guide](content/ru/docs/frost/index.mdx) together.

To add a package, register it in `lib/catalog.ts`, add both summaries in `lib/messages/` and include the package in both documentation trees' `meta.json` files.
The catalog supplies the homepage cards, navigation and package selector.

## Design

Open `/design/kit/` to inspect the portal layouts, Open Graph cards and UI kit.
Run `pnpm design` to open the same project in the local Design viewer.

The design in `design/` is the source of truth. Edit the components, UI kit examples and their
instances there first, run `pnpm validate:design`, then implement the changes in the portal.
Keep the layouts in English and place the English and Russian Open Graph cards together
on each page.

Run `pnpm lint:design` to check the UI kit structure, component instances and token bindings in `design/document.json` with the Design ESLint preset.

Run `pnpm build:design` to regenerate the demo. Both `pnpm dev` and `pnpm build` run it automatically. Only the generated viewer and its assets belong in `public/design-kit/`. Keep the CLI and the React viewer on the same package version.
