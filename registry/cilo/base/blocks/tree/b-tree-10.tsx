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
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Place = {
  parentId: string;
  index: number;
};

const FEATURES = sortableFeatures();

const ROOT = "root";

// Top items always hold an array (an empty one still takes sub-items); sub-items hold none.
const MENU: TreeItems = {
  root: {
    name: "Main menu",
    children: ["shop", "collections", "sale", "about", "journal"],
  },
  shop: {
    name: "Shop",
    children: ["new-in", "clothing", "shoes", "accessories"],
  },
  "new-in": { name: "New in" },
  clothing: { name: "Clothing" },
  shoes: { name: "Shoes" },
  accessories: { name: "Accessories" },
  collections: {
    name: "Collections",
    children: ["summer-2026", "workwear", "gifts-under-50"],
  },
  "summer-2026": { name: "Summer 2026" },
  workwear: { name: "Workwear" },
  "gifts-under-50": { name: "Gifts under £50" },
  sale: { name: "Sale", children: [] },
  about: { name: "About", children: ["our-story", "stores", "careers"] },
  "our-story": { name: "Our story" },
  stores: { name: "Stores" },
  careers: { name: "Careers" },
  journal: { name: "Journal", children: [] },
};

const OPEN = ["shop"];

// The consumer's half of a move, which also keeps the record two levels deep: a node landing
// at the top level holds an array, one landing under a top item holds none.
function applyMove(items: TreeItems, { ids, parentId, index }: TreeMove) {
  const next: TreeItems = {};
  for (const [key, node] of Object.entries(items))
    next[key] = node.children?.some((id) => ids.includes(id))
      ? { ...node, children: node.children.filter((id) => !ids.includes(id)) }
      : node;
  const children = [...(next[parentId]!.children ?? [])];
  children.splice(index, 0, ...ids);
  next[parentId] = { ...next[parentId]!, children };
  for (const id of ids) {
    const { children: own, ...node } = next[id]!;
    next[id] = parentId === ROOT ? { ...node, children: own ?? [] } : node;
  }

  return next;
}

// Each row's parent and index, read off the record for Move up, Move down and Move out of.
function places(items: TreeItems) {
  const map = new Map<string, Place>();
  (items[ROOT]?.children ?? []).forEach((top, index) => {
    map.set(top, { parentId: ROOT, index });
    (items[top]?.children ?? []).forEach((id, child) =>
      map.set(id, { parentId: top, index: child }),
    );
  });

  return map;
}

function NestingLimitTree() {
  const headingId = React.useId();
  const [items, setItems] = React.useState(MENU);
  const tops = items[ROOT]?.children ?? [];
  // Into the top level always; under a top item only nodes that hold no sub-items.
  const tree = useTreeView({
    rootId: ROOT,
    items,
    features: FEATURES,
    selectionMode: "none",
    activation: "expand",
    defaultExpandedIds: OPEN,
    canDrop: ({ ids, parentId }) =>
      parentId === ROOT ||
      (tops.includes(parentId) &&
        ids.every((id) => !items[id]?.children?.length)),
    onMove: (move) => setItems((current) => applyMove(current, move)),
  });
  const mover = useTreeMove(tree);
  const placeOf = places(items);

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <h3 id={headingId} className="text-sm font-medium">
        Main menu
      </h3>
      <Tree tree={tree} aria-labelledby={headingId} indent={24}>
        {(item) => {
          const id = item.getId();
          const name = item.getItemName();
          const { parentId, index } = placeOf.get(id)!;
          const previous = parentId === ROOT ? tops[index - 1] : undefined;
          const parent = parentId === ROOT ? undefined : parentId;

          return (
            <TreeItem item={item}>
              <TreeItemGuides />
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
                    {previous ? (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          disabled={!mover.canMoveTo([id], previous)}
                          onClick={() => mover.move([id], previous)}
                        >
                          Nest under {items[previous]!.name}
                        </DropdownMenuItem>
                      </>
                    ) : null}
                    {parent ? (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() =>
                            mover.move([id], ROOT, tops.indexOf(parent) + 1)
                          }
                        >
                          Move out of {items[parent]!.name}
                        </DropdownMenuItem>
                      </>
                    ) : null}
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

export { NestingLimitTree };
