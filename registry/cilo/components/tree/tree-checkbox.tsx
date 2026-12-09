"use client";

import * as React from "react";

import { checkboxesFeature } from "@headless-tree/core";
import type { TreeInstance } from "@headless-tree/core";

import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

import {
  treeViewInternals,
  useTreeContext,
  useTreeItemContext,
  withTreeCause,
} from "@/components/ui/cilo/tree/tree";
import type {
  TreeChangeDetails,
  TreeNode,
  TreeViewFeature,
} from "@/components/ui/cilo/tree/tree";

type TreeCheckedState = "checked" | "unchecked" | "indeterminate";

type Controller = ReturnType<typeof treeViewInternals>;

// A row the checkbox treats as one value: a leaf, a folder known to be empty, or a folder whose
// children are not known yet (its value is an intent).
function isTerminal(c: Controller, id: string) {
  return c.index.isUnknown(id) || !c.index.isFolder(id);
}

// Per index revision: each folder's terminals and each row's state, so a render costs O(1) a row.
type Memo = {
  terminals: Map<string, string[]>;
  checked: readonly string[] | null;
  intent: readonly string[] | null;
  set: ReadonlySet<string>;
  states: Map<string, TreeCheckedState>;
};
const memos = new WeakMap<object, Memo>();

function memoOf(c: Controller) {
  let memo = memos.get(c.index);
  if (!memo) {
    memo = {
      terminals: new Map(),
      checked: null,
      intent: null,
      set: new Set(),
      states: new Map(),
    };
    memos.set(c.index, memo);
  }

  return memo;
}

// The terminals under a folder, collapsed branches included: what checking it commands.
function terminals(c: Controller, id: string) {
  if (isTerminal(c, id)) return [id];
  const memo = memoOf(c);
  const known = memo.terminals.get(id);
  if (known) return known;
  const found: string[] = [];
  const walk = (at: string) => {
    for (const child of c.index.children(at)) {
      if (c.index.parent.get(child) !== at) continue;
      if (isTerminal(c, child)) found.push(child);
      else walk(child);
    }
  };
  walk(id);
  memo.terminals.set(id, found);

  return found;
}

// An unknown folder's value is its intent; its own id in checkedIds counts too until it moves.
function isOn(c: Controller, checked: ReadonlySet<string>, id: string) {
  return c.index.isUnknown(id)
    ? c.checkedIntent.ids.includes(id) || checked.has(id)
    : checked.has(id);
}

// A folder is read off its enabled terminals; when none is enabled, off all of them, so a
// disabled branch still shows its value. Disabled rows never keep an enabled parent mixed.
function checkedState(
  c: Controller,
  checked: ReadonlySet<string>,
  id: string,
): TreeCheckedState {
  if (isTerminal(c, id)) return isOn(c, checked, id) ? "checked" : "unchecked";
  const all = terminals(c, id);
  const live = all.filter((x) => !c.index.isDisabled(x));
  const counted = live.length > 0 ? live : all;
  const on = counted.filter((x) => isOn(c, checked, x)).length;
  if (on === 0) return "unchecked";

  return on === counted.length ? "checked" : "indeterminate";
}

function stateOf(tree: TreeInstance<TreeNode>, id: string) {
  const c = treeViewInternals(tree);
  const memo = memoOf(c);
  const checked = tree.getState().checkedItems;
  if (memo.checked !== checked || memo.intent !== c.checkedIntent.ids) {
    memo.checked = checked;
    memo.intent = c.checkedIntent.ids;
    memo.set = new Set(checked);
    memo.states.clear();
  }
  let state = memo.states.get(id);
  if (state === undefined) {
    state = checkedState(c, memo.set, id);
    memo.states.set(id, state);
  }

  return state;
}

// A row whose check reaches no enabled terminal: its box does nothing, so it is disabled.
function isInert(c: Controller, id: string) {
  return terminals(c, id).every((x) => c.index.isDisabled(x));
}

