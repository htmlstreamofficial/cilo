# Cilo Storybook

A local preview of every Cilo block and component. Pick a block in the sidebar, switch the
shadcn style, the colour palette and light or dark mode from the toolbar, then install the
block's source with the shadcn CLI.

The sidebar has two sections:

- **Blocks**: one folder per family (Accordion, Button, Data Table, Select, …), each block an
  example built on the stock shadcn primitives.
- **Components**: Cilo's own components and their parts (beam, chat-composer, data-table,
  event-calendar, file-upload, meter, number-field, payment-card, rating, sortable, stepper,
  thinking-orb, tree, voice-glow, voice-words, working-arc).

## Run it

From the repository root:

```bash
pnpm install
pnpm --filter @cilo/storybook storybook
```

Storybook opens on http://localhost:6006, or on the next free port if 6006 is taken (the
terminal prints the real address). Set `STORYBOOK_PORT` to choose another one.

A static build goes to `storybook/storybook-static/`:

```bash
pnpm --filter @cilo/storybook build-storybook
```

How the app finds the registry's source, how theming works and how to add a story:
[DEVELOPMENT.md](./DEVELOPMENT.md).
