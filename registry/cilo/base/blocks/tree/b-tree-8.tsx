"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Tree,
  TreeItem,
  TreeItemGuides,
  TreeItemIndicator,
  TreeItemLabel,
  useTreeView,
  type TreeItems,
} from "@/components/ui/cilo/tree/tree";
import {
  renameFeatures,
  TreeItemRename,
} from "@/components/ui/cilo/tree/tree-rename";

type Kind = "folder" | "reply";

const FEATURES = renameFeatures();

const ITEMS: TreeItems<{ kind: Kind }> = {
  root: {
    name: "Saved replies",
    children: ["billing", "shipping", "returns", "thanks"],
  },
  billing: {
    name: "Billing",
    children: ["refund-issued", "invoice-copy", "card-declined"],
    data: { kind: "folder" },
  },
  "refund-issued": { name: "Refund issued", data: { kind: "reply" } },
  "invoice-copy": { name: "Invoice copy", data: { kind: "reply" } },
  "card-declined": { name: "Card declined", data: { kind: "reply" } },
  shipping: {
    name: "Shipping",
    children: [
      "international",
      "where-is-my-order",
      "delayed-by-carrier",
      "wrong-address",
    ],
    data: { kind: "folder" },
  },
  international: {
    name: "International",
    children: ["customs-fees", "delivery-times-abroad"],
    data: { kind: "folder" },
  },
  "customs-fees": { name: "Customs fees", data: { kind: "reply" } },
  "delivery-times-abroad": {
    name: "Delivery times abroad",
    data: { kind: "reply" },
  },
  "where-is-my-order": { name: "Where is my order", data: { kind: "reply" } },
  "delayed-by-carrier": { name: "Delayed by carrier", data: { kind: "reply" } },
  "wrong-address": { name: "Wrong address", data: { kind: "reply" } },
  returns: {
    name: "Returns",
    children: ["return-label", "exchange-size"],
    data: { kind: "folder" },
  },
  "return-label": { name: "Return label", data: { kind: "reply" } },
  "exchange-size": {
    name: "Exchange for another size",
    data: { kind: "reply" },
  },
  thanks: { name: "Thanks for your patience", data: { kind: "reply" } },
};

const DEFAULT_EXPANDED = ["billing", "shipping"];
const DEFAULT_SELECTED = ["shipping"];
const NEW_FOLDER = "New folder";

function parentsOf(items: TreeItems) {
  const parents = new Map<string, string>();
  for (const [id, node] of Object.entries(items))
    for (const child of node.children ?? []) parents.set(child, id);

  return parents;
}

// Finder's rule: the first free one of "New folder", "New folder 2", "New folder 3"…
function uniqueName(items: TreeItems, parentId: string) {
  const taken = new Set(
    (items[parentId]?.children ?? []).map((id) =>
      items[id]?.name.toLowerCase(),
    ),
  );
  let name = NEW_FOLDER;
  for (let n = 2; taken.has(name.toLowerCase()); n++)
    name = `${NEW_FOLDER} ${n}`;

  return name;
}

function NodeIcon({ kind }: { kind: Kind }) {
  if (kind === "folder") {
    return (
      <IconPlaceholder
        lucide="FolderIcon"
        tabler="IconFolder"
        hugeicons="Folder01Icon"
        phosphor="FolderIcon"
        remixicon="RiFolderLine"
        className="size-4 shrink-0 text-muted-foreground"
      />
    );
  }

  return (
    <IconPlaceholder
      lucide="MessageSquareTextIcon"
      tabler="IconMessage2"
      hugeicons="Message01Icon"
      phosphor="ChatTextIcon"
      remixicon="RiMessage2Line"
      className="size-4 shrink-0 text-muted-foreground"
    />
  );
}

function CreateAndRenameTree() {
  const headingId = React.useId();
  const counter = React.useRef(0);
  const created = React.useRef(new Set<string>());
  const [items, setItems] = React.useState(ITEMS);
  const [selectedIds, setSelectedIds] = React.useState(DEFAULT_SELECTED);
  const pending = React.useRef<string | null>(null);
  const parents = parentsOf(items);
  const tree = useTreeView({
    rootId: "root",
    items,
    features: FEATURES,
    defaultExpandedIds: DEFAULT_EXPANDED,
    selectedIds,
    onSelectedIdsChange: setSelectedIds,
    // Empty names and names a sibling already has, in any case, keep the draft open.
    onRename: (id, value) => {
      const name = value.trim();
      if (!name) return "Enter a name.";
      const parentId = parents.get(id) ?? "root";
      const clash = (items[parentId]?.children ?? []).some(
        (other) =>
          other !== id &&
          items[other]?.name.toLowerCase() === name.toLowerCase(),
      );
      if (clash) return `${items[parentId]?.name} already has ${name}.`;
      setItems((old) => ({ ...old, [id]: { ...old[id]!, name } }));
    },
  });

  // Opened after the commit that holds the row: before it a new folder is not in the engine's
  // rows. startRenaming opens the folders around it.
  React.useEffect(() => {
    const id = pending.current;
    if (!id || !tree.getNode(id)) return;
    pending.current = null;
    tree.getItemInstance(id).startRenaming();
  }, [items, tree]);

  // Inside the selected folder, or at the end of a selected reply's folder; an empty folder New
  // folder made takes the next one right after it, so presses in a row line up side by side.
  function createFolder() {
    const selected = selectedIds[0] ?? "root";
    const children = items[selected]?.children;
    const fresh = created.current.has(selected) && children?.length === 0;
    const inside = Boolean(children) && !fresh;
    const target = inside ? selected : (parents.get(selected) ?? "root");
    counter.current += 1;
    const id = `folder-${counter.current}`;
    created.current.add(id);
    const name = uniqueName(items, target);
    setItems((old) => {
      const siblings = [...(old[target]?.children ?? [])];
      siblings.splice(
        fresh ? siblings.indexOf(selected) + 1 : siblings.length,
        0,
        id,
      );

      return {
        ...old,
        [target]: { ...old[target]!, children: siblings },
        [id]: { name, children: [], data: { kind: "folder" } },
      };
    });
    setSelectedIds([id]);
    pending.current = id;
  }

  function renameSelected() {
    const selected = selectedIds[0];
    if (selected) tree.getItemInstance(selected).startRenaming();
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id={headingId} className="text-sm font-medium">
          Saved replies
        </h3>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={createFolder}>
            <IconPlaceholder
              lucide="FolderPlusIcon"
              tabler="IconFolderPlus"
              hugeicons="FolderAddIcon"
              phosphor="FolderPlusIcon"
              remixicon="RiFolderAddLine"
              data-icon="inline-start"
            />
            New folder
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={selectedIds.length === 0}
            onClick={renameSelected}
          >
            Rename
          </Button>
        </div>
      </div>
      <Tree tree={tree} aria-labelledby={headingId}>
        {(item) => (
          <TreeItem item={item}>
            <TreeItemGuides />
            <TreeItemIndicator />
            <NodeIcon
              kind={tree.getNode(item.getId())?.data?.kind ?? "reply"}
            />
            {item.isRenaming() ? <TreeItemRename /> : <TreeItemLabel />}
          </TreeItem>
        )}
      </Tree>
    </div>
  );
}

export { CreateAndRenameTree };