function add(ids: string[], more: string[]) {
  const next = more.filter((id) => !ids.includes(id));

  return next.length > 0 ? [...ids, ...next] : ids;
}

function remove(ids: string[], gone: string[]) {
  return ids.some((id) => gone.includes(id))
    ? ids.filter((id) => !gone.includes(id))
    : ids;
}

// A parent is a command over its enabled terminals: loaded ones go to checkedIds, unknown
// folders to checkedIntentIds; a disabled row changes nothing.
function setChecked(tree: TreeInstance<TreeNode>, id: string, on: boolean) {
  const c = treeViewInternals(tree);
  if (c.index.isDisabled(id)) return;
  const targets = terminals(c, id).filter((x) => !c.index.isDisabled(x));
  const leaves = targets.filter((x) => !c.index.isUnknown(x));
  const intents = targets.filter((x) => c.index.isUnknown(x));
  if (on) {
    c.checked.set((ids) => add(ids, leaves));
    c.checkedIntent.set((ids) => add(ids, intents));
    return;
  }
  // Clearing an unknown folder also clears its own id held in checkedIds.
  c.checked.set((ids) => remove(ids, targets));
  c.checkedIntent.set((ids) => remove(ids, intents));
}

function reportMode(tree: TreeInstance<TreeNode>) {
  const c = treeViewInternals(tree);
  if (c.mode === "none" || c.extras.checkboxModeReported) return;
  c.extras.checkboxModeReported = true;
  console.error(
    'tree-checkbox: checkboxes need selectionMode "none"; a row carries aria-checked, not aria-selected',
  );
}

// What checking a folder passes on: its enabled terminals, or all of them on a disabled folder,
// which keeps its value.
function passOn(c: Controller, id: string) {
  const all = terminals(c, id);

  return c.index.isDisabled(id)
    ? all
    : all.filter((x) => !c.index.isDisabled(x));
}

// A checked id that stopped being a terminal (an empty folder that gained children, a folder
// whose children became unknown) passes on as an intent does, once per such set of ids.
function settleChecked(tree: TreeInstance<TreeNode>) {
  const c = treeViewInternals(tree);
  const stale = c.checked.ids.filter(
    (id) => !c.gone.has(id) && c.index.has(id) && !isTerminal(c, id),
  );
  const toIntent = c.checked.ids.filter(
    (id) => !c.gone.has(id) && c.index.has(id) && c.index.isUnknown(id),
  );
  const signature = `${stale}|${toIntent}`;
  if (signature === c.extras.checkedSettled) return;
  c.extras.checkedSettled = signature;
  if (stale.length === 0 && toIntent.length === 0) return;
  const passed = stale.flatMap((id) => passOn(c, id));
  withTreeCause(c, { reason: "api", id: stale[0] ?? toIntent[0] }, () => {
    c.checked.set((ids) =>
      add(
        remove(ids, [...stale, ...toIntent]),
        passed.filter((x) => !c.index.isUnknown(x)),
      ),
    );
    c.checkedIntent.set((ids) =>
      add(ids, [...toIntent, ...passed.filter((x) => c.index.isUnknown(x))]),
    );
  });
}

// An intent whose folder became known passes on; an intent on a removed folder is dropped.
function settleIntents(tree: TreeInstance<TreeNode>) {
  const c = treeViewInternals(tree);
  const intents = c.checkedIntent.ids;
  const removed = intents.filter((id) => c.gone.has(id));
  const known = intents.filter(
    (id) => !c.gone.has(id) && c.index.has(id) && !c.index.isUnknown(id),
  );
  if (removed.length > 0)
    withTreeCause(c, { reason: "removed", id: removed[0] }, () =>
      c.checkedIntent.set((ids) => remove(ids, removed)),
    );
  if (known.length === 0) return;
  const passed = known.flatMap((id) => passOn(c, id));
  const cause: TreeChangeDetails = { reason: "load", id: known[0] };
  withTreeCause(c, cause, () => {
    c.checked.set((ids) =>
      add(
        ids,
        passed.filter((x) => !c.index.isUnknown(x)),
      ),
    );
    c.checkedIntent.set((ids) =>
      add(
        remove(ids, known),
        passed.filter((x) => c.index.isUnknown(x)),
      ),
    );
  });
}

