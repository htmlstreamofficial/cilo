"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import {
  dragAndDropFeature,
  keyboardDragAndDropFeature,
} from "@headless-tree/core";
import type {
  DndDataRef,
  DragTarget,
  HotkeyConfig,
  ItemInstance,
  TreeInstance,
} from "@headless-tree/core";

import { cva } from "class-variance-authority";

import { Button } from "@/components/ui/button";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";

import {
  treeViewInternals,
  useTreeContext,
  useTreeItemContext,
  withTreeCause,
} from "@/components/ui/cilo/tree/tree";
import type {
  TreeChangeDetails,
  TreeMove,
  TreeNode,
  TreeView,
  TreeViewFeature,
} from "@/components/ui/cilo/tree/tree";

type Controller = ReturnType<typeof treeViewInternals>;
type Engine = TreeInstance<TreeNode>;
type DropPosition = "before" | "inside" | "after";
// Where focus goes when a keyboard move stops: back to the row, only the tab stop, or nowhere.
type Restore = "dom" | "row" | "none";

const OPEN_ON_DROP_DELAY = 800;

interface Rejected {
  id: string;
  position: DropPosition;
}

// The part's own bookkeeping, kept beside the tree's.
interface SortableState {
  keyboard: boolean;
  target: string;
  rejected?: Rejected;
  focus?: {
    id: string;
    parentId: string;
    index: Controller["index"];
    event: Event | null;
  };
  announcers: number;
  text: string;
  handles: number;
  restore?: Restore;
  // The key that last said or stepped a place, and how often it stepped on: a few at most.
  stepKey?: KeyboardEvent | null;
  steps?: number;
}

function stateOf(c: Controller): SortableState {
  c.extras.sortable ??= {
    keyboard: false,
    target: "",
    announcers: 0,
    text: "",
    handles: 0,
  } satisfies SortableState;

  return c.extras.sortable as SortableState;
}

function nameOf(c: Controller, id: string | undefined) {
  return id === undefined ? "" : (c.index.node(id)?.name ?? "");
}

function names(c: Controller, ids: string[]) {
  return ids.map((id) => nameOf(c, id)).join(", ");
}

function childrenOf(c: Controller, id: string) {
  return c.index
    .children(id)
    .filter((child) => c.index.parent.get(child) === id);
}

// A parent's children once the moved ids have left it.
function remaining(c: Controller, parentId: string, ids: string[]) {
  return childrenOf(c, parentId).filter((id) => !ids.includes(id));
}

function ancestors(c: Controller, id: string) {
  const chain: string[] = [];
  let at = c.index.parent.get(id);
  while (at !== undefined && at !== c.index.rootId) {
    chain.push(at);
    at = c.index.parent.get(at);
  }

  return chain;
}

// A moved folder carries what is under it: an id whose ancestor also moves is dropped.
function topmost(c: Controller, ids: string[]) {
  const moving = new Set(ids);

  return ids.filter((id) => !ancestors(c, id).some((up) => moving.has(up)));
}

// Visible rows first, in their order: the first id is the one focus follows.
function ordered(c: Controller, list: string[]) {
  const ids = topmost(c, list);
  const at = (id: string) => {
    const row = c.rows.indexOf(id);

    return row < 0 ? Number.MAX_SAFE_INTEGER : row;
  };

  return [...ids].sort((a, b) => at(a) - at(b));
}

// A folder whose children are known from items: an unloaded or failed one takes nothing yet,
// and one loadChildren filled neither, since onMove could not list what it holds.
function canContain(c: Controller, id: string) {
  if (id === c.index.rootId) return true;
  const node = c.index.node(id);
  if (!node || !c.index.has(id) || c.index.isUnknown(id)) return false;
  const own = Object.hasOwn(c.options.items, id)
    ? c.options.items[id]
    : undefined;
  if (c.lazyChildren.has(id) && !Array.isArray(own?.children)) return false;

  return Array.isArray(node.children) || !!node.folder;
}

