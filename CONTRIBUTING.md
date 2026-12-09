# Contributing to Cilo

Thanks for helping. Cilo is a public shadcn registry, so shadcn's own practices come first: check shadcn's docs, its
Base UI examples (vendored in `registry/shadcn/base/examples/`) and the CLI's behaviour before designing a change.

## Setup

```sh
npm install -g pnpm@11   # once; the exact version comes from package.json's packageManager
pnpm install
pnpm --filter @cilo/storybook storybook   # preview while you work
```

## How the registry is built

- `registry/cilo/**/_registry.ts` declare items through the manifest DSL in `registry/cilo/define.ts`
  (`block()`, `component()`); you give a name and what varies (title, description, dependencies), the DSL derives
  the type, paths and targets. Never hand-edit a `registry.json`: `pnpm registry:build` writes them.
- `pnpm registry:build:static` turns the manifests and the source into `r/styles/<style>/<name>.json`, one folder
  per Base UI style, and runs the build's guards (import forms, declared npm packages, icon names, `"use client"`,
  no style markers). A failed build keeps the previous `r/`.
- `r/` and the generated `registry/cilo/base/registry.json` are the product and are committed. After any change to a
  block, a component or a manifest, rebuild them and commit them with your change: CI fails when either differs from
  a fresh build.
- Built items carry `meta.component` (the component a core or part belongs to); blocks taken from shadcn's docs carry
  `meta.shadcnExample` (the example's function name) and, when adapted, `meta.shadcnAdapted` (what changed).

## Updating the vendored shadcn source

`registry/shadcn/` is shadcn/ui's source at the commit named in `registry/shadcn/UPSTREAM.md`; never edit it by hand.
`node .github/scripts/shadcn-drift.mjs [--ref=main]` compares it with shadcn/ui, and `--apply` re-vendors it and
updates `UPSTREAM.md`; then run `pnpm install`, `pnpm typecheck` and `pnpm registry:build:static` and fix what they
report in the blocks.

## Blocks

- A block is one feature of one shadcn primitive, as shadcn's docs examples are. It builds on the **stock** shadcn
  primitive (`import { Button } from "@/components/ui/button"`, listed by bare name in `deps`): never add a `ui/`
  file, copy or restyle a primitive, or add `cn-*` style markers.
- Name it `b-<family>-<n>` and put it in `registry/cilo/base/blocks/<family>/`, with one `block()` call in that
  family's `_registry.ts`. Numbering per family: shadcn's docs examples first, in docs order, then ours, no gaps.
- Content lives in typed constants at the top of the file; the block takes no content props and no children.
- Icons use `IconPlaceholder` with all five libraries (`lucide`, `hugeicons`, `phosphor`, `tabler`, `remixicon`;
  phosphor names end in `Icon`), and a file that draws icons starts with `"use client"`.
- Colors are theme tokens only. A status color (`success`, `warning`, `info`) goes through the block's `cssVars`.
- Imports follow the shadcn CLI's alias rules: `@/components/ui/<stock>`, `@/hooks/<stock>`, `@/lib/utils`, a Cilo
  component's files under `@/components/ui/cilo/<component>/`, and nothing relative but a file of the item's own.
- Add a story under `storybook/stories/<family>/`.

## Cilo components

A component is a core `<component>` plus parts `<component>-<part>` in `registry/cilo/components/<component>/`,
declared with `component()`; a `.tsx` file publishes as `registry:ui`, a `use-*.ts` hook as `registry:hook`. Stories
go in `storybook/stories/components/<component>/`.

## Style and checks

- Prefer short line comments (one or two lines). Relative imports carry no extension, except in
  `packages/registry-meta/src` and `storybook/.storybook`, which Node and Storybook's config loader read directly:
  there they carry `.ts`.
- The root `components.json` exists only for @shadcn/lint (aliases and theme); its `.lint/theme.css` is written by
  `pnpm lint`.
- Before opening a pull request, run:

```sh
pnpm typecheck && pnpm lint && pnpm format:check
pnpm registry:build:static && git status --short r 'registry/**/registry.json'   # commit what changed
pnpm registry:validate && pnpm typecheck:templates && pnpm lint:react
```

## Commits and pull requests

Commit messages start with a type (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `style:`, `perf:`) and
stay short. Keep one change per pull request and include the rebuilt `r/` with it.

## License

By contributing you agree that your contribution is licensed under the [MIT license](./LICENSE).
