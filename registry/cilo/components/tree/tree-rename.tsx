"use client";

import * as React from "react";

import { renamingFeature } from "@headless-tree/core";
import type { ItemInstance, TreeInstance } from "@headless-tree/core";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import {
  treeViewInternals,
  useTreeContext,
  useTreeItemContext,
  withTreeCause,
} from "@/components/ui/cilo/tree/tree";
import type { TreeNode, TreeViewFeature } from "@/components/ui/cilo/tree/tree";

type Controller = ReturnType<typeof treeViewInternals>;

interface RenameError {
  id: string;
  message: string;
}

interface RenameData {
  inputRef?: (node: HTMLInputElement | null) => void;
}

function errorOf(c: Controller, id: string) {
  const error = c.extras.renameError as RenameError | undefined;

  return error?.id === id ? error.message : undefined;
}

function setError(c: Controller, error: RenameError | undefined) {
  if (c.extras.renameError === error) return;
  c.extras.renameError = error;
  c.bumpUi();
}

function inputOf(c: Controller) {
  return c.extras.renameInput as HTMLInputElement | null | undefined;
}

function canRename(c: Controller, id: string) {
  return !c.index.isDisabled(id) && (c.options.canRename?.(id) ?? true);
}

function composing(event: KeyboardEvent | null | undefined) {
  return !!event && (event.isComposing || event.keyCode === 229);
}

// A key typed into the open rename input, outside an IME composition.
function inInput(tree: TreeInstance<TreeNode>) {
  const c = treeViewInternals(tree);
  const event = c.keyEvent;

  return (
    tree.isRenamingItem() &&
    !!event &&
    event.target === inputOf(c) &&
    !composing(event)
  );
}

function onRow(tree: TreeInstance<TreeNode>) {
  const event = treeViewInternals(tree).keyEvent;
  const target = event?.target;

  return (
    target instanceof HTMLElement &&
    target.getAttribute("role") === "treeitem" &&
    !composing(event)
  );
}

function close(tree: TreeInstance<TreeNode>, toRow: boolean) {
  const c = treeViewInternals(tree);
  c.extras.renameFocus = undefined;
  setError(c, undefined);
  tree.applySubStateUpdate("renamingItem", null);
  if (!toRow) return;
  // The row takes focus a task later, unless a rename started in between keeps its field;
  // the engine's own focus waits one more task, which a quick F2 could fall into.
  const session = c.extras.renameSession;
  setTimeout(() => {
    if (c.extras.renameSession !== session) return;
    const row = tree.getFocusedItem().getElement();
    if (row) row.focus();
    else tree.updateDomFocus();
  });
}

// An unchanged name closes without asking; onRename's message keeps the draft open with
// its error, unless the draft is being dropped. Only Enter returns focus to the row.
function finish(tree: TreeInstance<TreeNode>, toRow: boolean, drop = false) {
  const c = treeViewInternals(tree);
  const id = tree.getState().renamingItem;
  if (id === null || id === undefined) return;
  // A row that left the tree or can no longer be renamed closes without asking.
  if (!c.index.has(id) || !canRename(c, id)) {
    close(tree, toRow && c.index.has(id));

    return;
  }
  const value = tree.getState().renamingValue ?? "";
  const result =
    value === c.index.node(id)?.name
      ? undefined
      : c.options.onRename?.(id, value);
  if (typeof result === "string" && result !== "" && !drop) {
    setError(c, { id, message: result });
    c.announce(result);

    return;
  }
  close(tree, toRow);
}

// Focus leaving the input commits a valid draft, unless the window lost it (the input stays
// active) or it rests on the row's actions, whose closing menu hands it back here.
function blurred(tree: TreeInstance<TreeNode>, item: ItemInstance<TreeNode>) {
  const id = item.getId();
  const c = treeViewInternals(tree);
  const session = c.extras.renameSession;
  // A rename started again before the timer runs is a new session the old blur leaves alone.
  const check = () => {
    if (tree.getState().renamingItem !== id) return;
    if (c.extras.renameSession !== session) return;
    const active = document.activeElement;
    if (active && active === inputOf(c)) return;
    const actions = item
      .getElement()
      ?.querySelector('[data-slot="tree-item-actions"]');
    if (active && actions?.contains(active)) return;
    // A menu the row's actions opened (portalled elsewhere) is still the row's: wait for it.
    if (actions?.querySelector('[aria-expanded="true"]')) {
      setTimeout(check, 100);

      return;
    }
    finish(tree, false);
  };
  setTimeout(check);
}

