"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Tree,
  TreeItem,
  TreeItemActions,
  TreeItemGuides,
  TreeItemIndicator,
  TreeItemLabel,
  useTreeView,
  type TreeItems,
  type TreeMove,
} from "@/components/ui/cilo/tree/tree";
import {
  sortableFeatures,
  TreeDragLine,
  TreeMoveAnnouncer,
  useTreeMove,
} from "@/components/ui/cilo/tree/tree-sortable";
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

type Place = {
  parentId: string;
  index: number;
  number: string;
};

const FEATURES = sortableFeatures();

const ROOT = "root";

const HANDBOOK: TreeItems = {
  root: {
    name: "Handbook",
    children: [
      "welcome",
      "working-here",
      "pay-and-benefits",
      "conduct",
      "leaving",
    ],
  },
  welcome: { name: "Welcome" },
  "working-here": {
    name: "Working here",
    children: ["hours-and-leave", "remote-work", "equipment"],
  },
  "hours-and-leave": { name: "Hours and leave" },
  "remote-work": { name: "Remote work" },
  equipment: { name: "Equipment" },
  "pay-and-benefits": {
    name: "Pay and benefits",
    children: ["payroll-dates", "pension", "health-cover"],
  },
  "payroll-dates": { name: "Payroll dates" },
  pension: { name: "Pension" },
  "health-cover": { name: "Health cover" },
  conduct: {
    name: "Conduct",
    children: ["code-of-conduct", "reporting-concerns"],
  },
  "code-of-conduct": { name: "Code of conduct" },
  "reporting-concerns": { name: "Reporting concerns" },
  leaving: { name: "Leaving" },
};

const OPEN = ["working-here"];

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

// Each row's parent, index and number (1, 2.1, 2.1.3) read off the record, so every move
// renumbers what it touches; sections in outline order for the Move to list.
function outline(items: TreeItems) {
  const places = new Map<string, Place>();
  const sections: string[] = [];
  function walk(parentId: string, prefix: string) {
    (items[parentId]?.children ?? []).forEach((id, index) => {
      const number = `${prefix}${index + 1}`;
      places.set(id, { parentId, index, number });
      if (!Array.isArray(items[id]?.children)) return;
      sections.push(id);
      walk(id, `${number}.`);
    });
  }
  walk(ROOT, "");

  return { places, sections };
}

function SortableNumberedTree() {
  const headingId = React.useId();
  const [items, setItems] = React.useState(HANDBOOK);
  const tree = useTreeView({
    rootId: ROOT,
    items,
    features: FEATURES,
    selectionMode: "none",
    activation: "expand",
    defaultExpandedIds: OPEN,
    onMove: (move) => setItems((current) => applyMove(current, move)),
  });
  const mover = useTreeMove(tree);
  const { places, sections } = outline(items);

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <h3 id={headingId} className="text-sm font-medium">
        Handbook
      </h3>
      <Tree tree={tree} aria-labelledby={headingId} indent={24}>
        {(item) => {
          const id = item.getId();
          const name = item.getItemName();
          const { parentId, index, number } = places.get(id)!;

          return (
            <TreeItem item={item}>
              <TreeItemGuides />
              <TreeItemIndicator>
                <IconPlaceholder
                  lucide="PlusIcon"
                  tabler="IconPlus"
                  hugeicons="PlusSignIcon"
                  phosphor="PlusIcon"
                  remixicon="RiAddLine"
                  className="size-4 group-data-open/tree-item:hidden"
                />
                <IconPlaceholder
                  lucide="MinusIcon"
                  tabler="IconMinus"
                  hugeicons="MinusSignIcon"
                  phosphor="MinusIcon"
                  remixicon="RiSubtractLine"
                  className="size-4 group-data-closed/tree-item:hidden"
                />
              </TreeItemIndicator>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                {number}
              </span>
              <TreeItemLabel />
              <TreeItemActions>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={<Button variant="ghost" size="icon-xs" />}
                    aria-label={`Actions for ${name}`}
                  >
                    <IconPlaceholder
                      lucide="MoreHorizontalIcon"
                      tabler="IconDots"
                      hugeicons="MoreHorizontalCircle01Icon"
                      phosphor="DotsThreeOutlineIcon"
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
                      onClick={() => mover.startKeyboardMove([id])}
                    >
                      Move
                      <DropdownMenuShortcut>Alt+Shift+M</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      disabled={!mover.canMoveTo([id], parentId, index - 1)}
                      onClick={() => mover.move([id], parentId, index - 1)}
                    >
                      Move up
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      disabled={!mover.canMoveTo([id], parentId, index + 1)}
                      onClick={() => mover.move([id], parentId, index + 1)}
                    >
                      Move down
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>Move to</DropdownMenuLabel>
                      {[ROOT, ...sections].map((target) => (
                        <DropdownMenuItem
                          key={target}
                          // The current parent is no move: the rules allow it, the menu does not.
                          disabled={
                            target === parentId ||
                            !mover.canMoveTo([id], target)
                          }
                          onClick={() => mover.move([id], target)}
                        >
                          {target === ROOT ? "Top level" : items[target]!.name}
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
      <TreeDragLine tree={tree} />
      <TreeMoveAnnouncer tree={tree} />
    </div>
  );
}

export { SortableNumberedTree };
