"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Tree,
  TreeItem,
  TreeItemGuides,
  TreeItemIndicator,
  TreeItemLabel,
  useTreeView,
  type TreeItems,
} from "@/components/ui/cilo/tree/tree";

type Location = { kind: "site" | "zone" | "aisle" | "bin" };

const ITEMS: TreeItems<Location> = {
  root: { name: "Network", children: ["leeds", "bristol"] },
  leeds: {
    name: "Leeds DC",
    data: { kind: "site" },
    children: ["leeds-ambient", "leeds-chilled"],
  },
  "leeds-ambient": {
    name: "Ambient",
    data: { kind: "zone" },
    children: ["aisle-01", "aisle-02"],
  },
  "aisle-01": {
    name: "Aisle 01",
    data: { kind: "aisle" },
    children: ["A-01-01", "A-01-02", "A-01-03", "A-01-04"],
  },
  "A-01-01": { name: "A-01-01", data: { kind: "bin" } },
  "A-01-02": { name: "A-01-02", data: { kind: "bin" } },
  "A-01-03": { name: "A-01-03", data: { kind: "bin" } },
  "A-01-04": { name: "A-01-04", data: { kind: "bin" } },
  "aisle-02": {
    name: "Aisle 02",
    data: { kind: "aisle" },
    children: ["A-02-01", "A-02-02", "A-02-03"],
  },
  "A-02-01": { name: "A-02-01", data: { kind: "bin" } },
  "A-02-02": { name: "A-02-02", data: { kind: "bin" } },
  "A-02-03": { name: "A-02-03", data: { kind: "bin" } },
  "leeds-chilled": {
    name: "Chilled",
    data: { kind: "zone" },
    children: ["aisle-07"],
  },
  "aisle-07": {
    name: "Aisle 07",
    data: { kind: "aisle" },
    children: ["A-07-01", "A-07-02", "A-07-03"],
  },
  "A-07-01": { name: "A-07-01", data: { kind: "bin" } },
  "A-07-02": { name: "A-07-02", data: { kind: "bin" } },
  "A-07-03": { name: "A-07-03", data: { kind: "bin" } },
  bristol: {
    name: "Bristol DC",
    data: { kind: "site" },
    children: ["bristol-ambient"],
  },
  "bristol-ambient": {
    name: "Ambient",
    data: { kind: "zone" },
    children: ["aisle-03"],
  },
  "aisle-03": {
    name: "Aisle 03",
    data: { kind: "aisle" },
    children: ["A-03-01", "A-03-02", "A-03-03"],
  },
  "A-03-01": { name: "A-03-01", data: { kind: "bin" } },
  "A-03-02": { name: "A-03-02", data: { kind: "bin" } },
  "A-03-03": { name: "A-03-03", data: { kind: "bin" } },
};

const DEFAULT_EXPANDED = ["leeds", "leeds-ambient", "aisle-01"];

// Each location's parent, so a picked bin reads as its full path.
const PARENT = new Map(
  Object.entries(ITEMS).flatMap(([id, node]) =>
    (node.children ?? []).map((child) => [child, id] as const),
  ),
);

function isBin(id: string) {
  return ITEMS[id]?.data?.kind === "bin";
}

function pathOf(id: string) {
  const names: string[] = [];
  let at: string | undefined = id;
  while (at && at !== "root") {
    names.unshift(ITEMS[at]?.name ?? at);
    at = PARENT.get(at);
  }

  return names.join(" › ");
}

function SingleOpenBranchTree() {
  const [picked, setPicked] = React.useState<string[]>([]);
  const tree = useTreeView({
    rootId: "root",
    items: ITEMS,
    expandMode: "single",
    defaultExpandedIds: DEFAULT_EXPANDED,
    selectionMode: "single",
    activation: "action",
    selectedIds: picked,
    // Space selects the focused row; only a bin is ever the value.
    onSelectedIdsChange: (ids) => {
      if (ids.every(isBin)) setPicked(ids);
    },
    onAction: (id, event) => {
      // A double-click's second click and its dblclick would toggle the folder back.
      if (event instanceof MouseEvent && event.detail > 1) return;
      if (isBin(id)) {
        setPicked([id]);

        return;
      }
      const item = tree.getItemInstance(id);
      if (item.isExpanded()) item.collapse();
      else item.expand();
    },
  });
  const bin = picked[0];

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Tree tree={tree} label="Put-away locations" indent={24}>
        {(item) => {
          const kind = item.getItemData().data?.kind;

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
              {kind === "site" ? (
                <IconPlaceholder
                  lucide="WarehouseIcon"
                  tabler="IconBuildingWarehouse"
                  hugeicons="WarehouseIcon"
                  phosphor="WarehouseIcon"
                  remixicon="RiStore2Line"
                  className="size-4 shrink-0 text-muted-foreground"
                />
              ) : null}
              {kind === "bin" ? (
                <IconPlaceholder
                  lucide="PackageIcon"
                  tabler="IconPackage"
                  hugeicons="PackageIcon"
                  phosphor="PackageIcon"
                  remixicon="RiBox3Line"
                  className="size-4 shrink-0 text-muted-foreground"
                />
              ) : null}
              <TreeItemLabel />
            </TreeItem>
          );
        }}
      </Tree>
      <p className="text-sm text-muted-foreground">
        {bin ? (
          <>
            Put away to:{" "}
            <span className="font-medium text-foreground">{pathOf(bin)}</span>
          </>
        ) : (
          "Pick a bin"
        )}
      </p>
    </div>
  );
}

export { SingleOpenBranchTree };