// The engine's renaming with the tree's rules: disabled rows never rename, Enter during IME
// composition does not commit, an error keeps the draft, and blur commits (not aborts).
const treeRenameFeature: TreeViewFeature = {
  key: "cilo-tree-rename",
  overwrites: ["renaming"],
  treeInstance: {
    // The engine tests the id for truth, which an id of "" fails.
    isRenamingItem: ({ tree }) => {
      const id = tree.getState().renamingItem;

      return id !== null && id !== undefined;
    },
    completeRenaming: ({ tree }) => finish(tree, true),
    abortRenaming: ({ tree }) => close(tree, true),
  },
  itemInstance: {
    canRename: ({ tree, itemId }) => canRename(treeViewInternals(tree), itemId),
    startRenaming: ({ tree, item, itemId }) => {
      const c = treeViewInternals(tree);
      if (!item.canRename()) return;
      // A row already renaming goes back to its field, keeping the draft and its error.
      if (tree.getState().renamingItem === itemId) {
        inputOf(c)?.focus();

        return;
      }
      // Another row's open draft is committed first when valid; an invalid one is dropped.
      const open = tree.getState().renamingItem;
      if (open !== null && open !== undefined) finish(tree, false, true);
      // A row inside closed folders is revealed, so its field mounts and takes focus.
      const hidden: string[] = [];
      for (
        let up = c.index.parent.get(itemId);
        up !== undefined && up !== c.index.rootId;
        up = c.index.parent.get(up)
      )
        if (!c.expanded.ids.includes(up)) hidden.push(up);
      if (hidden.length > 0)
        withTreeCause(c, c.cause ?? { reason: "api", id: itemId }, () =>
          c.expanded.set((ids) => [...new Set([...ids, ...hidden.reverse()])]),
        );
      setError(c, undefined);
      c.extras.renameSession = Number(c.extras.renameSession ?? 0) + 1;
      c.extras.renameFocus = itemId;
      withTreeCause(c, c.cause ?? { reason: "api", id: itemId }, () =>
        item.setFocused(),
      );
      tree.applySubStateUpdate("renamingItem", itemId);
      tree.applySubStateUpdate("renamingValue", item.getItemName());
    },
    getRenameInputProps: ({ tree, item }) => {
      const c = treeViewInternals(tree);
      const data = item.getDataRef<RenameData>();
      // Only the mount startRenaming asked for takes focus: a field remounted by its folder
      // reopening leaves focus where it is.
      data.current.inputRef ??= (node) => {
        if (!node) {
          c.extras.renameInput = null;

          return;
        }
        c.extras.renameInput = node;
        if (c.extras.renameFocus !== item.getId()) return;
        c.extras.renameFocus = undefined;
        node.focus();
        node.select();
      };

      return {
        ref: data.current.inputRef,
        value: tree.getRenamingValue(),
        onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
          tree.applySubStateUpdate("renamingValue", event.target.value),
        onBlur: () => blurred(tree, item),
      };
    },
    getProps: ({ item, prev }) => {
      const props = prev?.() ?? {};

      return item.isRenaming() ? { ...props, "data-renaming": "" } : props;
    },
  },
  hotkeys: {
    renameItem: {
      hotkey: "F2",
      preventDefault: true,
      isEnabled: (tree) => onRow(tree) && !tree.getState().dnd,
      handler: (_, tree) => tree.getFocusedItem().startRenaming(),
    },
    abortRenaming: {
      hotkey: "Escape",
      allowWhenInputFocused: true,
      preventDefault: true,
      isEnabled: inInput,
      // Kept from the document, where a surrounding dialog would close on the same key.
      handler: (event, tree) => {
        event.stopPropagation();
        tree.abortRenaming();
      },
    },
    completeRenaming: {
      hotkey: "Enter",
      allowWhenInputFocused: true,
      preventDefault: true,
      isEnabled: inInput,
      handler: (_, tree) => tree.completeRenaming(),
    },
  },
  // A rename whose row left the tree or can no longer be renamed closes; its field had focus,
  // the row takes it.
  afterCommit: (tree) => {
    const c = treeViewInternals(tree);
    const id = tree.getState().renamingItem;
    if (id === null || id === undefined) return;
    if (c.index.has(id) && canRename(c, id)) return;
    const input = inputOf(c);
    close(tree, c.index.has(id) && !!input && document.activeElement === input);
  },
  rowFocus: (tree, id) =>
    tree.getState().renamingItem === id
      ? inputOf(treeViewInternals(tree))
      : undefined,
};

// Spread into useTreeView's features: F2 or item.startRenaming() opens a row's name for editing.
function renameFeatures() {
  return [renamingFeature, treeRenameFeature];
}

type TreeItemRenameProps = Omit<
  React.ComponentProps<typeof Input>,
  "value" | "defaultValue"
>;

// The stock Input in place of the row's label while it renames, with the consumer's error
// below it; renders nothing otherwise, so it sits beside TreeItemLabel in a row.
function TreeItemRename({
  className,
  ref,
  onChange,
  onBlur,
  "aria-describedby": describedBy,
  ...props
}: TreeItemRenameProps) {
  "use no memo";
  const tree = useTreeContext();
  const { id, item } = useTreeItemContext();
  const c = treeViewInternals(tree);
  const errorId = React.useId();
  const renaming = item.isRenaming();
  const input = renaming
    ? (item.getRenameInputProps() as {
        ref: (node: HTMLInputElement | null) => void;
        value: string;
        onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
        onBlur: () => void;
      })
    : undefined;
  const inputRef = input?.ref;
  const composedRef = React.useCallback(
    (node: HTMLInputElement | null) => {
      inputRef?.(node);
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [inputRef, ref],
  );
  if (!input) return null;
  const error = errorOf(c, id);
  const described = [describedBy, error ? errorId : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      data-slot="tree-item-rename"
      className={cn("flex min-w-0 flex-1 flex-col gap-1", error && "pb-1")}
    >
      <Input
        className={cn("select-text", className)}
        {...props}
        ref={composedRef}
        aria-label={tree.labels.renameInput(tree.getNode(id)?.name ?? "")}
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        value={input.value}
        onChange={(event) => {
          onChange?.(event);
          input.onChange(event);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          input.onBlur();
        }}
      />
      {error ? (
        <span id={errorId} className="text-xs text-destructive">
          {error}
        </span>
      ) : null}
    </span>
  );
}

export { renameFeatures, TreeItemRename };
export type { TreeItemRenameProps };