function canDrag(c: Controller, ids: string[]) {
  return (
    ids.length > 0 &&
    // A node loadChildren gave lives only in the tree, never in the items onMove rewrites.
    ids.every(
      (id) =>
        c.index.has(id) &&
        !c.index.isDisabled(id) &&
        Object.hasOwn(c.options.items, id),
    ) &&
    (c.options.canDrag?.(ids) ?? true)
  );
}

// Never into the moved nodes or anything under them (collapsed branches included), never
// inside a leaf or a disabled folder, never a disabled node; then the consumer's canDrop.
function allowed(c: Controller, move: TreeMove) {
  const { ids, parentId, index } = move;
  if (new Set(ids).size !== ids.length || !canDrag(c, ids)) return false;
  if (ids.includes(c.index.rootId) || !canContain(c, parentId)) return false;
  if (parentId !== c.index.rootId && c.index.isDisabled(parentId)) return false;
  const chain = [parentId, ...ancestors(c, parentId)];
  if (ids.some((id) => chain.includes(id))) return false;
  const size = remaining(c, parentId, ids).length;
  if (!Number.isInteger(index) || index < 0 || index > size) return false;

  return c.options.canDrop?.(move) ?? true;
}

// The engine's target as a move: between rows its insertion index, inside a folder the end.
function moveFor(
  c: Controller,
  items: ItemInstance<TreeNode>[],
  target: DragTarget<TreeNode>,
): TreeMove {
  const ids = ordered(
    c,
    items.map((item) => item.getId()),
  );
  const parentId = target.item.getId();
  const index =
    "insertionIndex" in target
      ? target.insertionIndex
      : remaining(c, parentId, ids).length;

  return { ids, parentId, index };
}

function placeText(c: Controller, move: TreeMove) {
  const rest = remaining(c, move.parentId, move.ids);

  return c.labels.movePosition({
    position: move.index + 1,
    size: rest.length + move.ids.length,
    parent: nameOf(c, move.parentId),
    after: move.index > 0 ? nameOf(c, rest[move.index - 1]) : undefined,
  });
}

// Words go to a mounted TreeMoveAnnouncer, else to the tree's own status region.
function announce(c: Controller, text: string) {
  const state = stateOf(c);
  if (state.announcers === 0) {
    c.announce(text);

    return;
  }
  // A trailing space makes the same words twice a change, so they are read twice.
  state.text = state.text === text ? `${text} ` : text;
  c.bumpUi();
}

// Hands the move to onMove, opens the new parent's chain and keeps focus on the first id.
function perform(c: Controller, move: TreeMove, cause: TreeChangeDetails) {
  const state = stateOf(c);
  state.keyboard = false;
  // Nothing known to move: refused without words, as no row was named.
  const known = move.ids.filter((id) => c.index.has(id));
  if (known.length === 0) return false;
  if (!allowed(c, move)) {
    announce(
      c,
      c.labels.moveRejected(names(c, known), nameOf(c, move.parentId)),
    );

    return false;
  }
  const onMove = c.options.onMove;
  if (!onMove) return false;
  const first = move.ids[0]!;
  // Dropped where the nodes already are: nothing moves, and it is said as a cancel.
  const kids = childrenOf(c, move.parentId);
  if (move.ids.every((id, i) => kids[move.index + i] === id)) {
    withTreeCause(c, cause, () =>
      c.engine?.getItemInstance(first).setFocused(),
    );
    announce(c, c.labels.moveCancelled);

    return false;
  }
  const reveal = [move.parentId, ...ancestors(c, move.parentId)].filter(
    (id) => id !== c.index.rootId,
  );
  withTreeCause(c, cause, () => {
    onMove(move);
    // Under expandMode single the reveal reads the moved ids in their new places.
    c.moving = move;
    try {
      c.expanded.set((ids) =>
        reveal.every((id) => ids.includes(id))
          ? ids
          : [...new Set([...ids, ...reveal])],
      );
    } finally {
      c.moving = null;
    }
    c.engine?.getItemInstance(first).setFocused();
  });
  state.focus = {
    id: first,
    parentId: move.parentId,
    index: c.index,
    event: c.keyEvent,
  };
  announce(c, c.labels.moved(names(c, move.ids), nameOf(c, move.parentId)));

  return true;
}

