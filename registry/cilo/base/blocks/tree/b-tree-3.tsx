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

type IconKey =
  | "text"
  | "tools"
  | "files"
  | "align-left"
  | "align-right"
  | "valign-top"
  | "valign-bottom"
  | "bold"
  | "italic"
  | "underline"
  | "cursor-arrow"
  | "cursor-caret"
  | "cursor-hand"
  | "color-picker"
  | "highlighter"
  | "pen";

type Entry = {
  icon?: IconKey;
  body?: string;
};

const ITEMS: TreeItems<Entry> = {
  root: { name: "Help", children: ["text", "tools", "files"] },
  text: {
    name: "Text",
    children: ["frame", "font", "cursor"],
    data: { icon: "text" },
  },
  frame: { name: "Frame", children: ["alignment"] },
  alignment: {
    name: "Alignment",
    children: ["align-left", "align-right", "valign-top", "valign-bottom"],
  },
  "align-left": {
    name: "Left",
    data: {
      icon: "align-left",
      body: "Aligns the selected frame's content to its left edge.",
    },
  },
  "align-right": {
    name: "Right",
    data: {
      icon: "align-right",
      body: "Aligns the selected frame's content to its right edge.",
    },
  },
  "valign-top": {
    name: "Top",
    data: {
      icon: "valign-top",
      body: "Aligns the selected frame's content to its top edge.",
    },
  },
  "valign-bottom": {
    name: "Bottom",
    data: {
      icon: "valign-bottom",
      body: "Aligns the selected frame's content to its bottom edge.",
    },
  },
  font: { name: "Font", children: ["bold", "italic", "underline"] },
  bold: {
    name: "Bold",
    data: {
      icon: "bold",
      body: "Sets the selected text in a heavier weight; press it again to remove it.",
    },
  },
  italic: {
    name: "Italic",
    data: {
      icon: "italic",
      body: "Slants the selected text, for titles and emphasis.",
    },
  },
  underline: {
    name: "Underline",
    data: { icon: "underline", body: "Draws a line under the selected text." },
  },
  cursor: {
    name: "Cursor",
    children: ["cursor-arrow", "cursor-caret", "cursor-hand"],
  },
  "cursor-arrow": {
    name: "Default",
    data: {
      icon: "cursor-arrow",
      body: "The arrow pointer selects and moves frames on the canvas.",
    },
  },
  "cursor-caret": {
    name: "Text",
    data: {
      icon: "cursor-caret",
      body: "The text cursor places the caret inside a text frame for typing.",
    },
  },
  "cursor-hand": {
    name: "Grab",
    data: {
      icon: "cursor-hand",
      body: "The hand pans the canvas; hold Space to switch to it for a moment.",
    },
  },
  tools: {
    name: "Tools",
    children: ["color-picker", "highlighter", "pen"],
    data: { icon: "tools" },
  },
  "color-picker": {
    name: "Color picker",
    data: {
      icon: "color-picker",
      body: "Samples a color from anywhere on the canvas and applies it to the selection.",
    },
  },
  highlighter: {
    name: "Highlighter",
    data: {
      icon: "highlighter",
      body: "Marks text with a translucent color behind it, like a felt pen.",
    },
  },
  pen: {
    name: "Pen",
    data: {
      icon: "pen",
      body: "Draws free-form paths point by point; click the first point to close a path.",
    },
  },
  files: {
    name: "Files",
    children: ["design-notes", "tutorials"],
    data: { icon: "files" },
  },
  "design-notes": {
    name: "Design notes",
    data: {
      body: "Write down the reasons behind a layout so the next person keeps them.",
    },
  },
  tutorials: {
    name: "Tutorials",
    data: {
      body: "Step-by-step lessons that build a poster from an empty canvas.",
    },
  },
};

