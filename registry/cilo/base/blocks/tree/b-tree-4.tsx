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

type Asset = {
  kind: "image" | "text";
};

const ROOT = "root";

const ARCHIVE = "brand-assets.zip";

const HINT = "Ctrl or ⌘ click to add, Shift click for a range";

const ITEMS: TreeItems<Asset> = {
  [ROOT]: { name: "", children: ["logos", "photography", "guidelines"] },
  logos: {
    name: "Logos",
    children: [
      "logos/logo-primary.svg",
      "logos/logo-mono.svg",
      "logos/logo-mark.png",
    ],
  },
  "logos/logo-primary.svg": {
    name: "logo-primary.svg",
    data: { kind: "image" },
  },
  "logos/logo-mono.svg": { name: "logo-mono.svg", data: { kind: "image" } },
  "logos/logo-mark.png": { name: "logo-mark.png", data: { kind: "image" } },
  photography: {
    name: "Photography",
    children: ["photography/office", "photography/events"],
  },
  "photography/office": {
    name: "Office",
    children: [
      "photography/office/lobby.jpg",
      "photography/office/workshop.jpg",
    ],
  },
  "photography/office/lobby.jpg": {
    name: "lobby.jpg",
    data: { kind: "image" },
  },
  "photography/office/workshop.jpg": {
    name: "workshop.jpg",
    data: { kind: "image" },
  },
  "photography/events": {
    name: "Events",
    children: ["photography/events/launch-2026.jpg"],
  },
  "photography/events/launch-2026.jpg": {
    name: "launch-2026.jpg",
    data: { kind: "image" },
  },
  guidelines: {
    name: "Guidelines",
    children: [
      "guidelines/brand-guide.pdf",
      "guidelines/tone-of-voice.pdf",
      "guidelines/press-release.pdf",
    ],
  },
  "guidelines/brand-guide.pdf": {
    name: "brand-guide.pdf",
    data: { kind: "text" },
  },
  "guidelines/tone-of-voice.pdf": {
    name: "tone-of-voice.pdf",
    data: { kind: "text" },
  },
  "guidelines/press-release.pdf": {
    name: "press-release.pdf (embargoed)",
    disabled: true,
    data: { kind: "text" },
  },
};

const DEFAULT_EXPANDED = ["logos", "guidelines"];

function countFiles(count: number) {
  return `${count} ${count === 1 ? "file" : "files"}`;
}

// The enabled files the picks cover, in tree order: a picked folder covers every file under it,
// and a file picked itself and through its folder counts once.
function coveredFiles(selected: readonly string[]) {
  const picked = new Set(selected);
  const files: string[] = [];

  function walk(id: string, covered: boolean) {
    const node = ITEMS[id];
    if (!node || node.disabled) return;
    const inPick = covered || picked.has(id);
    if (node.children) for (const child of node.children) walk(child, inPick);
    else if (inPick) files.push(id);
  }
  walk(ROOT, false);

  return files;
}

function AssetIcon({ id }: { id: string }) {
  const node = ITEMS[id];
  if (node?.children)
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

  return node?.data?.kind === "image" ? (
    <IconPlaceholder
      lucide="FileImageIcon"
      tabler="IconPhoto"
      hugeicons="Image01Icon"
      phosphor="FileImageIcon"
      remixicon="RiFileImageLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ) : (
    <IconPlaceholder
      lucide="FileTextIcon"
      tabler="IconFileText"
      hugeicons="File02Icon"
      phosphor="FileTextIcon"
      remixicon="RiFileTextLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  );
}

function MultiSelectDownloadTree({
  onDownload,
}: {
  onDownload?: (fileIds: string[]) => void;
}) {
  const [selected, setSelected] = React.useState<string[]>([]);
  const [status, setStatus] = React.useState("");
  const tree = useTreeView({
    rootId: ROOT,
    items: ITEMS,
    selectionMode: "multiple",
    defaultExpandedIds: DEFAULT_EXPANDED,
    selectedIds: selected,
    // A new selection makes the last download's line stale.
    onSelectedIdsChange: (ids) => {
      setSelected(ids);
      setStatus("");
    },
  });
  const files = coveredFiles(selected);
  const summary =
    files.length > 0
      ? `${countFiles(files.length)} selected`
      : "Nothing selected";

  // The stand-in says what it packed; a consumer's handler takes the files instead.
  function download() {
    if (onDownload) onDownload(files);
    else setStatus(`${ARCHIVE}: ${countFiles(files.length)}`);
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Tree tree={tree} label="Brand assets" indent={24}>
        {(item) => (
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
            <AssetIcon id={item.getId()} />
            <TreeItemLabel />
          </TreeItem>
        )}
      </Tree>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          {summary} · {HINT}
        </p>
        <Button size="sm" disabled={files.length === 0} onClick={download}>
          <IconPlaceholder
            lucide="DownloadIcon"
            tabler="IconDownload"
            hugeicons="Download01Icon"
            phosphor="DownloadSimpleIcon"
            remixicon="RiDownloadLine"
            data-icon="inline-start"
          />
          {files.length > 0
            ? `Download ${countFiles(files.length)}`
            : "Download"}
        </Button>
      </div>
      <p role="status" className="text-sm">
        {status}
      </p>
    </div>
  );
}

export { MultiSelectDownloadTree };