// The selected rows a move takes along: only visible ones, never a node in a collapsed folder.
function visibleSelection(c: Controller) {
  return c.selected.ids.filter((id) => c.rows.includes(id));
}

// The ids a keyboard move picks up: the selection the focused row belongs to, or the row.
function pickedIds(c: Controller) {
  const focused = c.focused;
  if (focused === null) return [];
  const inSelection = c.mode === "multiple" && c.selected.ids.includes(focused);

  return inSelection ? visibleSelection(c) : [focused];
}

// Stops a keyboard move from outside its keys: focus left the tree or a pointer pressed in it.
function cancelMove(tree: Engine, restore: Restore) {
  const state = stateOf(treeViewInternals(tree));
  if (!state.keyboard) return;
  state.restore = restore;
  tree.stopKeyboardDrag();
}

function startMove(c: Controller, ids?: string[]) {
  const engine = c.engine;
  if (!engine) return;
  // Only visible rows move by keyboard, as a selection's hidden rows stay behind.
  const list = ordered(
    c,
    (ids ?? pickedIds(c)).filter((id) => c.rows.includes(id)),
  );
  if (!canDrag(c, list)) return;
  const state = stateOf(c);
  state.focus = undefined;
  state.rejected = undefined;
  if (c.focused !== list[0])
    withTreeCause(c, { reason: "api", id: list[0] }, () =>
      engine.getItemInstance(list[0]!).setFocused(),
    );
  engine.updateDomFocus();
  engine.startKeyboardDrag(list.map((id) => engine.getItemInstance(id)));
}

function onRow(tree: Engine) {
  const event = treeViewInternals(tree).keyEvent;
  const target = event?.target;

  return (
    target instanceof HTMLElement &&
    target.getAttribute("role") === "treeitem" &&
    !event!.isComposing &&
    event!.keyCode !== 229
  );
}

// The engine matches Alt and Meta only by their side, so the start key is registered twice.
function sided(hotkey: string, side: "Left" | "Right") {
  return hotkey
    .split("+")
    .map((key) => {
      const lower = key.toLowerCase();

      return lower === "alt" || lower === "meta" ? `${key}${side}` : key;
    })
    .join("+");
}

function startHotkey(
  tree: Engine,
  side: "Left" | "Right",
): HotkeyConfig<TreeNode> {
  return {
    // Read on every key, so a new moveStartHotkey applies at once.
    get hotkey() {
      const c = treeViewInternals(tree);

      return sided(c.moveHotkey, side);
    },
    preventDefault: true,
    isEnabled: (t) => onRow(t) && !t.getState().dnd,
    handler: (_, t) => startMove(treeViewInternals(t)),
  };
}

// A place is where the nodes land: two engine targets around the picked row are one place.
function moveKey(move: TreeMove) {
  return `${move.parentId}:${move.index}`;
}

// The row a valid target marks: before the child it lands above, after the last, or inside.
function dropPlace(
  c: Controller,
  target: DragTarget<TreeNode> | null | undefined,
): Rejected | null {
  if (!target) return null;
  const parentId = target.item.getId();
  const kids = childrenOf(c, parentId);
  if (!("childIndex" in target) || kids.length === 0)
    return { id: parentId, position: "inside" };

  return target.childIndex < kids.length
    ? { id: kids[target.childIndex]!, position: "before" }
    : { id: kids[kids.length - 1]!, position: "after" };
}

