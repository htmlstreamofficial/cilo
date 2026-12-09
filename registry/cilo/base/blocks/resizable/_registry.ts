import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const RESIZABLE_BLOCKS = [
  block("b-resizable-1", {
    title: "Resizable Demo",
    description:
      "A horizontal group whose second panel is a vertical group, every handle with a grip.",
    categories: ["resizable-examples"],
    deps: ["resizable"],
    shadcnExample: "ResizableDemo",
  }),
  block("b-resizable-2", {
    title: "Vertical Resizable",
    description:
      "A vertical panel group with a Header panel at 25% above a Content panel at 75%. A plain divider with no grip drags the boundary between them up and down.",
    categories: ["resizable-examples"],
    deps: ["resizable"],
    shadcnExample: "ResizableVertical",
  }),
  block("b-resizable-3", {
    title: "Resizable with Handle",
    description:
      "A horizontal panel group with a Sidebar panel at 25% beside a Content panel at 75%. `withHandle` draws a visible grip on the divider that resizes them.",
    categories: ["resizable-examples"],
    deps: ["resizable"],
    shadcnExample: "ResizableHandleDemo",
  }),
  block("b-resizable-4", {
    title: "Controlled Resizable",
    description:
      "`onLayoutChange` reads each panel's size by id as the separator moves, and `minSize` (20% and 30%) stops the drag short.",
    categories: ["resizable-examples"],
    deps: ["resizable"],
    shadcnExample: "ResizableControlled",
    shadcnAdapted: "own width and layout classes",
    npm: ["react-resizable-panels"],
  }),
  block("b-resizable-5", {
    title: "Collapsible Resizable Panel",
    description:
      "A side panel that is `collapsible`: dragged below its minSize it snaps shut, and a button collapses or expands it through the panel's `panelRef`, its label following the layout.",
    categories: ["resizable-examples"],
    deps: ["resizable", "button"],
    npm: ["react-resizable-panels"],
  }),
  block("b-resizable-6", {
    title: "Resizable Width Presets",
    description:
      "A resizable preview panel sized in pixels: it reports its width, preset buttons resize it exactly, and the width holds when the window changes.",
    categories: ["resizable-examples"],
    deps: ["resizable", "toggle-group"],
    npm: ["react-resizable-panels"],
  }),
  block("b-resizable-7", {
    title: "Before and After Resizable",
    description:
      "A before/after wipe: each panel clips a full-width layer of the same photo pinned to its own edge, so the separator, named after the before photo whose share it reports, reveals one over the other.",
    categories: ["resizable-examples"],
    deps: ["resizable"],
  }),
  block("b-resizable-8", {
    title: "Resizable Step Controls",
    description:
      "A resizable sidebar whose Narrower and Wider buttons step it 10% at a time from its minimum to its maximum size, so every size a drag reaches is reachable without dragging.",
    categories: ["resizable-examples"],
    deps: ["resizable", "button"],
    npm: ["react-resizable-panels"],
  }),
  block("b-resizable-9", {
    title: "Remembered Resizable Layout",
    description:
      "A resizable layout remembered in localStorage once a drag or key press ends, restored after mount only when the saved layout fits these panels, with a Reset layout button.",
    categories: ["resizable-examples"],
    deps: ["resizable", "button"],
    npm: ["react-resizable-panels"],
  }),
  block("b-resizable-10", {
    title: "Resizable That Stacks When Narrow",
    description:
      "Resizable panels that stack when narrow: once the two panels' minimum widths no longer fit side by side the group turns vertical, keeping the note typed in it.",
    categories: ["resizable-examples"],
    deps: ["resizable", "textarea", "label", "utils"],
  }),
  block("b-resizable-11", {
    title: "Locked Resizable Layout",
    description:
      "A resizable layout with a Lock layout toggle that disables dragging and arrow keys on the group and both separators, while the panels stay usable.",
    categories: ["resizable-examples"],
    deps: ["resizable", "button"],
  }),
  block("b-resizable-12", {
    title: "Resizable Panels That Scroll",
    description:
      "A source and an output panel, each its own keyboard-focusable scroll region: long lines scroll inside their panel instead of widening the group, keeping their scroll position while resized.",
    categories: ["resizable-examples"],
    deps: ["resizable"],
  }),
];