// The engine's checkbox feature with its state derived from enabled, loaded rows; its own
// propagation would fetch every unknown subtree.
const treeCheckboxFeature: TreeViewFeature = {
  key: "cilo-tree-checkbox",
  overwrites: ["checkboxes"],
  itemInstance: {
    getCheckedState: ({ tree, itemId }) => stateOf(tree, itemId),
    setChecked: async ({ tree, itemId }) => setChecked(tree, itemId, true),
    setUnchecked: async ({ tree, itemId }) => setChecked(tree, itemId, false),
    toggleCheckedState: async ({ tree, itemId }) =>
      setChecked(tree, itemId, stateOf(tree, itemId) !== "checked"),
    getProps: ({ tree, itemId, prev }) => {
      const props = prev?.() ?? {};
      if (treeViewInternals(tree).mode !== "none") return props;
      const state = stateOf(tree, itemId);

      return {
        ...props,
        "aria-checked":
          state === "indeterminate" ? "mixed" : String(state === "checked"),
        "data-checked": state === "checked" ? "" : undefined,
        "data-unchecked": state === "unchecked" ? "" : undefined,
        "data-indeterminate": state === "indeterminate" ? "" : undefined,
      };
    },
  },
  afterCommit: (tree) => {
    reportMode(tree);
    settleIntents(tree);
    settleChecked(tree);
  },
  isChecked: (c, checked, id) => checkedState(c, checked, id) === "checked",
};

// Spread into useTreeView's features: rows become checkable, Space toggles the focused one.
function checkboxFeatures() {
  return [checkboxesFeature, treeCheckboxFeature];
}

type TreeItemCheckboxProps = Omit<
  React.ComponentProps<typeof Checkbox>,
  "checked" | "defaultChecked" | "indeterminate" | "onCheckedChange"
>;

// The row's checked state drawn on the stock Checkbox: the row carries aria-checked and takes
// Space, so the box is hidden from assistive tech, out of the tab order and never takes focus.
function TreeItemCheckbox({
  className,
  onPointerDown,
  onMouseDown,
  ...props
}: TreeItemCheckboxProps) {
  "use no memo";
  const tree = useTreeContext();
  const { id, item, disabled } = useTreeItemContext();
  const c = treeViewInternals(tree);
  if (typeof item.getCheckedState !== "function")
    throw new Error(
      "TreeItemCheckbox needs checkboxFeatures() in useTreeView's features",
    );
  const state = item.getCheckedState() as TreeCheckedState;
  const keepFocusOnRow = (event: React.PointerEvent | React.MouseEvent) => {
    event.preventDefault();
    withTreeCause(c, { reason: "click", id, event: event.nativeEvent }, () =>
      item.setFocused(),
    );
    item.getElement()?.focus();
  };

  return (
    <Checkbox
      aria-hidden="true"
      tabIndex={-1}
      checked={state === "checked"}
      indeterminate={state === "indeterminate"}
      disabled={disabled || isInert(c, id)}
      onCheckedChange={(_, details) =>
        withTreeCause(c, { reason: "click", id, event: details.event }, () => {
          void item.toggleCheckedState();
        })
      }
      onPointerDown={(event) => {
        onPointerDown?.(event);
        keepFocusOnRow(event);
      }}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        event.preventDefault();
      }}
      className={cn("shrink-0", className)}
      {...props}
    />
  );
}

export { checkboxFeatures, TreeItemCheckbox };
export type { TreeCheckedState, TreeItemCheckboxProps };