// After the engine's dragover: a refused candidate is marked and announced once per row,
// and the last valid target stops showing.
function dragOver(
  tree: Engine,
  item: ItemInstance<TreeNode>,
  event: React.DragEvent,
) {
  const c = treeViewInternals(tree);
  const state = stateOf(c);
  const dragged = tree.getState().dnd?.draggedItems;
  if (!dragged?.length) return;
  if (tree.getDataRef<DndDataRef>().current.lastAllowDrop) {
    if (state.rejected) {
      state.rejected = undefined;
      c.bumpUi();
    }

    return;
  }
  const id = item.getId();
  const rect = item.getElement()?.getBoundingClientRect();
  const position: DropPosition =
    rect && event.clientY - rect.top < rect.height / 2 ? "before" : "after";
  const known = state.rejected?.id === id;
  if (known && state.rejected?.position === position) return;
  state.rejected = { id, position };
  tree.applySubStateUpdate("dnd", (dnd) => ({
    ...dnd,
    dragTarget: undefined,
    draggingOverItem: item,
  }));
  if (!known) {
    const ids = ordered(
      c,
      dragged.map((d) => d.getId()),
    );
    const parent = c.index.parent.get(id) ?? c.index.rootId;
    announce(c, c.labels.moveRejected(names(c, ids), nameOf(c, parent)));
  }
}

// The engine reads a row's level gesture from its left edge; right to left, the pointer's
// distance from the row's right edge is handed to it instead.
function mirrored(item: ItemInstance<TreeNode>, event: React.DragEvent) {
  const row = item.getElement();
  if (!row || getComputedStyle(row).direction !== "rtl") return event;
  const rect = row.getBoundingClientRect();
  const clientX = rect.left + rect.right - event.clientX;

  return new Proxy(event, {
    get: (target, key) =>
      key === "clientX" ? clientX : Reflect.get(target, key, target),
  });
}

// The engine clears its target 100 ms after the pointer leaves every row; the mark goes too.
function dragLeave(tree: Engine) {
  setTimeout(() => {
    const c = treeViewInternals(tree);
    const state = stateOf(c);
    const ref = tree.getDataRef<DndDataRef>().current;
    if (ref.lastDragCode !== "no-drag" || !state.rejected) return;
    state.rejected = undefined;
    c.bumpUi();
  }, 120);
}

// From the picked row's own place, the engine's own upward step finds the nearest place above.
function searchUp(tree: Engine, items: ItemInstance<TreeNode>[]) {
  const first = items[0]!;
  const parent = first.getParent();
  if (!parent) return;
  const at = first.getIndexInParent();
  const own: DragTarget<TreeNode> = {
    item: parent,
    childIndex: at,
    insertionIndex: at,
    dragLineIndex: first.getItemMeta().index,
    dragLineLevel: first.getItemMeta().level,
  };
  tree.applySubStateUpdate("dnd", { draggedItems: items, dragTarget: own });
  const presets = tree.getHotkeyPresets() as Record<
    string,
    HotkeyConfig<TreeNode>
  >;
  presets.dragUp?.handler?.(new KeyboardEvent("keydown"), tree);
  if (tree.getState().dnd?.dragTarget === own)
    tree.applySubStateUpdate("dnd", { draggedItems: items });
}

const sortableListVariants = cva("relative");

const sortableItemVariants = cva(
  "data-dragging:opacity-50 data-[drop-target=inside]:bg-primary/10 data-[drop-target=inside]:outline-1 data-[drop-target=inside]:outline-primary data-drop-rejected:cursor-not-allowed data-drop-rejected:bg-destructive/10 data-drop-rejected:outline-1 data-drop-rejected:outline-destructive data-drop-rejected:outline-dashed",
);

