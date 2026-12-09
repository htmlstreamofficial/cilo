import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Tree,
  TreeItem,
  TreeItemIndicator,
  TreeItemLabel,
  TreeItemStatus,
  useTreeView,
} from "@/components/ui/cilo/tree/tree";
import type { TreeItems, TreeView } from "@/components/ui/cilo/tree/tree";
import {
  checkboxFeatures,
  TreeItemCheckbox,
} from "@/components/ui/cilo/tree/tree-checkbox";

const FEATURES = checkboxFeatures();

const PERMISSIONS: TreeItems = {
  root: { name: "", children: ["projects", "billing", "members"] },
  projects: { name: "Projects", children: ["create", "edit", "archive"] },
  create: { name: "Create projects" },
  edit: { name: "Edit projects" },
  archive: { name: "Archive projects" },
  billing: { name: "Billing", children: ["invoices", "payment"] },
  invoices: { name: "View invoices" },
  payment: { name: "Change payment method" },
  members: { name: "Members", children: ["invite", "remove", "roles"] },
  invite: { name: "Invite members" },
  remove: { name: "Remove members" },
  roles: { name: "Change roles" },
};

const DRIVE: TreeItems = {
  root: { name: "", children: ["drive", "shared", "legal"] },
  drive: { name: "My drive", folder: true },
  shared: { name: "Shared with me", folder: true },
  legal: {
    name: "Legal (read only)",
    disabled: true,
    children: ["contracts", "policies"],
  },
  contracts: { name: "Contracts.pdf" },
  policies: { name: "Policies.pdf" },
};

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

// A stand-in server: each folder answers after a delay with a subfolder and two files.
async function fetchChildren(
  id: string,
  { signal }: { signal: AbortSignal },
): Promise<TreeItems> {
  await wait(900, signal);

  return {
    [`${id}/reports`]: { name: "Reports", folder: true },
    [`${id}/budget`]: { name: "Budget.xlsx" },
    [`${id}/notes`]: { name: "Notes.txt" },
  };
}

function CheckboxRows({ tree, label }: { tree: TreeView; label: string }) {
  return (
    <Tree tree={tree} label={label} className="w-80">
      {(item) => (
        <TreeItem item={item}>
          <TreeItemIndicator />
          <TreeItemCheckbox />
          <TreeItemLabel />
          <TreeItemStatus />
        </TreeItem>
      )}
    </Tree>
  );
}

function DefaultDemo() {
  const [checked, setChecked] = React.useState(["create", "edit", "invoices"]);
  const tree = useTreeView({
    rootId: "root",
    items: PERMISSIONS,
    selectionMode: "none",
    features: FEATURES,
    defaultExpandedIds: ["projects", "billing"],
    checkedIds: checked,
    onCheckedIdsChange: setChecked,
  });

  return (
    <div className="flex flex-col gap-3">
      <CheckboxRows tree={tree} label="Permissions" />
      <p className="text-sm text-muted-foreground">
        Granted: {checked.length > 0 ? checked.join(", ") : "none"}
      </p>
    </div>
  );
}

// Checking an unopened folder records an intent; once it loads, its files take the check.
function DisabledAndLazyDemo() {
  const [checked, setChecked] = React.useState<string[]>([]);
  const [intents, setIntents] = React.useState<string[]>([]);
  const tree = useTreeView({
    rootId: "root",
    items: DRIVE,
    selectionMode: "none",
    features: FEATURES,
    defaultExpandedIds: ["legal"],
    loadChildren: fetchChildren,
    checkedIds: checked,
    onCheckedIdsChange: setChecked,
    checkedIntentIds: intents,
    onCheckedIntentIdsChange: setIntents,
  });

  return (
    <div className="flex flex-col gap-3">
      <CheckboxRows tree={tree} label="Files to sync" />
      <p className="text-sm text-muted-foreground">
        Files: {checked.length > 0 ? checked.join(", ") : "none"}
      </p>
      <p className="text-sm text-muted-foreground">
        Folders to sync once opened:{" "}
        {intents.length > 0 ? intents.join(", ") : "none"}
      </p>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Tree/Checkbox",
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

export const DisabledAndLazy: Story = {
  render: () => <DisabledAndLazyDemo />,
};
