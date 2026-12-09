# Developing the Storybook

`@cilo/storybook` renders the registry's source straight from disk: blocks from
`registry/cilo/base/blocks/`, Cilo components from `registry/cilo/components/`, both on the
vendored stock shadcn primitives in `registry/shadcn/`. Story files hold no copy of component
code, only an import and a short usage example, so what you see is what `shadcn add` installs.

## Prerequisites

- Node.js 22.18 or newer
- pnpm 11 (`npm install -g pnpm@11`; pnpm 10 or newer switches to the exact version in the root `package.json`'s
  `packageManager` by itself)

The app is a member of the repository's pnpm workspace: install once from the root.

```bash
pnpm install
```

## Running it

```bash
cd storybook
pnpm storybook
```

The dev server starts on port 6006, or on the next free port up to 6099 when 6006 is taken;
the terminal prints the address it chose. `STORYBOOK_PORT` sets another starting port, from the
shell or from `storybook/.env.local` (gitignored):

```bash
STORYBOOK_PORT=7007 pnpm storybook
```

From the repository root the same scripts run with `pnpm --filter @cilo/storybook <script>`.

## Scripts

| Command                         | What it does                                                                                             |
| ------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `pnpm storybook`                | Starts the dev server. Runs `generate` first.                                                            |
| `pnpm build-storybook`          | Writes a static build to `storybook-static/` (gitignored). Runs `generate` first.                        |
| `pnpm typecheck`                | Type-checks the config, scripts and stories.                                                             |
| `pnpm generate`                 | Runs `generate:css`, then `generate:blocks`.                                                             |
| `pnpm generate:css`             | Writes `.storybook/registry.generated.css` from the registry's manifests (see "Theming").                |
| `pnpm generate:blocks`          | Writes `.storybook/blocks.generated.json`: the source file behind each import of an installed Cilo file. |
| `pnpm lint` (repo root)         | Runs Oxlint over the workspace, this app included, with the root `.oxlintrc.json`.                       |
| `pnpm format:check` (repo root) | Checks the whole workspace against the root Prettier config; `pnpm format` writes the fixes.             |

## Project layout

```
storybook/
├── .storybook/
│   ├── main.ts                     — the config: story glob, Tailwind and the registry resolver as Vite plugins
│   ├── preview.ts                  — imports tailwind.css, adds the sidebar's block order to preview-config.ts
│   ├── preview-config.ts           — the Style / Theme / Mode toolbars, their decorator and the stock TooltipProvider
│   ├── tailwind.css                — Tailwind v4 entry: tw-animate-css, shadcn/tailwind.css, typeset, the generated CSS, the base layer
│   ├── registry-resolver.ts        — the "@/…" alias over an ordered list of source folders (pure functions)
│   ├── registry-resolver-plugin.ts — the Vite plugin around it
│   ├── registry.generated.css      — written by generate:css (gitignored)
│   └── blocks.generated.json       — written by generate:blocks (gitignored)
├── stories/
│   ├── lib/                        — themes.ts (palette names), document-classes.ts (the <html> classes), the toasters
│   ├── <family>/                   — one story file per block, mirroring registry/cilo/base/blocks/<family>/
│   └── components/<component>/     — one story file per component part, mirroring registry/cilo/components/<component>/
└── scripts/
    ├── registry-items.ts           — loads the registry's authored manifest (registry/cilo/base/_registry.ts)
    ├── registry-css.ts             — generateRegistryCss(), a pure function
    ├── generate-registry-css.ts    — writes registry.generated.css
    ├── generate-blocks.ts          — writes blocks.generated.json
    ├── free-port.ts                — finds the first free port from the preferred one
    └── storybook-dev.ts            — starts `storybook dev` on that port
```

## How component resolution works

Stories import blocks through the `@/blocks/…` alias:

```ts
import { SelectDemo } from "@/blocks/select/b-select-1";
```

Inside the registry, imports are written exactly as a consumer's project reads them after
`shadcn add`. `.storybook/main.ts` and `registry-resolver.ts` map them back to the source:

- `@/components/ui/<name>`, a stock primitive, resolves to `registry/shadcn/base/ui/`;
- `@/components/cilo/<name>` (a block) and `@/components/ui/cilo/<component>/<file>`,
  `@/hooks/cilo/…`, `@/lib/cilo/…` (a component's files) resolve through
  `.storybook/blocks.generated.json` to the item's source file;
- any other `@/…` path (`@/lib/utils`, `@/blocks/…`, `@/hooks/…`) is tried in
  `registry/shadcn/base/`, then `registry/cilo/base/`, then `registry/cilo/shared/`.

This follows the `paths` in this app's `tsconfig.json`, so an import compiles the same way in `tsc`,
in Storybook and in a consumer's app.

The registry has no `package.json` of its own: its bare imports (`react`, `@base-ui/react/*`,
`recharts`, …) resolve from the repository root's `node_modules`, the same packages this app
links to through the one workspace lockfile. Only `react` and `react-dom` are listed here, as
Storybook's peers, and `main.ts` dedupes them so React never loads twice.

## Theming

Three toolbar controls apply to every story through a decorator in
`.storybook/preview-config.ts`. It sets classes on `<html>`, so portalled popups (Select,
Popover, Calendar) follow too.

- **Style** (paintbrush): which of shadcn's 8 stock styles
  (`registry/shadcn/styles/style-*.css`) shapes the stock primitives; `nova` by default. In a
  consumer's project the style is the one their primitives were installed with: blocks carry
  none of it.
- **Theme** (circle): which colour palette applies. `cilo` is the default; `greige`, `neutral`,
  `stone`, `zinc`, `mauve`, `olive`, `mist`, `taupe`, `sand`, `slate` and `sage` are the
  alternatives (`registry/cilo/shared/themes/`). These are the same `cssVars` a
  `shadcn add @cilo/<palette>` merges into a consumer's CSS.
- **Mode** (sun): light or dark.

`pnpm generate:css` writes `.storybook/registry.generated.css` from the registry's manifests:
the folders Tailwind scans, the 8 style imports, every palette's tokens, each item's own
`cssVars` (the status `success`, `warning` and `info` tokens among them) and the `@theme inline`
mapping that makes them runtime variables. Never edit it by hand: the next run overwrites it.
A new palette in the registry's themes needs no change here.

## Adding a story

Every block and every component part gets a story file named after it.

1. Create `stories/<family>/<name>.stories.tsx` for a block, or
   `stories/components/<component>/<name>.stories.tsx` for a component part:

   ```tsx
   import type { Meta, StoryObj } from "@storybook/react-vite";

   import { ThingDemo } from "@/blocks/thing/b-thing-1";

   const meta: Meta<typeof ThingDemo> = {
     title: "Blocks/Thing/ThingDemo",
     component: ThingDemo,
   };

   export default meta;
   type Story = StoryObj<typeof ThingDemo>;

   export const Default: Story = {};
   ```

2. Titles:
   - a block: `Blocks/<Family>/<ExportName>`, always under its family's folder, even for a
     family with a single block (`Blocks/Select/SelectDemo`);
   - a component part: `Components/<Component>/<Part>`, the core titled `Core`
     (`Components/Data Table/Core`); more stories for a part go in
     `<name>.<variant>.stories.tsx` beside it (`stepper.routes.stories.tsx`,
     `Components/Stepper/Routes`).
3. Comment a story only for a fact local to it (why one value is left out, why it composes JSX
   instead of rendering the bare component), not to restate how the alias or theming works.
4. Run `pnpm storybook`, open the story and check it renders with no console errors.

When an item leaves the registry, its story files go too: the stories track the registry one
to one. The sidebar keeps block order (`b-x-2` before `b-x-10`) through the `storySort` in
`preview.ts`.

## Editing a component

To change how something looks or behaves, edit its source: `registry/cilo/base/blocks/<family>/`
for a block, `registry/cilo/components/<component>/` for a component part. Storybook reloads on
save. The stock primitives under `registry/shadcn/` are vendored from shadcn and never edited.
If you rename an export or change its props, update the story to match.

## Troubleshooting

- **"Extensionless imports detected" on startup**: Storybook's config loader needs explicit
  `.ts` extensions on relative imports in every file it reaches from `main.ts`
  (`.storybook/*.ts` and `packages/registry-meta/src/*.ts`).
- **A story crashes with `Cannot read properties of null (reading 'useContext')`**: two copies
  of React are loaded. `pnpm why react` from the root shows which package resolved another
  version; align the ranges and reinstall.
- **"Open in editor" fails with `spawn code ENOENT`**: Storybook shells out to VS Code's `code`
  CLI; put it on your `PATH` (VS Code: "Shell Command: Install 'code' command in PATH").
- **The port is not 6006**: another process holds it; the terminal prints the port Storybook
  took instead.