// The engine's drag and drop with the tree's rules: our canDrop and onMove, a pickup in row
// order that writes no selection under selectionMode none, a configurable start key.
const treeSortableFeature: TreeViewFeature = {
  key: "cilo-tree-sortable",
  overwrites: ["drag-and-drop", "keyboard-drag-and-drop"],
  getDefaultConfig: (defaultConfig, tree) => ({
    ...defaultConfig,
    canDrag: (items: ItemInstance<TreeNode>[]) =>
      canDrag(
        treeViewInternals(tree),
        items.map((item) => item.getId()),
      ),
    canDrop: (
      items: ItemInstance<TreeNode>[],
      target: DragTarget<TreeNode>,
    ) => {
      const c = treeViewInternals(tree);

      return allowed(c, moveFor(c, items, target));
    },
    onDrop: (items: ItemInstance<TreeNode>[], target: DragTarget<TreeNode>) => {
      const c = treeViewInternals(tree);
      const move = moveFor(c, items, target);
      perform(c, move, { reason: "move", id: move.ids[0] });
    },
  }),
  onTreeMount: (tree) => {
    const presets = tree.getHotkeyPresets() as Record<
      string,
      HotkeyConfig<TreeNode>
    >;
    presets.startDrag = startHotkey(tree, "Left");
    presets.customMoveStartRight = startHotkey(tree, "Right");
  },
  treeInstance: {
    getContainerProps: ({ tree, prev }, label) => {
      const props = prev?.(label) ?? {};

      return {
        ...props,
        // Focus leaving the tree ends a keyboard move, so a later Enter elsewhere drops nothing.
        onBlur: (event: React.FocusEvent) => {
          const next = event.relatedTarget;
          const list = treeViewInternals(tree).list;
          if (!next || !list?.contains(next)) cancelMove(tree, "row");
        },
        // A press in the tree ends it too; the press then focuses what it lands on.
        onPointerDown: (event: React.PointerEvent) => {
          (props.onPointerDown as React.PointerEventHandler | undefined)?.(
            event,
          );
          stateOf(treeViewInternals(tree)).focus = undefined;
          cancelMove(tree, "none");
        },
        // A key after the drop means the user went on: a late onMove no longer takes focus.
        onKeyDown: (event: React.KeyboardEvent) => {
          (props.onKeyDown as React.KeyboardEventHandler | undefined)?.(event);
          const state = stateOf(treeViewInternals(tree));
          if (state.focus && state.focus.event !== event.nativeEvent)
            state.focus = undefined;
        },
        className: cn(sortableListVariants(), props.className as string),
      };
    },
    startKeyboardDrag: ({ tree, prev }, items) => {
      prev?.(items);
      const c = treeViewInternals(tree);
      // Nodes the rules refuse never start, from the engine's own call too.
      if (
        !canDrag(
          c,
          items.map((item) => item.getId()),
        )
      ) {
        if (tree.getState().dnd) tree.applySubStateUpdate("dnd", null);

        return;
      }
      // The engine looks for a place below the row only; the places above count too.
      if (!tree.getState().dnd?.dragTarget && items.length > 0)
        searchUp(tree, items);
      const dnd = tree.getState().dnd;
      // No place the nodes may go: the move never starts, and the user is told.
      if (!dnd?.dragTarget || !dnd.draggedItems) {
        if (dnd) tree.applySubStateUpdate("dnd", null);
        const ids = items.map((item) => item.getId());
        if (ids.length > 0)
          announce(
            c,
            c.labels.moveRejected(
              names(c, ids),
              nameOf(c, c.index.parent.get(ids[0]!) ?? c.index.rootId),
            ),
          );

        return;
      }
      const state = stateOf(c);
      state.keyboard = true;
      state.target = moveKey(moveFor(c, dnd.draggedItems, dnd.dragTarget));
      state.stepKey = c.keyEvent;
      const ids = dnd.draggedItems.map((item) => item.getId());
      announce(
        c,
        `${c.labels.movePickedUp(names(c, ids))} ${placeText(
          c,
          moveFor(c, dnd.draggedItems, dnd.dragTarget),
        )}`,
      );
    },
    // Escape puts focus back on the first picked-up row and says the move was cancelled; a
    // blur gives that row only the tab stop, a pointer press leaves focus to the press.
    stopKeyboardDrag: ({ tree, prev }) => {
      const dragged = tree.getState().dnd?.draggedItems;
      prev?.();
      const c = treeViewInternals(tree);
      const state = stateOf(c);
      const restore = state.restore ?? "dom";
      state.restore = undefined;
      if (!state.keyboard) return;
      state.keyboard = false;
      const first = dragged?.[0];
      if (first && restore !== "none") {
        withTreeCause(c, { reason: "keyboard", id: first.getId() }, () =>
          first.setFocused(),
        );
        if (restore === "dom") tree.updateDomFocus();
      }
      announce(c, c.labels.moveCancelled);
    },
  },
  itemInstance: {
    // A closed folder held over opens as part of the drag, reported as a move from it.
    expand: ({ tree, itemId, prev }) => {
      const c = treeViewInternals(tree);
      if (!tree.getState().dnd?.draggedItems || stateOf(c).keyboard) {
        prev?.();

        return;
      }
      withTreeCause(c, { reason: "move", id: itemId }, () => prev?.());
    },
    getDragHandleProps: ({ tree, item, itemId, prev }) => {
      const props = prev?.() ?? {};
      const c = treeViewInternals(tree);

      return {
        ...props,
        draggable: !c.index.isDisabled(itemId),
        onDragStart: (event: React.DragEvent) => {
          const selected = c.mode !== "none" && item.isSelected();
          const ids = ordered(c, selected ? visibleSelection(c) : [itemId]);
          if (!canDrag(c, ids)) {
            event.preventDefault();

            return;
          }
          const state = stateOf(c);
          state.focus = undefined;
          state.rejected = undefined;
          if (
            !selected &&
            c.mode !== "none" &&
            tree.getConfig().draggedItemOverwritesSelection
          )
            withTreeCause(
              c,
              { reason: "move", id: itemId, event: event.nativeEvent },
              () => c.selected.set([itemId]),
            );
          event.dataTransfer?.setData("text/plain", names(c, ids));
          if (event.dataTransfer) event.dataTransfer.effectAllowed = "move";
          tree.applySubStateUpdate("dnd", {
            draggedItems: ids.map((id) => tree.getItemInstance(id)),
            draggingOverItem: tree.getFocusedItem(),
          });
        },
      };
    },
    getProps: ({ tree, item, itemId, prev }) => {
      const props = prev?.() ?? {};
      const c = treeViewInternals(tree);
      const state = stateOf(c);
      const dnd = tree.getState().dnd;
      const rejected =
        state.rejected?.id === itemId ? state.rejected : undefined;
      const place = dropPlace(c, dnd?.dragTarget);
      const position =
        rejected?.position ??
        (place?.id === itemId ? place.position : undefined);

      return {
        ...props,
        onDragOver: (event: React.DragEvent) => {
          props.onDragOver?.(mirrored(item, event));
          dragOver(tree, item, event);
        },
        onDragLeave: (event: React.DragEvent) => {
          props.onDragLeave?.(event);
          dragLeave(tree);
        },
        "data-dragging": dnd?.draggedItems?.some((d) => d.getId() === itemId)
          ? ""
          : undefined,
        "data-drop-target": position,
        "data-drop-rejected": rejected ? "" : undefined,
        className: cn(sortableItemVariants(), props.className as string),
      };
    },
  },
  hotkeys: {
    // Kept from the document, where a surrounding dialog would close on the same key.
    cancelDrag: {
      hotkey: "Escape",
      isEnabled: (tree) => !!tree.getState().dnd,
      handler: (event, tree) => {
        event.stopPropagation();
        tree.stopKeyboardDrag();
      },
    },
  },
  afterCommit: (tree) => {
    const c = treeViewInternals(tree);
    const state = stateOf(c);
    const config = tree.getConfig();
    const delay = c.options.openOnDropDelay ?? OPEN_ON_DROP_DELAY;
    const overwrite = c.mode !== "none";
    if (
      config.openOnDropDelay !== delay ||
      config.draggedItemOverwritesSelection !== overwrite
    )
      tree.setConfig((prev) => ({
        ...prev,
        openOnDropDelay: delay,
        draggedItemOverwritesSelection: overwrite,
      }));

    const dnd = tree.getState().dnd;
    if (!dnd?.draggedItems) {
      state.keyboard = false;
      if (state.rejected) {
        state.rejected = undefined;
        c.bumpUi();
      }
    }
    // A keyboard move says each new place once; an arrow that lands on the same place (the
    // engine's targets either side of the picked row) steps on, and the place scrolls in.
    if (state.keyboard && dnd?.dragTarget && dnd.draggedItems) {
      const move = moveFor(c, dnd.draggedItems, dnd.dragTarget);
      const key = moveKey(move);
      const arrow = c.keyEvent?.key;
      if (c.keyEvent !== state.stepKey) state.steps = 0;
      if (
        key === state.target &&
        (state.steps ?? 0) < 3 &&
        (arrow === "ArrowUp" || arrow === "ArrowDown")
      ) {
        state.stepKey = c.keyEvent;
        state.steps = (state.steps ?? 0) + 1;
        const presets = tree.getHotkeyPresets() as Record<
          string,
          HotkeyConfig<TreeNode>
        >;
        presets[arrow === "ArrowUp" ? "dragUp" : "dragDown"]?.handler?.(
          c.keyEvent!,
          tree,
        );
      } else if (key !== state.target) {
        state.target = key;
        // A key that reached a new place steps no further.
        state.stepKey = c.keyEvent;
        state.steps = 3;
        announce(c, placeText(c, move));
        const place = dropPlace(c, dnd.dragTarget);
        if (place)
          tree
            .getItemInstance(place.id)
            .getElement()
            ?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
      }
    }

    // Once the consumer's items carry the move, the moved row holds focus where it went.
    const focus = state.focus;
    if (focus && c.index !== focus.index) {
      state.focus = undefined;
      if (c.index.parent.get(focus.id) !== focus.parentId) return;
      const row = tree.getItemInstance(focus.id).getElement();
      const active = document.activeElement;
      if (
        row &&
        (!active || active === document.body || c.list?.contains(active))
      )
        row.focus();
    }
  },
};

