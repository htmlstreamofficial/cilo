import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The tree's core and its parts, one item each: a part depends on the core, never on another
// part. The engine is pinned exactly: the core overrides its internals, written against this version.
export const TREE_COMPONENT = [
  component("tree", {
    title: "Tree",
    description:
      "The tree component's core, an accessible tree view on @headless-tree: useTreeView and Tree draw nested rows with held expansion, selection and focus, lazy children and typeahead.",
    files: ["tree.tsx"],
    deps: ["button", "spinner", "utils"],
    npm: [
      "@headless-tree/core@1.8.0",
      "@headless-tree/react@1.8.0",
      "@base-ui/react",
      "class-variance-authority",
    ],
    docs: "Cilo's tree pins @headless-tree/core and @headless-tree/react to exactly 1.8.0, since its core works with the engine's internals: if this project had another version, its own trees now run on 1.8.0. Keep that version when you update other packages.",
  }),
  component("tree-checkbox", {
    title: "Tree Checkbox",
    description:
      "The tree component's checkbox part: TreeItemCheckbox on the stock Checkbox, folders checking their enabled leaves with mixed states and intents for children not loaded yet.",
    files: ["tree-checkbox.tsx"],
    main: "TreeItemCheckbox",
    deps: ["@cilo/tree", "checkbox", "utils"],
    npm: ["@headless-tree/core@1.8.0"],
  }),
  component("tree-rename", {
    title: "Tree Rename",
    description:
      "The tree component's rename part: TreeItemRename puts the stock Input in place of a row's name on F2 or from a menu, with onRename refusing a name by returning its error.",
    files: ["tree-rename.tsx"],
    main: "TreeItemRename",
    deps: ["@cilo/tree", "input", "utils"],
    npm: ["@headless-tree/core@1.8.0"],
  }),
  component("tree-sortable", {
    title: "Tree Sortable",
    description:
      "The tree component's sortable part: rows move by pointer drag, keyboard or a menu through one set of rules and onMove, with a drop line, an optional grip and spoken moves.",
    files: ["tree-sortable.tsx"],
    main: "TreeDragLine",
    deps: ["@cilo/tree", "button", "utils"],
    npm: ["@headless-tree/core@1.8.0", "class-variance-authority"],
  }),
];
