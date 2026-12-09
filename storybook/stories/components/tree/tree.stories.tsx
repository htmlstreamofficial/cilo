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
  TreeItemGuides,
  TreeItemIndicator,
  TreeItemLabel,
  TreeItemStatus,
  useTreeView,
} from "@/components/ui/cilo/tree/tree";
import type {
  TreeItems,
  TreeLabels,
  TreeView,
} from "@/components/ui/cilo/tree/tree";

const FILES: TreeItems = {
  root: { name: "project", children: ["app", "components", "lib", "readme"] },
  app: { name: "app", children: ["layout", "page", "settings"] },
  layout: { name: "layout.tsx" },
  page: { name: "page.tsx" },
  settings: { name: "settings", children: ["settings-page"] },
  "settings-page": { name: "page.tsx" },
  components: { name: "components", children: ["ui", "header", "footer"] },
  ui: { name: "ui", children: ["button", "dialog"] },
  button: { name: "button.tsx" },
  dialog: { name: "dialog.tsx" },
  header: { name: "header.tsx" },
  footer: { name: "footer.tsx" },
  lib: { name: "lib", children: ["utils"] },
  utils: { name: "utils.ts" },
  readme: { name: "README.md" },
};

const TEAMS: TreeItems = {
  root: { name: "", children: ["design", "engineering", "archive", "ops"] },
  design: { name: "Design", children: ["brand", "product-design"] },
  brand: { name: "Brand" },
  "product-design": { name: "Product design" },
  engineering: { name: "Engineering", children: ["web", "mobile", "platform"] },
  web: { name: "Web" },
  mobile: { name: "Mobile" },
  platform: { name: "Platform" },
  archive: {
    name: "Archive (read only)",
    disabled: true,
    children: ["legacy", "old-site"],
  },
  legacy: { name: "Legacy apps" },
  "old-site": { name: "Old site" },
  ops: { name: "Operations" },
};

const DOCS: TreeItems = {
  root: { name: "", children: ["start", "guides", "reference"] },
  start: { name: "Getting started" },
  guides: { name: "Guides", children: ["install", "theming", "deploy"] },
  install: { name: "Installation" },
  theming: { name: "Theming" },
  deploy: { name: "Deploying" },
  reference: { name: "Reference", children: ["api", "cli"] },
  api: { name: "API" },
  cli: { name: "Command line" },
};

const LONG: TreeItems = {
  root: { name: "", children: ["a"] },
  a: {
    name: "Quarterly planning documents for the northern region",
    children: ["b"],
  },
  b: { name: "Meeting notes", children: ["c"] },
  c: { name: "2026", children: ["d"] },
  d: { name: "October", children: ["e"] },
  e: { name: "Week 42", children: ["f", "g"] },
  f: {
    name: "Supplier review with the procurement and finance teams, final version.pdf",
  },
  g: { name: "Agenda.md" },
};

const RTL_FILES: TreeItems = {
  root: { name: "", children: ["docs", "media", "notes"] },
  docs: { name: "مستندات", children: ["report", "plan"] },
  report: { name: "تقرير.pdf" },
  plan: { name: "خطة.docx" },
  media: { name: "وسائط", children: ["logo"] },
  logo: { name: "شعار.png" },
  notes: { name: "ملاحظات.txt" },
};

const ARABIC_LABELS: Partial<TreeLabels> = {
  loading: "جارٍ التحميل",
  failed: "تعذّر التحميل.",
  retry: "إعادة المحاولة",
  empty: "لا توجد عناصر",
  actionsHint: "Shift+F10 يفتح الإجراءات",
};