// Spread into useTreeView's features: rows drag and drop, and the start key (Alt+Shift+M by
// default, moveStartHotkey) or startKeyboardMove() moves the focused row with the arrows.
function sortableFeatures() {
  return [dragAndDropFeature, keyboardDragAndDropFeature, treeSortableFeature];
}

const treeDragLineVariants = cva(
  "pointer-events-none absolute top-(--tree-drag-top) start-(--tree-drag-start) z-10 h-0 w-(--tree-drag-width) -translate-y-1/2 border-t-2 border-primary before:absolute before:-start-1 before:-top-1.25 before:size-2 before:rounded-full before:border-2 before:border-primary before:bg-background",
);

type TreeDragLineProps<T = unknown> = React.ComponentProps<"div"> & {
  tree: TreeView<T>;
};

// The line between rows where a drop would land, drawn inside the tree's list from the
// engine's geometry; a folder target shows on its row instead.
function TreeDragLine<T = unknown>({
  tree,
  className,
  style,
  ...props
}: TreeDragLineProps<T>) {
  "use no memo";
  const list = tree.getElement();
  if (!list) return null;
  const line = tree.getDragLineData();
  // Right to left, the line starts at the level's indent from the row's right edge.
  let start = line?.left ?? 0;
  if (line && getComputedStyle(list).direction === "rtl") {
    const level = tree.getDragTarget();
    const indent =
      (level && "dragLineLevel" in level ? level.dragLineLevel : 0) *
      (tree.getConfig().indent ?? 0);
    start =
      list.getBoundingClientRect().width - line.left - line.width + indent;
  }

  return createPortal(
    <div
      data-slot="tree-drag-line"
      aria-hidden="true"
      hidden={!line}
      style={
        {
          ...style,
          "--tree-drag-top": `${line?.top ?? 0}px`,
          "--tree-drag-start": `calc(${start}px + var(--spacing) * 2)`,
          "--tree-drag-width": `calc(${line?.width ?? 0}px - var(--spacing) * 2)`,
        } as React.CSSProperties
      }
      className={cn(treeDragLineVariants(), className)}
      {...props}
    />,
    list,
  );
}

