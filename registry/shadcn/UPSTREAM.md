# Vendored shadcn/ui registry source

A byte-faithful copy of shadcn/ui's own registry source, used only in development: blocks import
these stock primitives to render in Storybook and typecheck. None of it is published —
a consumer's `shadcn add` installs the stock primitive from ui.shadcn.com in their own style, and
Cilo blocks declare it by bare name (`"accordion"`). Never edit these files; refresh by re-copying.

- Repository: https://github.com/shadcn-ui/ui
- Commit: `c2477f311c19982ef6e246085438e6cfec3e35ea` (2026-10-15)
- Copied paths:
  - `apps/v4/registry/bases/base/{ui,hooks,lib}` → `base/`
  - `apps/v4/examples/base` → `base/examples/` (the docs examples: the reference for a block's
    port; nothing imports them)
  - `apps/v4/registry/styles/style-*.css` → `styles/` (the 8 styles' `cn-*` marker rules)
  - `apps/v4/app/(app)/(typeset)/typeset.css` → `typeset/` (shadcn/typeset, the CSS file its docs tell a
    project to copy; Storybook imports it for code-block's typeset example)
- License: MIT, see `LICENSE.md`.

The source imports `@/registry/bases/base/...` and `@/app/(create)/components/icon-placeholder`;
the repo's `tsconfig.json` paths and Storybook's resolver map those to these folders and to
`registry/cilo/shared/lib/icon-placeholder`.