const ICONS: Record<IconKey, React.ReactNode> = {
  text: (
    <IconPlaceholder
      lucide="TypeIcon"
      tabler="IconTypography"
      hugeicons="TextFontIcon"
      phosphor="TextTIcon"
      remixicon="RiText"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  tools: (
    <IconPlaceholder
      lucide="PaintRollerIcon"
      tabler="IconPaint"
      hugeicons="PaintBrush01Icon"
      phosphor="PaintRollerIcon"
      remixicon="RiPaintLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  files: (
    <IconPlaceholder
      lucide="FolderIcon"
      tabler="IconFolder"
      hugeicons="Folder01Icon"
      phosphor="FolderIcon"
      remixicon="RiFolderLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  "align-left": (
    <IconPlaceholder
      lucide="AlignStartVerticalIcon"
      tabler="IconLayoutAlignLeft"
      hugeicons="AlignLeftIcon"
      phosphor="AlignLeftIcon"
      remixicon="RiAlignItemLeftLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  "align-right": (
    <IconPlaceholder
      lucide="AlignEndVerticalIcon"
      tabler="IconLayoutAlignRight"
      hugeicons="AlignRightIcon"
      phosphor="AlignRightIcon"
      remixicon="RiAlignItemRightLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  "valign-top": (
    <IconPlaceholder
      lucide="AlignStartHorizontalIcon"
      tabler="IconLayoutAlignTop"
      hugeicons="AlignTopIcon"
      phosphor="AlignTopIcon"
      remixicon="RiAlignItemTopLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  "valign-bottom": (
    <IconPlaceholder
      lucide="AlignEndHorizontalIcon"
      tabler="IconLayoutAlignBottom"
      hugeicons="AlignBottomIcon"
      phosphor="AlignBottomIcon"
      remixicon="RiAlignItemBottomLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  bold: (
    <IconPlaceholder
      lucide="BoldIcon"
      tabler="IconBold"
      hugeicons="TextBoldIcon"
      phosphor="TextBIcon"
      remixicon="RiBold"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  italic: (
    <IconPlaceholder
      lucide="ItalicIcon"
      tabler="IconItalic"
      hugeicons="TextItalicIcon"
      phosphor="TextItalicIcon"
      remixicon="RiItalic"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  underline: (
    <IconPlaceholder
      lucide="UnderlineIcon"
      tabler="IconUnderline"
      hugeicons="TextUnderlineIcon"
      phosphor="TextUnderlineIcon"
      remixicon="RiUnderline"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  "cursor-arrow": (
    <IconPlaceholder
      lucide="MousePointerIcon"
      tabler="IconPointer"
      hugeicons="Cursor01Icon"
      phosphor="CursorIcon"
      remixicon="RiCursorLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  "cursor-caret": (
    <IconPlaceholder
      lucide="TextCursorIcon"
      tabler="IconCursorText"
      hugeicons="CursorTextIcon"
      phosphor="CursorTextIcon"
      remixicon="RiInputCursorMove"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  "cursor-hand": (
    <IconPlaceholder
      lucide="GrabIcon"
      tabler="IconHandGrab"
      hugeicons="HandGrabIcon"
      phosphor="HandGrabbingIcon"
      remixicon="RiHand"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  "color-picker": (
    <IconPlaceholder
      lucide="PaletteIcon"
      tabler="IconPalette"
      hugeicons="ColorsIcon"
      phosphor="PaletteIcon"
      remixicon="RiPaletteLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  highlighter: (
    <IconPlaceholder
      lucide="HighlighterIcon"
      tabler="IconHighlight"
      hugeicons="HighlighterIcon"
      phosphor="HighlighterIcon"
      remixicon="RiMarkPenLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
  pen: (
    <IconPlaceholder
      lucide="PenToolIcon"
      tabler="IconPencil"
      hugeicons="PenTool01Icon"
      phosphor="PenNibIcon"
      remixicon="RiPenNibLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ),
};

const PARENT: Record<string, string> = Object.fromEntries(
  Object.entries(ITEMS).flatMap(([id, node]) =>
    (node.children ?? []).map((child) => [child, id]),
  ),
);

const START = "align-left";

// The sections above an article, nearest last: the pane tells "Text" the section from Cursor's Text.
function sectionPath(id: string) {
  const names: string[] = [];
  for (let at = PARENT[id]; at && at !== "root"; at = PARENT[at]) {
    names.unshift(ITEMS[at]?.name ?? "");
  }

  return names.join(" › ");
}

function OutlineNavigationTree() {
  const headingId = React.useId();
  const [current, setCurrent] = React.useState(START);
  const tree = useTreeView({
    rootId: "root",
    items: ITEMS,
    selectionMode: "none",
    activation: "action",
    defaultExpandedIds: ["text", "frame", "alignment"],
    defaultFocusedId: START,
    onAction: (id, event) => {
      const item = tree.getItemInstance(id);
      if (!item.isFolder()) {
        setCurrent(id);

        return;
      }
      // A double-click's second click and the double-click itself leave the section as the first click left it.
      if (event instanceof MouseEvent && event.detail > 1) return;
      if (item.isExpanded()) item.collapse();
      else item.expand();
    },
  });
  const article = ITEMS[current];

  return (
    <div className="flex w-full flex-col gap-6 md:flex-row">
      <div className="flex flex-col gap-2 md:w-64 md:shrink-0">
        <h3 id={headingId} className="text-sm font-medium">
          Help
        </h3>
        <Tree tree={tree} aria-labelledby={headingId}>
          {(item) => {
            const id = item.getId();
            const icon = ITEMS[id]?.data?.icon;

            return (
              <TreeItem item={item} active={id === current}>
                <TreeItemGuides />
                <TreeItemIndicator />
                {icon ? ICONS[icon] : null}
                <TreeItemLabel />
              </TreeItem>
            );
          }}
        </Tree>
      </div>
      <section className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-xs text-muted-foreground">{sectionPath(current)}</p>
        <h4 className="font-medium">{article?.name}</h4>
        <p className="text-sm text-muted-foreground">{article?.data?.body}</p>
      </section>
    </div>
  );
}

export { OutlineNavigationTree };
