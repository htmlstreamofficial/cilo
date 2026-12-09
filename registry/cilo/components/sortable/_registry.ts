import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The sortable's core and its part, one item each: the part depends on the core, never the reverse.
// @dnd-kit/core is pinned exactly: the core calls its sensors' cancel, written against this version.
export const SORTABLE_COMPONENT = [
  component("sortable", {
    title: "Sortable",
    description:
      "The sortable component's core: a list, row or grid whose items people reorder by pointer, touch, keyboard or Move controls, with a drag handle, an optional floating copy and spoken moves.",
    files: ["sortable.tsx"],
    deps: ["button", "utils"],
    npm: [
      "@dnd-kit/core@6.3.1",
      "@dnd-kit/sortable",
      "@dnd-kit/modifiers",
      "@dnd-kit/utilities",
      "@base-ui/react",
      "class-variance-authority",
    ],
    docs: "Cilo's sortable pins @dnd-kit/core to exactly 6.3.1, since its core cancels drags through the engine's sensors: if this project had another version, its own drag and drop now runs on 6.3.1. Keep that version when you update other packages.",
  }),
  component("sortable-lists", {
    title: "Sortable Lists",
    description:
      "The sortable component's lists part: items moved within and between several lists, such as a board's lanes, by pointer, touch, keyboard or Move controls, each list ranked by people or held as a set.",
    files: ["sortable-lists.tsx"],
    deps: ["@cilo/sortable", "utils"],
    npm: ["@base-ui/react", "class-variance-authority"],
  }),
];
