import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tree,
  TreeItem,
  TreeItemActions,
  TreeItemIndicator,
  TreeItemLabel,
  useTreeView,
} from "@/components/ui/cilo/tree/tree";
import type { TreeItems, TreeView } from "@/components/ui/cilo/tree/tree";
import {
  renameFeatures,
  TreeItemRename,
} from "@/components/ui/cilo/tree/tree-rename";

const FEATURES = renameFeatures();

const FILES: TreeItems = {
  root: { name: "project", children: ["app", "routes", "readme"] },
  app: { name: "app", children: ["layout", "page"] },
  layout: { name: "layout.tsx" },
  page: { name: "page.tsx" },
  routes: { name: "routes", children: ["about", "index", "pricing"] },
  about: { name: "about.tsx" },
  index: { name: "index.tsx" },
  pricing: { name: "pricing.tsx" },
  readme: { name: "README.md" },
};

function parentOf(items: TreeItems, id: string) {
  return Object.keys(items).find((key) => items[key]!.children?.includes(id));
}

function RowMenu({
  name,
  canRename,
  onRename,
}: {
  name: string;
  canRename: boolean;
  onRename: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon-xs" />}
        aria-label={`Actions for ${name}`}
      >
        <IconPlaceholder
          lucide="MoreHorizontalIcon"
          hugeicons="MoreHorizontalCircle01Icon"
          phosphor="DotsThreeOutlineIcon"
          tabler="IconDots"
          remixicon="RiMoreLine"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem disabled={!canRename} onClick={onRename}>
          Rename
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function RenameRows({ tree, label }: { tree: TreeView; label: string }) {
  return (
    <Tree tree={tree} label={label} className="w-80">
      {(item) => (
        <TreeItem item={item}>
          <TreeItemIndicator />
          {item.isRenaming() ? <TreeItemRename /> : <TreeItemLabel />}
          <TreeItemActions>
            <RowMenu
              name={item.getItemName()}
              canRename={item.canRename()}
              onRename={() => item.startRenaming()}
            />
          </TreeItemActions>
        </TreeItem>
      )}
    </Tree>
  );
}

// F2 on a row, or Rename in its menu: Enter keeps the new name, Escape the old one.
function DefaultDemo() {
  const [items, setItems] = React.useState(FILES);
  const [last, setLast] = React.useState("");
  const tree = useTreeView({
    rootId: "root",
    items,
    features: FEATURES,
    defaultExpandedIds: ["routes"],
    canRename: (id) => id !== "readme",
    onRename: (id, value) => {
      setItems((old) => ({ ...old, [id]: { ...old[id]!, name: value } }));
      setLast(`${items[id]?.name} → ${value}`);
    },
  });

  return (
    <div className="flex flex-col gap-3">
      <RenameRows tree={tree} label="Project files" />
      <p className="text-sm text-muted-foreground">
        Last rename: {last || "none"} (README.md is locked)
      </p>
    </div>
  );
}

// onRename returns a message for a name a sibling already has, or an empty one: the draft stays.
function ValidationDemo() {
  const [items, setItems] = React.useState(FILES);
  const tree = useTreeView({
    rootId: "root",
    items,
    features: FEATURES,
    defaultExpandedIds: ["routes"],
    onRename: (id, value) => {
      const name = value.trim();
      if (!name) return "Enter a name.";
      const parent = parentOf(items, id);
      const siblings = parent ? (items[parent]!.children ?? []) : [];
      if (siblings.some((x) => x !== id && items[x]!.name === name))
        return `A file named ${name} already exists.`;
      setItems((old) => ({ ...old, [id]: { ...old[id]!, name } }));
    },
  });

  return (
    <div className="flex flex-col gap-3">
      <RenameRows tree={tree} label="Routes" />
      <p className="text-sm text-muted-foreground">
        Try renaming about.tsx to index.tsx.
      </p>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Tree/Rename",
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <DefaultDemo /> };

export const Validation: Story = { render: () => <ValidationDemo /> };