type TreeDragHandleProps = Omit<
  React.ComponentProps<typeof Button>,
  "draggable" | "onDragStart" | "onDragEnd"
>;

// A grip that alone starts a drag: while one is mounted, rows stop being draggable themselves.
// Pointer only: keys move from the row, so it is hidden from assistive tech and the tab order.
function TreeDragHandle({ className, onFocus, ...props }: TreeDragHandleProps) {
  "use no memo";
  const tree = useTreeContext();
  const { id, item } = useTreeItemContext();
  const c = treeViewInternals(tree);

  // Counted per tree: the first grip switches rows to handles, the last one back.
  React.useLayoutEffect(() => {
    const state = stateOf(c);
    const separate = (value: boolean) => {
      c.engine?.setConfig((prev) => ({ ...prev, seperateDragHandle: value }));
      c.bumpUi();
    };
    state.handles++;
    if (state.handles === 1) separate(true);

    return () => {
      state.handles--;
      if (state.handles === 0) separate(false);
    };
  }, [c]);

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      tabIndex={-1}
      aria-hidden="true"
      data-slot="tree-drag-handle"
      className={cn("cursor-grab active:cursor-grabbing", className)}
      {...(item.getDragHandleProps() as React.ComponentProps<"button">)}
      {...props}
      onFocus={(event) => {
        onFocus?.(event);
        tree.focus(id);
      }}
    >
      <IconPlaceholder
        lucide="GripVerticalIcon"
        hugeicons="DragDropVerticalIcon"
        phosphor="DotsSixVerticalIcon"
        tabler="IconGripVertical"
        remixicon="RiDraggable"
      />
    </Button>
  );
}

