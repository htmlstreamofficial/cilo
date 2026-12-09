import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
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
import type { TreeItems, TreeMove } from "@/components/ui/cilo/tree/tree";
import {
  checkboxFeatures,
  TreeItemCheckbox,
} from "@/components/ui/cilo/tree/tree-checkbox";
import {
  sortableFeatures,
  TreeDragHandle,
  TreeDragLine,
  useTreeMove,
} from "@/components/ui/cilo/tree/tree-sortable";

const FEATURES = sortableFeatures();
const CHECKBOX_FEATURES = [...checkboxFeatures(), ...sortableFeatures()];

const DOCS: TreeItems = {
  root: { name: "Workspace", children: ["roadmap", "drafts", "archive"] },
  roadmap: { name: "Roadmap", children: ["q3", "q4", "hiring"] },
  q3: { name: "Q3 goals" },
  q4: { name: "Q4 goals" },
  hiring: { name: "Hiring plan" },
  drafts: { name: "Drafts", children: ["launch", "pricing"] },
  launch: { name: "Launch notes" },
  pricing: { name: "Pricing ideas" },
  archive: { name: "Archive (locked)", disabled: true, children: ["2024"] },
  "2024": { name: "2024 review" },
};

// The consumer's half of a move: the ids leave their parents and land at index.
function applyMove(items: TreeItems, { ids, parentId, index }: TreeMove) {
  const next: TreeItems = {};
  for (const [key, node] of Object.entries(items))
    next[key] = node.children?.some((id) => ids.includes(id))
      ? { ...node, children: node.children.filter((id) => !ids.includes(id)) }
      : node;
  const children = [...(next[parentId]!.children ?? [])];
  children.splice(index, 0, ...ids);
  next[parentId] = { ...next[parentId]!, children };

  return next;
}

function folders(items: TreeItems) {
  return Object.keys(items).filter((id) => Array.isArray(items[id]!.children));
}

// Drag a row between others or onto a folder; Alt+Shift+M moves the focused row by keyboard.
function DefaultDemo() {
  const [items, setItems] = React.useState(DOCS);
  const [last, setLast] = React.useState("");
  const tree = useTreeView({
    rootId: "root",
    items,
    features: FEATURES,
    defaultExpandedIds: ["roadmap"],
    onMove: (move) => {
      setItems((old) => applyMove(old, move));
      setLast(`${move.ids.join(", ")} → ${move.parentId} at ${move.index}`);
    },
  });

  return (
    <div className="flex flex-col gap-3">
      <Tree tree={tree} label="Documents" className="w-80">
        {(item) => (
          <TreeItem item={item}>
            <TreeDragHandle />
            <TreeItemIndicator />
            <TreeItemLabel />
          </TreeItem>
        )}
      </Tree>
      <TreeDragLine tree={tree} />
      <p className="text-sm text-muted-foreground">
        Last move: {last || "none"}
      </p>
    </div>
  );
}

// Checked state is derived from the items, so a moved leaf keeps its own check and the
// folders it left and joined recompute theirs.
function WithCheckboxesDemo() {
  const [items, setItems] = React.useState(DOCS);
  const tree = useTreeView({
    rootId: "root",
    items,
    features: CHECKBOX_FEATURES,
    selectionMode: "none",
    defaultExpandedIds: ["roadmap", "drafts"],
    defaultCheckedIds: ["q3", "launch"],
    onMove: (move) => setItems((old) => applyMove(old, move)),
  });

  return (
    <>
      <Tree tree={tree} label="Documents to publish" className="w-80">
        {(item) => (
          <TreeItem item={item}>
            <TreeItemIndicator />
            <TreeItemCheckbox />
            <TreeItemLabel />
          </TreeItem>
        )}
      </Tree>
      <TreeDragLine tree={tree} />
    </>
  );
}

// No drag at all: each row's menu moves it by keyboard or straight into a folder, the route
// touch screens take.
function MoveMenuDemo() {
  const [items, setItems] = React.useState(DOCS);
  const tree = useTreeView({
    rootId: "root",
    items,
    features: FEATURES,
    defaultExpandedIds: ["roadmap", "drafts"],
    onMove: (move) => setItems((old) => applyMove(old, move)),
  });
  const mover = useTreeMove(tree);

  return (
    <Tree tree={tree} label="Documents" className="w-80">
      {(item) => {
        const id = item.getId();
        const name = item.getItemName();

        return (
          <TreeItem item={item}>
            <TreeItemIndicator />
            <TreeItemLabel />
            <TreeItemActions>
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
                <DropdownMenuContent
                  align="end"
                  className="w-52"
                  // After Move, focus stays on the picked-up row, not on the trigger.
                  finalFocus={() => !tree.getState().dnd}
                >
                  <DropdownMenuItem
                    disabled={tree.isDisabled(id)}
                    onClick={() => mover.startKeyboardMove([id])}
                  >
                    Move
                    <DropdownMenuShortcut>Alt+Shift+M</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Move to</DropdownMenuLabel>
                    {folders(items).map((folder) => (
                      <DropdownMenuItem
                        key={folder}
                        disabled={!mover.canMoveTo([id], folder)}
                        onClick={() => mover.move([id], folder)}
                      >
                        {items[folder]!.name}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </TreeItemActions>
          </TreeItem>
        );
      }}
    </Tree>
  );
}

const meta: Meta = {
  title: "Components/Tree/Sortable",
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

export const WithCheckboxes: Story = { render: () => <WithCheckboxesDemo /> };

export const MoveMenu: Story = { render: () => <MoveMenuDemo /> };
