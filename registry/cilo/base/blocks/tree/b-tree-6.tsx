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

const ROOT = "root";

const OUTLINE: TreeItems = {
  root: {
    name: "Top level",
    children: ["getting-started", "planning", "delivery", "wrap-up"],
  },
  "getting-started": {
    name: "Getting started",
    children: ["welcome", "how-it-works"],
  },
  welcome: { name: "Welcome" },
  "how-it-works": { name: "How this course works" },
  planning: {
    name: "Planning",
    children: ["setting-goals", "choosing-scope", "templates"],
  },
  "setting-goals": { name: "Setting goals" },
  "choosing-scope": { name: "Choosing a scope" },
  templates: { name: "Templates", children: ["project-brief", "timeline"] },
  "project-brief": { name: "Project brief" },
  timeline: { name: "Timeline" },
  delivery: {
    name: "Delivery",
    children: ["kickoff", "weekly-updates", "risks"],
  },
  kickoff: { name: "Running the kickoff" },
  "weekly-updates": { name: "Weekly updates" },
  risks: { name: "Risks", children: ["risk-log", "escalation"] },
  "risk-log": { name: "Risk log" },
  escalation: { name: "Escalation" },
  "wrap-up": { name: "Wrap-up", children: ["retrospective", "final-quiz"] },
  retrospective: { name: "Retrospective" },
  "final-quiz": { name: "Final quiz" },
};

const DEFAULT_EXPANDED = ["planning", "templates"];

const FEATURES = sortableFeatures();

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

// Every module and section in outline order: the places a row can move into.
function folders(items: TreeItems, id = ROOT): string[] {
  return (items[id]?.children ?? []).flatMap((child) =>
    items[child]?.children ? [child, ...folders(items, child)] : [],
  );
}

function SingleBranchSortableTree() {
  const headingId = React.useId();
  const [items, setItems] = React.useState(OUTLINE);
  // expandMode single keeps one open module per level, through every move and its reveal.
  const tree = useTreeView({
    rootId: ROOT,
    items,
    features: FEATURES,
    expandMode: "single",
    defaultExpandedIds: DEFAULT_EXPANDED,
    selectionMode: "none",
    activation: "expand",
    onMove: (move) => setItems((old) => applyMove(old, move)),
  });
  const mover = useTreeMove(tree);
  const targets = [ROOT, ...folders(items)];

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <h3 id={headingId} className="text-sm font-medium">
        Course outline
      </h3>
      <Tree tree={tree} aria-labelledby={headingId} indent={24}>
        {(item) => {
          const id = item.getId();
          const name = item.getItemName();
          const parent = item.getParent()?.getId() ?? ROOT;
          const index = items[parent]?.children?.indexOf(id) ?? 0;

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
                      disabled={!mover.canMoveTo([id], parent, index - 1)}
                      onClick={() => mover.move([id], parent, index - 1)}
                    >
                      Move up
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      disabled={!mover.canMoveTo([id], parent, index + 1)}
                      onClick={() => mover.move([id], parent, index + 1)}
                    >
                      Move down
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuLabel>Move to</DropdownMenuLabel>
                      {targets.map((target) => (
                        <DropdownMenuItem
                          key={target}
                          disabled={
                            target === parent || !mover.canMoveTo([id], target)
                          }
                          onClick={() => mover.move([id], target)}
                        >
                          {items[target]!.name}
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

export { SingleBranchSortableTree };
