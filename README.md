# Cilo
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-htmlstreamofficial-cilo-c50e517e/badge.svg)](https://www.tensorblock.co/mcp/servers/github-htmlstreamofficial-cilo-c50e517e)


Cilo is an open-source [shadcn](https://ui.shadcn.com) registry for projects on **Base UI**: React blocks you install
as source with the shadcn CLI, Cilo components built from parts, and color palettes. This repository holds the
registry's source, the scripts that build it into installable JSON (`r/`), and a Storybook to try every item.

## What is in the registry

- **Blocks**, named `b-<family>-<number>` (`b-data-table-1`, `b-date-picker-3`): one feature of a shadcn primitive
  each. A family starts with shadcn's own Base UI docs examples, followed by Cilo's. Blocks build on the stock
  shadcn components in your project (`@/components/ui/<name>`) and never replace them.
- **Cilo components**, a core plus optional parts (`data-table` and `data-table-pagination`, `tree` and
  `tree-checkbox`): data-table (TanStack Table), stepper, tree, number-field, meter, rating, file-upload, sortable,
  thinking-orb, beam, voice-glow, working-arc, chat-composer and voice-words. They install under
  `components/cilo/<component>/`, beside the blocks and apart from the stock primitives (a hook under
  `hooks/cilo/<component>/`, a helper under `lib/cilo/<component>/`).
- **Palettes**: `cilo` (the default), `greige`, `neutral`, `stone`, `zinc`, `mauve`, `olive`, `mist`, `taupe`,
  `sand`, `slate` and `sage`. A palette sets light and dark color tokens; radius and geometry come from your shadcn
  style.

Every item is published for the eight Base UI styles: `base-nova`, `base-vega`, `base-maia`, `base-lyra`,
`base-mira`, `base-luma`, `base-sera` and `base-rhea`. Radix UI, React Aria and the older `new-york` and `default`
styles are not supported.

## Requirements

- Node.js 22.18 or newer and pnpm 11 (`npm install -g pnpm@11`; pnpm 10 or newer switches to the exact version in
  `package.json`'s `packageManager` by itself).
- In the project you install into: React 19, Tailwind CSS 4, a shadcn project on Base UI, shadcn CLI 4.7 or newer.

## Build and serve the registry

```sh
pnpm install
pnpm registry:build:static   # registry source -> r/styles/<style>/<name>.json
pnpm registry:serve          # serves r/ at http://localhost:4000/r/
```

`r/` is committed, so a fresh clone can serve it before building. `registry:serve` takes another port with
`--port 4100` or `PORT=4100`; use the same port in the `@cilo` URL below (the server prints the exact line). `pnpm registry:watch` rebuilds `r/` on every change under the registry source.

## Install items into your project

Create a Base UI project, or use one you have:

```sh
npx shadcn@latest init -t next --base base --preset nova --name my-app
cd my-app
```

Merge this `registries` entry into its `components.json`, keeping the other fields. Leave `{style}` and `{name}`
literal: the CLI fills them in from your project's style and the item you ask for.

```json
{
  "registries": {
    "@cilo": "http://localhost:4000/r/styles/{style}/{name}.json"
  }
}
```

Keep the key `@cilo`: items built on a Cilo component (the data-table, tree and stepper parts and the blocks that use
them) name it as `@cilo/<component>` in their `registryDependencies`.

With `pnpm registry:serve` running, add a palette and a block:

```sh
npx shadcn@latest add @cilo/cilo
npx shadcn@latest add @cilo/b-data-table-1 --dry-run
npx shadcn@latest add @cilo/b-data-table-1
```

Read the dry run before installing; use `--overwrite` only after saving your changes. The CLI installs the shadcn
components and npm packages the item needs, merges its CSS variables and writes its icons in your project's icon
library. With the default aliases a block lands in `components/cilo/<name>.tsx`; import it by its exported name:

```tsx
import { PaymentsDataTable } from "@/components/cilo/b-data-table-1";

export default function PaymentsPage() {
  return <PaymentsDataTable />;
}
```

In a pnpm monorepo the CLI adds npm packages to the UI package while Cilo's files land in the app: add the item's
packages to the app too (`pnpm --filter <app> add …`).

A block keeps its sample content in typed constants at the top of its file: edit them to make it yours. To see
what an item installs before adding it, or to find one:

```sh
npx shadcn@latest view @cilo/b-data-table-1
npx shadcn@latest search @cilo -q "date range"
```

To update an installed item, compare first (`npx shadcn@latest add @cilo/<name> --diff <file>`) and merge what you
want: `--overwrite` replaces files and can discard your edits.

## Storybook

```sh
pnpm --filter @cilo/storybook storybook
```

It serves at http://localhost:6006 (or the next free port, which it prints; open it in your browser) and renders the registry source straight
from disk: every block under `Blocks/<family>` and every Cilo component part under `Components/<component>`, in each
of the eight styles, every palette, and light and dark mode. `pnpm --filter @cilo/storybook build-storybook` writes a
static build to `storybook/storybook-static/`.

## Repository layout

```
registry/cilo/      the registry source: blocks, Cilo components, palettes, the manifest DSL
registry/shadcn/    shadcn's own Base UI source, vendored as the stock primitives blocks build on (MIT, never edited)
scripts/            the build (registry:build, registry:build:static), its guards, registry:serve
packages/           @cilo/registry-meta: the registry's axes and layout constants
r/                  the built registry, committed
storybook/          the Storybook
```

## Checks

```sh
pnpm typecheck && pnpm lint && pnpm format:check
pnpm registry:validate      # shadcn's own validator over every manifest and built catalog
pnpm typecheck:templates    # published files under shadcn's strictest project templates
pnpm lint:react             # published files under the eslint config create-next-app writes
```

CI runs these, checks that the committed `r/` matches a fresh build, and builds the Storybook.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

Copyright 2026 by Preline Labs Ltd. Released under the [MIT](./LICENSE) license. `registry/shadcn/` is shadcn/ui's source under its own MIT license.