// A folder or file icon beside the name; the row's own state stays on TreeItem.
function NodeIcon({ tree, id }: { tree: TreeView; id: string }) {
  const folder = tree.getItemInstance(id).isFolder();

  return folder ? (
    <IconPlaceholder
      lucide="FolderIcon"
      tabler="IconFolder"
      hugeicons="Folder01Icon"
      phosphor="FolderIcon"
      remixicon="RiFolderLine"
      className="size-4 shrink-0 text-muted-foreground"
    />
  ) : (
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

function DefaultDemo() {
  const tree = useTreeView({
    rootId: "root",
    items: FILES,
    defaultExpandedIds: ["app"],
  });

  return <Tree tree={tree} label="Project files" className="w-72" />;
}

function MultiSelectDemo() {
  const [selected, setSelected] = React.useState<string[]>(["web"]);
  const tree = useTreeView({
    rootId: "root",
    items: TEAMS,
    selectionMode: "multiple",
    defaultExpandedIds: ["engineering", "archive"],
    selectedIds: selected,
    onSelectedIdsChange: setSelected,
  });

  return (
    <div className="flex flex-col gap-3">
      <Tree tree={tree} label="Teams" className="w-72" />
      <p className="text-sm text-muted-foreground">
        Selected: {selected.join(", ") || "none"}
      </p>
    </div>
  );
}

function GuidesDemo() {
  const tree = useTreeView({
    rootId: "root",
    items: FILES,
    defaultExpandedIds: ["app", "components", "ui"],
  });

  return (
    <Tree tree={tree} label="Project files" className="w-72">
      {(item) => (
        <TreeItem item={item}>
          <TreeItemGuides />
          <TreeItemIndicator />
          <NodeIcon tree={tree} id={item.getId()} />
          <TreeItemLabel />
          <TreeItemStatus />
        </TreeItem>
      )}
    </Tree>
  );
}

// Plus and minus in place of the chevron: each icon hides by the row's open state.
function CustomIndicatorDemo() {
  const tree = useTreeView({
    rootId: "root",
    items: FILES,
    defaultExpandedIds: ["app", "components"],
  });

  return (
    <Tree tree={tree} label="Project files" className="w-72">
      {(item) => (
        <TreeItem item={item}>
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
          <TreeItemStatus />
        </TreeItem>
      )}
    </Tree>
  );
}

// One open folder per level: opening one closes its open sibling, whose own folders stay as they were.
function SingleBranchDemo() {
  const [expanded, setExpanded] = React.useState<string[]>(["app", "settings"]);
  const tree = useTreeView({
    rootId: "root",
    items: FILES,
    expandMode: "single",
    expandedIds: expanded,
    onExpandedIdsChange: setExpanded,
  });

  return (
    <div className="flex flex-col gap-3">
      <Tree tree={tree} label="Project files" className="w-72">
        {(item) => (
          <TreeItem item={item}>
            <TreeItemGuides />
            <TreeItemIndicator />
            <TreeItemLabel />
          </TreeItem>
        )}
      </Tree>
      <p className="text-sm text-muted-foreground">
        Expanded: {expanded.join(", ") || "none"}
      </p>
    </div>
  );
}

// In-app documents: Enter or a click opens one; focus moving never navigates.
function DocumentNavigationDemo() {
  const [current, setCurrent] = React.useState("install");
  const tree = useTreeView({
    rootId: "root",
    items: DOCS,
    selectionMode: "none",
    activation: "action",
    defaultExpandedIds: ["guides"],
    onAction: (id) => {
      if (tree.getItemInstance(id).isFolder()) {
        const item = tree.getItemInstance(id);
        if (item.isExpanded()) item.collapse();
        else item.expand();

        return;
      }
      setCurrent(id);
    },
  });

  return (
    <div className="flex gap-6">
      <Tree tree={tree} label="Documentation" className="w-60">
        {(item) => (
          <TreeItem
            item={item}
            aria-current={item.getId() === current ? "page" : undefined}
          />
        )}
      </Tree>
      <p className="text-sm">Showing: {DOCS[current]?.name}</p>
    </div>
  );
}

function RowMenu({
  name,
  onPick,
}: {
  name: string;
  onPick: (what: string) => void;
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
        <DropdownMenuItem onClick={() => onPick(`Open ${name}`)}>
          Open
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onPick(`Rename ${name}`)}>
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onPick(`Move ${name}`)}>
          Move to…
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Every row's menu: out of the tab order, opened by Shift+F10 or the ContextMenu key, focus
// back on the row when it closes.
function ActionsDemo() {
  const [last, setLast] = React.useState("");
  const tree = useTreeView({
    rootId: "root",
    items: FILES,
    defaultExpandedIds: ["components"],
  });

  return (
    <div className="flex flex-col gap-3">
      <Tree tree={tree} label="Project files" className="w-80">
        {(item) => (
          <TreeItem item={item}>
            <TreeItemIndicator />
            <TreeItemLabel />
            <TreeItemStatus />
            <TreeItemActions>
              <RowMenu name={item.getItemName()} onPick={setLast} />
            </TreeItemActions>
          </TreeItem>
        )}
      </Tree>
      <p className="text-sm text-muted-foreground">
        Last action: {last || "none"}
      </p>
    </div>
  );
}

function LongLabelsDemo() {
  const tree = useTreeView({
    rootId: "root",
    items: LONG,
    defaultExpandedIds: ["a", "b", "c", "d", "e"],
  });

  return <Tree tree={tree} label="Archive" className="w-64" />;
}

function RtlDemo() {
  const tree = useTreeView({
    rootId: "root",
    items: RTL_FILES,
    defaultExpandedIds: ["docs"],
    labels: ARABIC_LABELS,
  });

  return (
    <div dir="rtl">
      <Tree tree={tree} label="الملفات" className="w-64" />
    </div>
  );
}

function ControlledDemo() {
  const [expanded, setExpanded] = React.useState<string[]>(["app"]);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [focused, setFocused] = React.useState("");
  const tree = useTreeView({
    rootId: "root",
    items: FILES,
    expandedIds: expanded,
    onExpandedIdsChange: setExpanded,
    selectedIds: selected,
    onSelectedIdsChange: setSelected,
    onFocusedIdChange: setFocused,
  });

  return (
    <div className="flex gap-6">
      <Tree tree={tree} label="Project files" className="w-72" />
      <div className="flex flex-col gap-2 text-sm">
        <p>Expanded: {expanded.join(", ") || "none"}</p>
        <p>Selected: {selected.join(", ") || "none"}</p>
        <p>Focused: {focused || "none"}</p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpanded(["app", "components", "ui", "lib"])}
          >
            Expand all
          </Button>
          <Button variant="outline" size="sm" onClick={() => setExpanded([])}>
            Collapse all
          </Button>
        </div>
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Tree/Core",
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

export const Default: Story = {
  render: () => <DefaultDemo />,
};

export const MultiSelect: Story = {
  render: () => <MultiSelectDemo />,
};

export const Guides: Story = {
  render: () => <GuidesDemo />,
};

export const CustomIndicator: Story = {
  render: () => <CustomIndicatorDemo />,
};

export const SingleBranch: Story = {
  render: () => <SingleBranchDemo />,
};

export const DocumentNavigation: Story = {
  render: () => <DocumentNavigationDemo />,
};

export const Actions: Story = {
  render: () => <ActionsDemo />,
};

export const LongLabels: Story = {
  render: () => <LongLabelsDemo />,
};

export const Rtl: Story = {
  name: "RTL",
  render: () => <RtlDemo />,
};

export const Controlled: Story = {
  render: () => <ControlledDemo />,
};

// For forced-colors emulation: rings drop there, so the focused row and the selected rows
// keep a 1px outline in the system colour.
export const ForcedColors: Story = {
  render: () => <MultiSelectDemo />,
};
