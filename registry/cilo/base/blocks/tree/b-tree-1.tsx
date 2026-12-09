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

type FileKind = "image" | "text" | "file";

// Ids are paths, so the readout prints the selected id as it is.
const ITEMS: TreeItems<{ kind: FileKind }> = {
  root: { name: "site", children: ["assets", "scripts", "templates"] },
  assets: {
    name: "assets",
    children: ["assets/css", "assets/img", "assets/js"],
  },
  "assets/css": {
    name: "css",
    children: ["assets/css/main", "assets/css/vendor", "assets/css/.gitignore"],
  },
  "assets/css/main": {
    name: "main",
    children: [
      "assets/css/main/main.css",
      "assets/css/main/docs.css",
      "assets/css/main/README.txt",
    ],
  },
  "assets/css/main/main.css": { name: "main.css", data: { kind: "file" } },
  "assets/css/main/docs.css": { name: "docs.css", data: { kind: "file" } },
  "assets/css/main/README.txt": { name: "README.txt", data: { kind: "text" } },
  "assets/css/vendor": {
    name: "vendor",
    children: ["assets/css/vendor/reset.css"],
  },
  "assets/css/vendor/reset.css": { name: "reset.css", data: { kind: "file" } },
  "assets/css/.gitignore": { name: ".gitignore", data: { kind: "text" } },
  "assets/img": {
    name: "img",
    children: [
      "assets/img/hero.jpg",
      "assets/img/logo.png",
      "assets/img/og-image.png",
    ],
  },
  "assets/img/hero.jpg": { name: "hero.jpg", data: { kind: "image" } },
  "assets/img/logo.png": { name: "logo.png", data: { kind: "image" } },
  "assets/img/og-image.png": { name: "og-image.png", data: { kind: "image" } },
  "assets/js": { name: "js", children: ["assets/js/app.js"] },
  "assets/js/app.js": { name: "app.js", data: { kind: "file" } },
  scripts: {
    name: "scripts",
    children: ["scripts/build.js", "scripts/deploy.js", "scripts/serve.js"],
  },
  "scripts/build.js": { name: "build.js", data: { kind: "file" } },
  "scripts/deploy.js": { name: "deploy.js", data: { kind: "file" } },
  "scripts/serve.js": { name: "serve.js", data: { kind: "file" } },
  templates: { name: "templates", children: ["templates/index.html"] },
  "templates/index.html": { name: "index.html", data: { kind: "file" } },
};

const DEFAULT_EXPANDED = ["assets", "assets/css", "assets/css/main"];

function NodeIcon({ kind }: { kind: FileKind | "folder" }) {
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
  if (kind === "image") {
    return (
      <IconPlaceholder
        lucide="FileImageIcon"
        tabler="IconPhoto"
        hugeicons="Image01Icon"
        phosphor="FileImageIcon"
        remixicon="RiFileImageLine"
        className="size-4 shrink-0 text-muted-foreground"
      />
    );
  }
  if (kind === "text") {
    return (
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

  return (
    <IconPlaceholder
      lucide="FileIcon"
      tabler="IconFile"
      hugeicons="File01Icon"
      phosphor="FileIcon"
      remixicon="RiFileLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  );
}

function SelectableFileTree() {
  const [selected, setSelected] = React.useState<string[]>([]);
  const tree = useTreeView({
    rootId: "root",
    items: ITEMS,
    defaultExpandedIds: DEFAULT_EXPANDED,
    selectedIds: selected,
    onSelectedIdsChange: setSelected,
  });
  const path = selected[0];

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Tree tree={tree} label="Site files" indent={24}>
        {(item) => (
          <TreeItem
            item={item}
            // A second plain click on the selected row clears it, a double-click's second
            // press does not; the tree's own click runs after this one and selects nothing new.
            onClick={(event) => {
              if (event.detail > 1) return;
              const plain = !event.shiftKey && !event.ctrlKey && !event.metaKey;
              if (plain && item.isSelected()) setSelected([]);
            }}
          >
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
            <NodeIcon
              kind={
                item.isFolder()
                  ? "folder"
                  : (tree.getNode(item.getId())?.data?.kind ?? "file")
              }
            />
            <TreeItemLabel />
          </TreeItem>
        )}
      </Tree>
      <p className="text-sm text-muted-foreground">
        {path ? (
          <>
            Selected:{" "}
            <span className="font-medium text-foreground">{path}</span>
          </>
        ) : (
          "Nothing selected"
        )}
      </p>
    </div>
  );
}

export { SelectableFileTree };
