import { defineItems } from "#registry/define";

const { block } = defineItems({ variant: "base" });

export const TREE_BLOCKS = [
  block("b-tree-1", {
    title: "Selectable File Tree",
    description:
      "A static site's source files in a single-selection tree: a click or Space selects one node, type icons, indent guides and plus/minus toggles, the selected path under the tree.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree"],
  }),
  block("b-tree-2", {
    title: "Single Open Branch Tree",
    description:
      "A warehouse put-away tree where one branch per level stays open (expandMode single): opening a folder closes its open sibling, and a picked bin's full path reads under the tree.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree"],
  }),
  block("b-tree-3", {
    title: "Outline Navigation Tree",
    description:
      "A design editor's help outline beside the article it opens: rows are actions, not values, the open article is the active row, and the tree sits above the pane on narrow screens.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree"],
  }),
  block("b-tree-4", {
    title: "Multi-Select Download Tree",
    description:
      "A brand asset library in multiple selection mode with Download over every file the selection covers, folders counting their enabled files and one embargoed file left out.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree", "button"],
  }),
  block("b-tree-5", {
    title: "Sortable Numbered Tree",
    description:
      "An employee handbook outline reordered at any depth by drag, Alt+Shift+M and a row menu; each row's number (1, 2.1) comes from its place, so every move renumbers.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree", "@cilo/tree-sortable", "button", "dropdown-menu"],
  }),
  block("b-tree-6", {
    title: "Single Branch Sortable Tree",
    description:
      "A course outline reordered by drag, Alt+Shift+M or a row menu, where one branch per level stays open through every move (expandMode single).",
    categories: ["tree-examples"],
    deps: ["@cilo/tree", "@cilo/tree-sortable", "button", "dropdown-menu"],
  }),
  block("b-tree-7", {
    title: "Checkbox Scope Tree",
    description:
      "A settings form picking what a nightly backup includes as a checkbox tree: folders check their enabled items, a disabled Billing branch never changes, Save hands the ids on.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree", "@cilo/tree-checkbox", "button"],
  }),
  block("b-tree-8", {
    title: "Create and Rename Tree",
    description:
      "A saved-replies library where New folder lands in the selected folder with a unique name, opens for editing at once, and Rename or F2 edits any row the same way.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree", "@cilo/tree-rename", "button"],
  }),
  block("b-tree-9", {
    title: "Lazy Loading Tree",
    description:
      "A company's reporting lines where each manager's team loads when their row opens: a spinner while loading, Retry on a failure, and a snapshot toggle that reloads open teams.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree", "toggle-group"],
  }),
  block("b-tree-10", {
    title: "Nesting Limit Tree",
    description:
      "A store's menu editor kept two levels deep by canDrop: items reorder by drag, Alt+Shift+M and a row menu that nests under the item above or moves out of the parent.",
    categories: ["tree-examples"],
    deps: ["@cilo/tree", "@cilo/tree-sortable", "button", "dropdown-menu"],
  }),
];