// A mounted announcer takes the tree's move words; the count goes down as it unmounts.
function countAnnouncer(c: Controller) {
  const state = stateOf(c);
  state.announcers++;

  return () => {
    state.announcers--;
  };
}

type TreeMoveAnnouncerProps<T = unknown> = React.ComponentProps<"div"> & {
  tree: TreeView<T>;
};

// A polite live region for the moves of one tree: pickup, each place, refusals, the drop and a
// cancel, in the tree's labels. Without it, the tree's own status region says them.
function TreeMoveAnnouncer<T = unknown>({
  tree,
  className,
  children,
  ...props
}: TreeMoveAnnouncerProps<T>) {
  "use no memo";
  const c = treeViewInternals(tree) as Controller;
  const state = stateOf(c);

  React.useLayoutEffect(() => countAnnouncer(c), [c]);

  return (
    <div
      data-slot="tree-move-announcer"
      role="status"
      aria-live="polite"
      className={cn("sr-only", className)}
      {...props}
    >
      {children}
      {state.text}
    </div>
  );
}

interface TreeMoveApi {
  canMoveTo: (ids: string[], parentId: string, index?: number) => boolean;
  move: (ids: string[], parentId: string, index?: number) => boolean;
  startKeyboardMove: (ids?: string[]) => void;
}

// Moves without dragging, for a "Move to…" menu or dialog and for touch: the same rules and
// onMove as a drop; index defaults to the end of the parent. move returns whether it went.
function useTreeMove<T>(tree: TreeView<T>): TreeMoveApi {
  "use no memo";
  const c = treeViewInternals(tree) as Controller;
  const toMove = (list: string[], parentId: string, index?: number) => {
    const ids = topmost(c, list);

    return {
      ids,
      parentId,
      index: index ?? remaining(c, parentId, ids).length,
    };
  };

  return {
    canMoveTo: (ids, parentId, index) =>
      allowed(c, toMove(ids, parentId, index)),
    move: (ids, parentId, index) => {
      const move = toMove(ids, parentId, index);

      return perform(c, move, { reason: "move", id: move.ids[0] });
    },
    startKeyboardMove: (ids) => startMove(c, ids),
  };
}

export {
  sortableFeatures,
  TreeDragLine,
  TreeDragHandle,
  TreeMoveAnnouncer,
  useTreeMove,
};
export type {
  TreeDragLineProps,
  TreeDragHandleProps,
  TreeMoveAnnouncerProps,
  TreeMoveApi,
};
