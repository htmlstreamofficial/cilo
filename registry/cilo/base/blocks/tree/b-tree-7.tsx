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
  checkboxFeatures,
  TreeItemCheckbox,
} from "@/components/ui/cilo/tree/tree-checkbox";

const FEATURES = checkboxFeatures();

const ITEMS: TreeItems = {
  root: { name: "", children: ["projects", "documents", "media", "billing"] },
  projects: {
    name: "Projects",
    children: ["website-redesign", "mobile-app", "q3-campaign"],
  },
  "website-redesign": { name: "Website redesign" },
  "mobile-app": { name: "Mobile app" },
  "q3-campaign": { name: "Q3 campaign" },
  documents: { name: "Documents", children: ["contracts", "policies"] },
  contracts: {
    name: "Contracts",
    children: ["supplier-agreement", "office-lease"],
  },
  "supplier-agreement": { name: "Supplier agreement" },
  "office-lease": { name: "Office lease" },
  policies: { name: "Policies", children: ["travel-policy", "expense-policy"] },
  "travel-policy": { name: "Travel policy" },
  "expense-policy": { name: "Expense policy" },
  media: { name: "Media", children: ["product-photos", "brand-videos"] },
  "product-photos": { name: "Product photos" },
  "brand-videos": { name: "Brand videos" },
  // Only the workspace owner may change what of Billing is backed up.
  billing: {
    name: "Billing (owner only)",
    disabled: true,
    children: ["invoices", "payment-methods"],
  },
  invoices: { name: "Invoices" },
  "payment-methods": { name: "Payment methods" },
};

const DEFAULT_EXPANDED = ["projects", "documents", "policies"];
const SAVED_SCOPE = ["website-redesign", "mobile-app", "travel-policy"];

function scopeSummary(count: number) {
  if (count === 0) return "Nothing in the backup";

  return `${count} ${count === 1 ? "item" : "items"} in the backup`;
}

function sameScope(a: string[], b: string[]) {
  return a.length === b.length && a.every((id) => b.includes(id));
}

function CheckboxScopeTree({ onSave }: { onSave?: (ids: string[]) => void }) {
  const headingId = React.useId();
  const [saved, setSaved] = React.useState(SAVED_SCOPE);
  const [checked, setChecked] = React.useState(SAVED_SCOPE);
  const tree = useTreeView({
    rootId: "root",
    items: ITEMS,
    selectionMode: "none",
    activation: "action",
    features: FEATURES,
    defaultExpandedIds: DEFAULT_EXPANDED,
    checkedIds: checked,
    onCheckedIdsChange: setChecked,
    // A click or Enter on a row's name checks it; the second click of a double-click does not.
    onAction: (id, event) => {
      if (event instanceof MouseEvent && event.detail > 1) return;
      void tree.getItemInstance(id).toggleCheckedState();
    },
  });
  const changed = !sameScope(checked, saved);

  // The scope holds items only (a folder is a command over them), so it is checkedIds as is.
  // Save turns disabled once saved, so keyboard focus on it goes back to the tree's row.
  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!changed) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter && document.activeElement === submitter)
      tree
        .getElement()
        ?.querySelector<HTMLElement>('[role="treeitem"][tabindex="0"]')
        ?.focus();
    onSave?.(checked);
    setSaved(checked);
  }

  return (
    <form onSubmit={save} className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 id={headingId} className="font-medium">
          Nightly backup
        </h3>
        <p className="text-sm text-muted-foreground">
          Choose what the workspace backup includes each night.
        </p>
      </div>
      <Tree tree={tree} aria-labelledby={headingId} indent={24}>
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
            <TreeItemCheckbox />
            <TreeItemLabel />
          </TreeItem>
        )}
      </Tree>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {scopeSummary(checked.length)}
        </p>
        <Button type="submit" size="sm" disabled={!changed}>
          Save
        </Button>
      </div>
    </form>
  );
}

export { CheckboxScopeTree };
