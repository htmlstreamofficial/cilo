"use client";

import * as React from "react";

import {
  hotkeysCoreFeature,
  selectionFeature,
  syncDataLoaderFeature,
} from "@headless-tree/core";
import type {
  CustomHotkeysConfig,
  FeatureImplementation,
  ItemInstance,
  TreeConfig,
  TreeInstance,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";

// One node of the consumer's record: absent children is a leaf unless folder is set, which marks
// children not known yet (loadChildren fetches them); [] is a folder known to be empty.
interface TreeNode<T = unknown> {
  name: string;
  children?: string[];
  folder?: boolean;
  disabled?: boolean;
  data?: T;
}

type TreeItems<T = unknown> = Record<string, TreeNode<T>>;

// What loadChildren answers: a record by id, or id-node pairs (a Map, an array) when ids are
// integer-like, since a record lists those first in ascending order.
type TreeLoadResult<T = unknown> =
  TreeItems<T> | Iterable<readonly [string, TreeNode<T>]>;

type TreeSelectionMode = "none" | "single" | "multiple";
type TreeExpandMode = "multiple" | "single";
type TreeActivation = "select" | "expand" | "action";
type TreeChangeReason =
  "click" | "keyboard" | "typeahead" | "load" | "move" | "removed" | "api";
type TreeBranchStatus = "unknown" | "loading" | "loaded" | "failed";
type TreePart = "checkbox" | "rename" | "sortable";

interface TreeChangeDetails {
  reason: TreeChangeReason;
  id?: string;
  event?: Event;
}

interface TreeBranch {
  status: TreeBranchStatus;
  error?: unknown;
}

// A move the sortable part proposes: the ids land under parentId at index, counted after
// the moved ids leave their places.
interface TreeMove {
  ids: string[];
  parentId: string;
  index: number;
}

// Where a move would land, in words: position of size among parent's children, after a sibling.
interface TreeMovePlace {
  position: number;
  size: number;
  parent: string;
  after?: string;
}

interface TreeLabels {
  loading: string;
  failed: string;
  retry: string;
  empty: string;
  emptyBranch: (name: string) => string;
  loadFailed: (name: string) => string;
  actionsHint: string;
  renameHint: string;
  renameInput: (name: string) => string;
  moveInstructions: (key: string) => string;
  movePickedUp: (name: string) => string;
  movePosition: (place: TreeMovePlace) => string;
  moved: (name: string, target: string) => string;
  moveRejected: (name: string, target: string) => string;
  moveCancelled: string;
}

// The words the core and its parts write; useTreeView's labels option replaces any of them.
const TREE_LABELS: TreeLabels = {
  loading: "Loading",
  failed: "Couldn't load.",
  retry: "Retry",
  empty: "No items",
  emptyBranch: (name) => `${name} is empty`,
  loadFailed: (name) => `Couldn't load ${name}`,
  actionsHint: "Shift+F10 opens actions",
  renameHint: "F2 renames",
  renameInput: (name) => `Rename ${name}`,
  moveInstructions: (key) =>
    `${key} picks up, arrows choose a place, Enter drops, Escape cancels`,
  movePickedUp: (name) =>
    `${name} picked up. Arrows choose a place, Enter drops, Escape cancels.`,
  movePosition: ({ position, size, parent, after }) =>
    `${after ? `After ${after}, ` : ""}${position} of ${size} in ${parent}`,
  moved: (name, target) => `${name} moved to ${target}`,
  moveRejected: (name, target) => `${name} can't move to ${target}`,
  moveCancelled: "Move cancelled",
};

const TYPEAHEAD_MS = 500;
// The keys that pick up the focused row for a keyboard move, unless moveStartHotkey says others.
const MOVE_HOTKEY = "Alt+Shift+KeyM";
const EMPTY: string[] = [];
const TOMBSTONE: TreeNode = { name: "", children: [] };
// Controls a row may hold: a press on one never selects, expands or activates the row.
const INTERACTIVE =
  "button, a[href], input, textarea, select, [role=button], [role=checkbox], [role=menuitem], [contenteditable=''], [contenteditable=true]";
const FOCUSABLE = "button, a[href], input, textarea, select, [tabindex]";
// The engine's keys for the features each part brings.
const PART_KEYS: Record<TreePart, string> = {
  checkbox: "checkboxes",
  rename: "renaming",
  sortable: "drag-and-drop",
};

type HeldChange = (ids: string[], details: TreeChangeDetails) => void;

// What a part's fragment may add to the engine's feature.
type TreeViewFeature = FeatureImplementation & {
  // Brings the held values level with new data after every commit; a no-op once they agree.
  afterCommit?: (tree: TreeInstance<TreeNode>) => void;
  // Tells the entry row which rows read as checked, folders included.
  isChecked?: (
    c: Controller<unknown>,
    checked: ReadonlySet<string>,
    id: string,
  ) => boolean;
  // Where focus lands when it returns to a row: a control the part keeps open there, or the row.
  rowFocus?: (
    tree: TreeInstance<TreeNode>,
    id: string,
  ) => HTMLElement | null | undefined;
};

// The value or its default, never both.
type Held<K extends string> = (
  | ({ [P in `${K}Ids`]: string[] } & {
      [P in `default${Capitalize<K>}Ids`]?: never;
    })
  | ({ [P in `${K}Ids`]?: never } & {
      [P in `default${Capitalize<K>}Ids`]?: string[];
    })
) & {
  [P in `on${Capitalize<K>}IdsChange`]?: HeldChange;
};

type TreeViewOptions<T = unknown> = Held<"expanded"> &
  Held<"selected"> &
  Held<"checked"> &
  Held<"checkedIntent"> & {
    rootId: string;
    items: TreeItems<T>;
    // Kept in a ref: a new function each render never restarts a load.
    loadChildren?: (
      id: string,
      context: { signal: AbortSignal },
    ) => Promise<TreeLoadResult<T>>;
    // Bumped when the data source changes: in-flight loads abort, loaded branches are dropped.
    source?: string | number;
    defaultFocusedId?: string;
    onFocusedIdChange?: (id: string, details: TreeChangeDetails) => void;
    selectionMode?: TreeSelectionMode;
    // single: a folder that opens closes the other open folders under its parent.
    expandMode?: TreeExpandMode;
    activation?: TreeActivation;
    onAction?: (id: string, event: Event) => void;
    // The parts' fragments, read on the first render only.
    features?: FeatureImplementation[];
    // The parts' policies, read from here on every call.
    onRename?: (id: string, value: string) => string | void;
    canRename?: (id: string) => boolean;
    onMove?: (move: TreeMove) => void;
    canDrag?: (ids: string[]) => boolean;
    canDrop?: (move: TreeMove) => boolean;
    openOnDropDelay?: number;
    moveStartHotkey?: string;
    labels?: Partial<TreeLabels>;
    typeahead?: boolean;
  } & Pick<TreeConfig<TreeNode<T>>, "scrollToItem">;

type TreeView<T = unknown> = TreeInstance<TreeNode<T>> & {
  rootId: string;
  labels: TreeLabels;
  selectionMode: TreeSelectionMode;
  expandMode: TreeExpandMode;
  activation: TreeActivation;
  announcement: string;
  branch: (id: string) => TreeBranch;
  retry: (id: string) => void;
  focus: (id: string) => void;
  has: (part: TreePart) => boolean;
  isDisabled: (id: string) => boolean;
  getNode: (id: string) => TreeNode<T> | undefined;
  checkedIntentIds: string[];
};

// The record and its loaded branches, walked once per data revision.
interface TreeIndex<T> {
  rootId: string;
  parent: Map<string, string>;
  node: (id: string) => TreeNode<T> | undefined;
  children: (id: string) => string[];
  isUnknown: (id: string) => boolean;
  // Holds rows of its own, or may once it loads: what a check of it reaches.
  isFolder: (id: string) => boolean;
  // Drawn as a folder: children listed (even none) or not known yet; an empty answer is a leaf.
  opens: (id: string) => boolean;
  isDisabled: (id: string) => boolean;
  has: (id: string) => boolean;
}

function buildIndex<T>(
  rootId: string,
  items: TreeItems<T>,
  lazyNodes: ReadonlyMap<string, TreeNode<T>>,
  lazyChildren: ReadonlyMap<string, string[]>,
): TreeIndex<T> {
  // Own keys only: an id such as "constructor" is data, not Object.prototype.
  const node = (id: string) =>
    Object.hasOwn(items, id) ? items[id] : lazyNodes.get(id);
  const isUnknown = (id: string) => {
    const n = node(id);

    return !!n?.folder && !Array.isArray(n.children) && !lazyChildren.has(id);
  };
  // An id listed twice under one parent is one child.
  const lists = new Map<string, string[]>();
  const children = (id: string) => {
    let list = lists.get(id);
    if (list === undefined) {
      const own = node(id)?.children;
      const raw = Array.isArray(own) ? own : (lazyChildren.get(id) ?? EMPTY);
      const unique = new Set(raw);
      list = unique.size === raw.length ? raw : [...unique];
      lists.set(id, list);
    }

    return list;
  };
  const parent = new Map<string, string>();
  const queue = [rootId];
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i]!;
    for (const child of children(id)) {
      if (parent.has(child) || child === rootId) continue;
      parent.set(child, id);
      queue.push(child);
    }
  }
  const disabled = new Map<string, boolean>();
  const isDisabled = (id: string): boolean => {
    const known = disabled.get(id);
    if (known !== undefined) return known;
    const up = parent.get(id);
    const value =
      !!node(id)?.disabled ||
      (up !== undefined && up !== rootId && isDisabled(up));
    disabled.set(id, value);

    return value;
  };
  // Only children placed here count: one shown under another parent leaves this one empty.
  const isFolder = (id: string) =>
    isUnknown(id) || children(id).some((child) => parent.get(child) === id);

  return {
    rootId,
    parent,
    node,
    children,
    isUnknown,
    isFolder,
    opens: (id) => isFolder(id) || Array.isArray(node(id)?.children),
    isDisabled,
    has: (id) => parent.has(id),
  };
}

// The rows a reader can reach, in order: a failed branch shows no children.
function flatten<T>(index: TreeIndex<T>, expanded: ReadonlySet<string>) {
  const rows: string[] = [];
  const walk = (id: string) => {
    for (const child of index.children(id)) {
      if (index.parent.get(child) !== id) continue;
      rows.push(child);
      if (expanded.has(child)) walk(child);
    }
  };
  walk(index.rootId);

  return rows;
}

function sameIds(a: readonly string[], b: readonly string[]) {
  return a === b || (a.length === b.length && a.every((id, i) => id === b[i]));
}

function isRow(target: EventTarget | null | undefined): target is HTMLElement {
  return (
    target instanceof HTMLElement && target.getAttribute("role") === "treeitem"
  );
}

// A hotkey as people read it: "Alt+Shift+KeyM" says Alt+Shift+M.
function keyName(hotkey: string) {
  return hotkey
    .split("+")
    .map((key) => key.replace(/^(Key|Digit)(?=.)/, ""))
    .join("+");
}

type Cause = TreeChangeDetails;

interface HeldValue {
  ids: string[];
  set: (next: string[] | ((old: string[]) => string[]), cause?: Cause) => void;
}

// Held lists that switched between controlled and uncontrolled, each reported once per page.
const reportedModes = new Set<string>();

// A held id list: a trio whose array keeps its reference while its content stays the same,
// since the engine rebuilds on every new expandedItems array it is handed during render.
function useHeldIds<T>(
  c: Controller<T>,
  key: string,
  value: string[] | undefined,
  defaultValue: string[] | undefined,
  onChange: HeldChange | undefined,
  details: () => Cause,
): HeldValue {
  const [inner, setInner] = React.useState(defaultValue ?? EMPTY);
  const [controlled] = React.useState(value !== undefined);
  const ids = holdIds(
    c,
    key,
    controlled ? (value ?? inner) : inner,
    controlled,
    onChange,
  );
  const switched = controlled !== (value !== undefined);

  React.useEffect(() => {
    if (!switched || reportedModes.has(key)) return;
    reportedModes.add(key);
    console.error(
      `Tree: ${key}Ids changed from ${controlled ? "controlled to uncontrolled" : "uncontrolled to controlled"}. Its first render decides, as in Base UI: a value other than undefined makes it controlled for good.`,
    );
  }, [switched, controlled, key]);
  const set = React.useCallback<HeldValue["set"]>(
    (next, cause) => setHeldIds(c, key, next, cause ?? details(), setInner),
    [c, key, details],
  );

  return { ids, set };
}

// The latest render's value of one held list, its reference kept while its content is.
function holdIds<T>(
  c: Controller<T>,
  key: string,
  raw: string[],
  controlled: boolean,
  onChange: HeldChange | undefined,
) {
  const held = c.held.get(key);
  const ids = held && sameIds(held.ids, raw) ? held.ids : raw;
  c.held.set(key, { ids, controlled, onChange });

  return ids;
}

function setHeldIds<T>(
  c: Controller<T>,
  key: string,
  next: string[] | ((old: string[]) => string[]),
  cause: Cause,
  setInner: (ids: string[]) => void,
) {
  const held = c.held.get(key);
  if (!held) return;
  const ids = typeof next === "function" ? next(held.ids) : next;
  if (sameIds(held.ids, ids)) return;
  // A controlled value stays the parent's until it renders it: a declined change asks again.
  if (!held.controlled) {
    held.ids = ids;
    setInner(ids);
  }
  held.onChange?.(ids, cause);
}

interface Loading {
  controller: AbortController;
}

interface Controller<T> {
  // latest render's values, read by handlers and parts
  options: TreeViewOptions<T>;
  labels: TreeLabels;
  // Tree's own name, which a nameless root goes by.
  label: string;
  mode: TreeSelectionMode;
  expandMode: TreeExpandMode;
  activation: TreeActivation;
  index: TreeIndex<T>;
  rows: string[];
  visible: Set<string>;
  focused: string | null;
  expanded: HeldValue;
  selected: HeldValue;
  checked: HeldValue;
  checkedIntent: HeldValue;
  setFocus: (id: string | null) => void;
  // Holds the entry row once DOM focus lands on it, without reporting a change.
  pinFocus: (id: string) => void;
  // Takes the row the tree resolved to without reporting it: a default that is no visible row.
  adoptFocus: (id: string) => void;
  features: FeatureImplementation[];
  engine: TreeInstance<TreeNode<T>> | null;
  // lazy branches
  lazyNodes: Map<string, TreeNode<T>>;
  lazyChildren: Map<string, string[]>;
  loads: Map<string, Loading>;
  failures: Map<string, unknown>;
  generation: number;
  sourceKey: string | null;
  // bookkeeping
  cause: Cause | null;
  // expandMode single: the move whose reveal is being written, read in its new places; the
  // ids shown open without opening; a closing a drag put off until it ends, by its winner.
  moving: TreeMove | null;
  revealing: Set<string> | null;
  reveals: { ids: string[]; cause: Cause }[];
  deferred: Map<string, string>;
  keyEvent: KeyboardEvent | null;
  anchor: string | null;
  buffer: string;
  bufferTimer: ReturnType<typeof setTimeout> | undefined;
  gone: Set<string>;
  builtIndex: TreeIndex<T> | null;
  memory: TreePlace | null;
  focusWithin: boolean;
  // Ends a focus kept after its row was removed: the next input outside the list lets it go.
  release: (() => void) | null;
  list: HTMLElement | null;
  actions: Map<string, HTMLElement>;
  reported: string;
  stableIds: Map<string, string[]>;
  held: Map<
    string,
    { ids: string[]; controlled: boolean; onChange: HeldChange | undefined }
  >;
  // The focus the latest render holds, and an entry row pinned but not reported yet.
  focusHeld: string | null;
  unreported: string | null;
  extras: Record<string, unknown>;
  moveHotkey: string;
  bumpData: () => void;
  bumpUi: () => void;
  announce: (text: string) => void;
  said: string[];
}

function internals<T = unknown>(
  tree: TreeInstance<TreeNode<T>>,
): Controller<T> {
  return (tree.getConfig() as unknown as { treeView: Controller<T> }).treeView;
}

function details<T>(c: Controller<T>): Cause {
  return c.cause ?? { reason: "api" };
}

function withCause<T>(c: Controller<T>, cause: Cause, run: () => void) {
  const previous = c.cause;
  c.cause = cause;
  try {
    run();
  } finally {
    c.cause = previous;
  }
}

function has<T>(c: Controller<T>, part: TreePart) {
  return c.features.some((feature) => feature.key === PART_KEYS[part]);
}

function enabled<T>(c: Controller<T>, id: string) {
  return !c.index.isDisabled(id);
}

function nodeName<T>(c: Controller<T>, id: string) {
  return c.index.node(id)?.name ?? "";
}

// A branch's name in words: a nameless root goes by the tree's own name.
function branchName<T>(c: Controller<T>, id: string) {
  return nodeName(c, id) || (id === c.index.rootId ? c.label : "");
}

function loadFailedText<T>(c: Controller<T>, id: string) {
  const name = branchName(c, id);

  return name ? c.labels.loadFailed(name) : c.labels.failed;
}

function emptyText<T>(c: Controller<T>, id: string) {
  const name = branchName(c, id);

  return name ? c.labels.emptyBranch(name) : c.labels.empty;
}

function branchOf<T>(c: Controller<T>, id: string): TreeBranch {
  if (c.loads.has(id)) return { status: "loading" };
  if (c.failures.has(id))
    return { status: "failed", error: c.failures.get(id) };

  return { status: c.index.isUnknown(id) ? "unknown" : "loaded" };
}

// A load answer as id-node pairs in display order; anything but an object fails the branch.
function loadedEntries<T>(answer: TreeLoadResult<T>): [string, TreeNode<T>][] {
  if (typeof answer !== "object" || answer === null)
    throw new TypeError("loadChildren answered no record of children");
  if (Symbol.iterator in answer)
    return Array.from(answer, ([id, node]): [string, TreeNode<T>] => [
      id,
      node,
    ]);

  return Object.entries(answer);
}

function load<T>(c: Controller<T>, id: string) {
  const loadChildren = c.options.loadChildren;
  if (!loadChildren || c.loads.has(id) || !c.index.isUnknown(id)) return;
  const generation = c.generation;
  const controller = new AbortController();
  c.failures.delete(id);
  c.loads.set(id, { controller });
  c.bumpData();
  const current = () =>
    generation === c.generation &&
    !controller.signal.aborted &&
    c.loads.get(id)?.controller === controller;
  let promise: Promise<TreeLoadResult<T>>;
  try {
    promise = Promise.resolve(loadChildren(id, { signal: controller.signal }));
  } catch (error) {
    promise = Promise.reject(error);
  }
  promise.then(loadedEntries).then(
    (entries) => {
      if (!current()) return;
      c.loads.delete(id);
      const ids = entries.map(([child]) => child);
      // An id the tree already shows elsewhere stays there.
      const placed = ids.filter(
        (child) =>
          child !== c.index.rootId && (c.index.parent.get(child) ?? id) === id,
      );
      c.lazyNodes = new Map([...c.lazyNodes, ...entries]);
      c.lazyChildren = new Map(c.lazyChildren).set(id, ids);
      if (c.expandMode === "single")
        c.reveals.push({ ids, cause: { reason: "load", id } });
      c.bumpData();
      if (placed.length === 0) c.announce(emptyText(c, id));
    },
    (error: unknown) => {
      if (!current()) return;
      c.loads.delete(id);
      c.failures.set(id, error);
      c.bumpData();
      c.announce(loadFailedText(c, id));
    },
  );
}

function abortLoads<T>(c: Controller<T>) {
  c.generation++;
  for (const { controller } of c.loads.values()) controller.abort();
  c.loads.clear();
}

// A load or a failure outlives its folder only while the folder is in the tree and unknown:
// children that arrive through items, or a removal, end it.
function dropStaleLoads<T>(c: Controller<T>, index: TreeIndex<T>) {
  const live = (id: string) =>
    (id === index.rootId || index.has(id)) && index.isUnknown(id);
  for (const [id, { controller }] of c.loads)
    if (!live(id)) {
      controller.abort();
      c.loads.delete(id);
    }
  for (const id of c.failures.keys()) if (!live(id)) c.failures.delete(id);
}

// Reloads a failed or unknown folder; anything else is not a branch to retry.
function retry<T>(c: Controller<T>, id: string) {
  if (!c.failures.has(id) && !c.index.isUnknown(id)) return;
  c.failures.delete(id);
  // The root is never an expanded id: it is always open.
  if (id !== c.index.rootId)
    withCause(c, c.cause ?? { reason: "api", id }, () =>
      c.expanded.set((ids) => (ids.includes(id) ? ids : [...ids, id])),
    );
  load(c, id);
  c.bumpData();
}

type TreeRootState = "rows" | "loading" | "failed" | "empty";

// What the tree shows in place of rows: an unknown root with a loader is about to load.
function rootState<T>(c: Controller<T>): TreeRootState {
  if (c.index.children(c.index.rootId).length > 0) return "rows";
  const status = branchOf(c, c.index.rootId).status;
  if (status === "failed") return "failed";
  if (status === "loading" || (status === "unknown" && c.options.loadChildren))
    return "loading";

  return "empty";
}

// Focus whose element was removed stays the tree's (a stand-in takes it) until the next input
// outside the list: a later refill then never pulls focus back.
function keepFocusUntilInput<T>(c: Controller<T>) {
  c.release?.();
  const off = new AbortController();
  const expire = (event: Event) => {
    if (c.list?.contains(event.target as Node)) return;
    c.focusWithin = false;
    c.release?.();
  };
  for (const type of ["pointerdown", "keydown"])
    document.addEventListener(type, expire, {
      capture: true,
      signal: off.signal,
    });
  c.release = () => {
    off.abort();
    c.release = null;
  };
}

// A blur nothing took: a click elsewhere ends the tree's focus, a removed element keeps it.
// One ref callback per tree for its list, so the composed ref stays the same between renders.
const listRefs = new WeakMap<object, (node: HTMLDivElement | null) => void>();

function listRefOf<T>(c: Controller<T>) {
  let ref = listRefs.get(c);
  if (!ref) {
    ref = (node) => {
      c.list = node;
      // The list emptied under focus: no blur comes, so the next input ends the tree's focus.
      if (node === null)
        setTimeout(() => {
          if (c.list === null && c.focusWithin) keepFocusUntilInput(c);
        });
    };
    listRefs.set(c, ref);
  }

  return ref;
}

// The key being handled, read by hotkeys and parts until the task after it.
function noteKey<T>(c: Controller<T>, native: KeyboardEvent) {
  c.keyEvent = native;
  c.cause = { reason: "keyboard", id: c.focused ?? undefined, event: native };
  setTimeout(() => {
    if (c.keyEvent === native) c.keyEvent = null;
    if (c.cause?.event === native) c.cause = null;
  });
}

function focusEntered<T>(c: Controller<T>) {
  c.focusWithin = true;
  c.release?.();
}

function focusLeft<T>(
  c: Controller<T>,
  next: EventTarget | null,
  left: Element,
) {
  if (next) {
    c.focusWithin = !!c.list?.contains(next as Node);

    return;
  }
  keepFocus(c, left);
}

function keepFocus<T>(c: Controller<T>, left: Element) {
  setTimeout(() => {
    if (left.isConnected) c.focusWithin = false;
    else keepFocusUntilInput(c);
  });
}

function focusRow<T>(c: Controller<T>, id: string, dom = true) {
  const engine = c.engine;
  if (!engine) return;
  engine.getItemInstance(id).setFocused();
  if (dom) engine.updateDomFocus();
}

// The visible rows between two ids, both included, without disabled ones.
function range<T>(c: Controller<T>, from: string, to: string) {
  const a = c.rows.indexOf(from);
  const b = c.rows.indexOf(to);
  if (a < 0 || b < 0) return [to].filter((id) => enabled(c, id));

  return c.rows
    .slice(Math.min(a, b), Math.max(a, b) + 1)
    .filter((id) => enabled(c, id));
}

function toggleSelected<T>(c: Controller<T>, id: string) {
  if (!enabled(c, id)) return;
  c.selected.set((ids) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
  );
}

function selectOnly<T>(c: Controller<T>, id: string) {
  if (enabled(c, id)) c.selected.set([id]);
}

// Space: the checkbox part toggles checked; otherwise single selects, multiple toggles.
function pressSpace<T>(c: Controller<T>, id: string) {
  if (!enabled(c, id)) return;
  if (has(c, "checkbox")) {
    void c.engine?.getItemInstance(id).toggleCheckedState();

    return;
  }
  if (c.mode === "single") selectOnly(c, id);
  if (c.mode === "multiple") toggleSelected(c, id);
  c.anchor = id;
}

// The dragged rows and the folders holding them: a hover-open mid-drag leaves them open.
function dragHeld<T>(c: Controller<T>) {
  const held = new Set<string>();
  for (const item of c.engine?.getState().dnd?.draggedItems ?? []) {
    let id: string | undefined = item.getId();
    while (id !== undefined && !held.has(id)) {
      held.add(id);
      id = c.index.parent.get(id);
    }
  }

  return held;
}

// expandMode single: a folder that opens (a moved open one too) closes the open folders beside
// it, whose own open folders keep their state; the first to open, in child order, stays.
function oneBranch<T>(c: Controller<T>, prev: string[], next: string[]) {
  const move = c.moving;
  const moved = new Set(move?.ids);
  const shown = c.revealing ?? new Set<string>();
  const parentOf = (id: string) =>
    move && moved.has(id) ? move.parentId : c.index.parent.get(id);
  const childrenOf = (parent: string) => {
    const kids = c.index
      .children(parent)
      .filter((id) => !moved.has(id) && c.index.parent.get(id) === parent);
    if (move?.parentId === parent) kids.splice(move.index, 0, ...move.ids);

    return kids;
  };
  const was = new Set(prev);
  const open = new Set(next);
  const opening = new Set(
    next.filter((id) => (!was.has(id) || moved.has(id)) && c.index.opens(id)),
  );
  const held = dragHeld(c);
  const closing = new Set<string>();
  for (const id of moved) c.deferred.delete(id);
  for (const parent of new Set([...opening, ...shown].map(parentOf))) {
    if (parent === undefined) continue;
    const group = childrenOf(parent).filter(
      (id) => open.has(id) && c.index.opens(id),
    );
    if (group.length < 2) continue;
    // A folder shown open without opening (a load, a node put back) yields to one already open.
    const winner =
      group.find((id) => opening.has(id)) ??
      group.find((id) => !shown.has(id)) ??
      group[0]!;
    for (const id of group) {
      if (id === winner) continue;
      if (held.has(id)) c.deferred.set(id, winner);
      else closing.add(id);
    }
  }

  return closing.size === 0 ? next : next.filter((id) => !closing.has(id));
}

function toggleExpanded<T>(c: Controller<T>, id: string) {
  if (c.failures.has(id)) {
    retry(c, id);

    return;
  }
  if (!c.index.opens(id)) return;
  c.expanded.set((ids) =>
    ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
  );
}

function rowClick<T>(c: Controller<T>, id: string, event: React.MouseEvent) {
  const row = event.currentTarget as HTMLElement;
  // A click in a popup the row portals (its menu) reaches it through React only: not the row's.
  if (!row.contains(event.target as Node)) return;
  const hit = (event.target as Element).closest(INTERACTIVE);
  if (hit && hit !== row && row.contains(hit)) return;
  withCause(c, { reason: "click", id, event: event.nativeEvent }, () => {
    focusRow(c, id, false);
    if (c.activation === "action") {
      // One gesture, one activation: a double-click's second click is not another.
      if (event.detail <= 1 && enabled(c, id))
        c.options.onAction?.(id, event.nativeEvent);

      return;
    }
    if (c.activation === "expand") {
      // A double-click's second click leaves the folder as its first one set it.
      if (event.detail <= 1) toggleExpanded(c, id);

      return;
    }
    if (c.mode === "single") selectOnly(c, id);
    if (c.mode !== "multiple") return;
    if (event.shiftKey) {
      const span = range(c, c.anchor ?? id, id);
      c.selected.set((ids) =>
        event.ctrlKey || event.metaKey ? [...new Set([...ids, ...span])] : span,
      );

      return;
    }
    if (event.ctrlKey || event.metaKey) toggleSelected(c, id);
    else selectOnly(c, id);
    c.anchor = id;
  });
}

// The core's own feature: one activation per click and the selection attribute per mode;
// a part's feature that overwrites "cilo-tree" may wrap these props further.
const treeViewFeature: FeatureImplementation = {
  key: "cilo-tree",
  overwrites: ["selection"],
  itemInstance: {
    getProps: ({ tree, item, itemId, prev }) => {
      const c = internals(tree);
      const props = prev?.() ?? {};

      return {
        ...props,
        "aria-selected":
          c.mode === "none" ? undefined : item.isSelected() ? "true" : "false",
        onClick: (event: React.MouseEvent) => rowClick(c, itemId, event),
        onDoubleClick: (event: React.MouseEvent) => {
          const row = event.currentTarget as HTMLElement;
          if (!row.contains(event.target as Node)) return;
          const hit = (event.target as Element).closest(INTERACTIVE);
          if (hit && hit !== row && row.contains(hit)) return;
          // Under activation action its first click already acted; a disabled row never does.
          if (c.activation === "action" || !enabled(c, itemId)) return;
          c.options.onAction?.(itemId, event.nativeEvent);
        },
      };
    },
  },
};

// A key the tree owns only when it lands on a row: a textarea or an editor inside a row keeps
// its keys, and a composing IME keeps Enter.
function onRow(tree: TreeInstance<TreeNode>) {
  const event = internals(tree).keyEvent;

  return (
    !!event &&
    isRow(event.target) &&
    !event.isComposing &&
    event.keyCode !== 229
  );
}

function focusedId(tree: TreeInstance<TreeNode>) {
  return internals(tree).focused;
}

// Moves focus along the visible rows, toggling the row moved to (APG's Shift+Arrow).
function shiftMove(tree: TreeInstance<TreeNode>, step: 1 | -1) {
  const c = internals(tree);
  const at = c.focused === null ? -1 : c.rows.indexOf(c.focused);
  const target = c.rows[at + step];
  if (at < 0 || target === undefined) return;
  focusRow(c, target);
  toggleSelected(c, target);
  c.anchor = target;
}

// Selects from the focused row to the first or last visible one and moves focus there.
function selectToEdge(tree: TreeInstance<TreeNode>, edge: "first" | "last") {
  const c = internals(tree);
  const target = edge === "first" ? c.rows[0] : c.rows[c.rows.length - 1];
  if (target === undefined || c.focused === null) return;
  c.selected.set(range(c, c.focused, target));
  focusRow(c, target);
}

const notDragging = (tree: TreeInstance<TreeNode>) =>
  onRow(tree) && !tree.getState().dnd;
const multiple = (tree: TreeInstance<TreeNode>) =>
  notDragging(tree) && internals(tree).mode === "multiple";

// An open folder closes; a closed one, a failed one (dropping its open intent) and a leaf
// move to the parent.
function collapseOrUp(tree: TreeInstance<TreeNode>) {
  const c = internals(tree);
  const id = c.focused;
  if (id === null) return;
  const open = c.expanded.ids.includes(id);
  const failed = c.failures.has(id);
  if (open && !failed && c.index.opens(id)) {
    c.expanded.set((ids) => ids.filter((x) => x !== id));

    return;
  }
  if (open && failed) c.expanded.set((ids) => ids.filter((x) => x !== id));
  const up = c.index.parent.get(id);
  if (up !== undefined && up !== c.index.rootId) focusRow(c, up);
}

// A leaf and an open folder with nothing in it keep focus; a failed folder retries.
function expandOrDown(tree: TreeInstance<TreeNode>) {
  const c = internals(tree);
  const id = c.focused;
  if (id === null) return;
  if (c.failures.has(id)) {
    retry(c, id);

    return;
  }
  if (!c.index.opens(id)) return;
  if (!c.expanded.ids.includes(id)) {
    c.expanded.set((ids) => (ids.includes(id) ? ids : [...ids, id]));

    return;
  }
  const first = c.rows[c.rows.indexOf(id) + 1];
  if (first !== undefined && c.index.parent.get(first) === id)
    focusRow(c, first);
}

// Right to left, the arrows trade places as the chevron does: Left opens, Right closes.
function isRtl(tree: TreeInstance<TreeNode>) {
  const list = internals(tree).list;
  if (!list) return false;
  const direction = getComputedStyle(list).direction;
  if (direction) return direction === "rtl";

  return list.closest("[dir]")?.getAttribute("dir") === "rtl";
}

// Every entry names its hotkey: the engine matches keys on the override alone.
const CORE_HOTKEYS: CustomHotkeysConfig<TreeNode> = {
  focusNextItem: { hotkey: "ArrowDown", isEnabled: notDragging },
  focusPreviousItem: { hotkey: "ArrowUp", isEnabled: notDragging },
  collapseOrUp: {
    hotkey: "ArrowLeft",
    isEnabled: notDragging,
    preventDefault: true,
    handler: (_, tree) =>
      isRtl(tree) ? expandOrDown(tree) : collapseOrUp(tree),
  },
  focusFirstItem: {
    hotkey: "Home",
    isEnabled: notDragging,
    preventDefault: true,
  },
  focusLastItem: {
    hotkey: "End",
    isEnabled: notDragging,
    preventDefault: true,
  },
  expandOrDown: {
    hotkey: "ArrowRight",
    isEnabled: notDragging,
    preventDefault: true,
    handler: (_, tree) =>
      isRtl(tree) ? collapseOrUp(tree) : expandOrDown(tree),
  },
  toggleSelectedItem: {
    hotkey: "metaorcontrol+Space",
    isEnabled: notDragging,
    handler: (_, tree) => {
      const c = internals(tree);
      if (c.focused !== null) pressSpace(c, c.focused);
    },
  },
  selectUpwards: {
    hotkey: "Shift+ArrowUp",
    isEnabled: multiple,
    preventDefault: true,
    handler: (_, tree) => shiftMove(tree, -1),
  },
  selectDownwards: {
    hotkey: "Shift+ArrowDown",
    isEnabled: multiple,
    preventDefault: true,
    handler: (_, tree) => shiftMove(tree, 1),
  },
  selectAll: {
    hotkey: "metaorcontrol+KeyA",
    isEnabled: multiple,
    handler: (_, tree) => {
      const c = internals(tree);
      // The visible rows in order, then those selected inside closed folders, which stay.
      c.selected.set((ids) => [
        ...new Set([...c.rows.filter((id) => enabled(c, id)), ...ids]),
      ]);
    },
  },
  customSpace: {
    hotkey: "Space",
    preventDefault: true,
    isEnabled: (tree) => notDragging(tree) && internals(tree).buffer === "",
    handler: (_, tree) => {
      const c = internals(tree);
      if (c.focused !== null) pressSpace(c, c.focused);
    },
  },
  customRange: {
    hotkey: "Shift+Space",
    preventDefault: true,
    // A space typed with Shift inside a typeahead word belongs to the word.
    isEnabled: (tree) => multiple(tree) && internals(tree).buffer === "",
    handler: (_, tree) => {
      const c = internals(tree);
      if (c.focused === null) return;
      c.selected.set(range(c, c.anchor ?? c.focused, c.focused));
    },
  },
  customSelectToFirst: {
    hotkey: "metaorcontrol+Shift+Home",
    preventDefault: true,
    isEnabled: multiple,
    handler: (_, tree) => selectToEdge(tree, "first"),
  },
  customSelectToLast: {
    hotkey: "metaorcontrol+Shift+End",
    preventDefault: true,
    isEnabled: multiple,
    handler: (_, tree) => selectToEdge(tree, "last"),
  },
  customEnter: {
    hotkey: "Enter",
    preventDefault: true,
    isEnabled: notDragging,
    handler: (event, tree) => {
      const c = internals(tree);
      const id = c.focused;
      if (id === null) return;
      // A disabled row is never activated; Enter still retries or opens it as without onAction.
      if (c.options.onAction && enabled(c, id)) c.options.onAction(id, event);
      else if (c.failures.has(id)) retry(c, id);
      else if (c.activation === "expand") toggleExpanded(c, id);
    },
  },
  customActions: {
    hotkey: "Shift+F10",
    preventDefault: true,
    isEnabled: (tree) => notDragging(tree) && openableActions(tree),
    handler: (_, tree) => openActions(tree),
  },
  customContextMenu: {
    hotkey: "ContextMenu",
    preventDefault: true,
    isEnabled: (tree) => notDragging(tree) && openableActions(tree),
    handler: (_, tree) => openActions(tree),
  },
};

function openableActions(tree: TreeInstance<TreeNode>) {
  const id = focusedId(tree);

  return id !== null && internals(tree).actions.has(id);
}

function openActions(tree: TreeInstance<TreeNode>) {
  const id = focusedId(tree);
  const slot = id === null ? undefined : internals(tree).actions.get(id);
  slot?.querySelector<HTMLElement>(FOCUSABLE)?.click();
}

// Printable keys build a buffer that moves focus to the next row whose name starts with it;
// a repeated single letter cycles, and * expands every sibling of the focused row.
function typeahead<T>(c: Controller<T>, event: React.KeyboardEvent) {
  const native = event.nativeEvent;
  if (!isRow(event.target) || native.isComposing || native.keyCode === 229)
    return;
  // During a keyboard move the arrows choose a place; letters would move focus off it.
  if (c.engine?.getState().dnd) return;
  // AltGr arrives as Ctrl+Alt on Windows and still types a letter.
  const altGraph = native.getModifierState?.("AltGraph") ?? false;
  if (event.metaKey || ((event.ctrlKey || event.altKey) && !altGraph)) return;
  const id = c.focused;
  if (id === null) return;
  if (event.key === "*") {
    event.preventDefault();
    const parent = c.index.parent.get(id) ?? c.index.rootId;
    const folders = c.index
      .children(parent)
      .filter((sibling) => c.index.opens(sibling));
    // expandMode single: the focused folder opens alone; from a leaf, the first folder unless
    // one beside it is open.
    const opens =
      c.expandMode === "multiple"
        ? folders
        : c.index.opens(id)
          ? [id]
          : folders.some((folder) => c.expanded.ids.includes(folder))
            ? []
            : folders.slice(0, 1);
    withCause(c, { reason: "keyboard", id, event: native }, () =>
      c.expanded.set((ids) => [...new Set([...ids, ...opens])]),
    );

    return;
  }
  if (c.options.typeahead === false || event.key.length !== 1) return;
  if (event.key === " " && c.buffer === "") return;
  event.preventDefault();
  clearTimeout(c.bufferTimer);
  c.buffer += event.key;
  c.bufferTimer = setTimeout(() => {
    c.buffer = "";
  }, TYPEAHEAD_MS);
  const repeated = [...c.buffer].every((ch) => ch === c.buffer[0]);
  const query = (repeated ? c.buffer[0]! : c.buffer).normalize("NFC");
  const at = c.rows.indexOf(id);
  // A fresh or repeated letter looks past the focused row; a longer word may stay on it.
  const start = repeated ? at + 1 : at;
  const order = [...c.rows.slice(start), ...c.rows.slice(0, start)];
  const match = order.find(
    (row) =>
      // Compared as shown: leading spaces collapse, and a decomposed é is one letter.
      nodeName(c, row)
        .normalize("NFC")
        .trimStart()
        .slice(0, query.length)
        .localeCompare(query, undefined, { sensitivity: "base" }) === 0,
  );
  if (match !== undefined)
    withCause(c, { reason: "typeahead", id: match, event: native }, () =>
      focusRow(c, match),
    );
}

// A focused row's place, from the row up to the root: each level with its siblings then.
interface TreePlace {
  id: string;
  chain: { id: string; siblings: string[] }[];
}

function placeOf<T>(index: TreeIndex<T>, id: string): TreePlace {
  const chain: TreePlace["chain"] = [];
  for (let at: string | undefined = id; at !== undefined;) {
    const parent = index.parent.get(at);
    if (parent === undefined) break;
    chain.push({ id: at, siblings: index.children(parent) });
    at = parent === index.rootId ? undefined : parent;
  }

  return { id, chain };
}

// Where focus belongs this render: the remembered row, its nearest visible ancestor, or, when
// it was removed, the next or previous sibling that stays at the nearest level that keeps one.
function resolveFocus<T>(
  c: Controller<T>,
  raw: string | null,
  selected: string[],
  checked: string[],
): string | null {
  const { index, visible, rows } = c;
  const nearestVisible = (id: string | undefined): string | null => {
    let at = id;
    while (at !== undefined && at !== index.rootId) {
      if (visible.has(at)) return at;
      at = index.parent.get(at);
    }

    return null;
  };
  if (raw === null) {
    const checks = has(c, "checkbox") && c.mode === "none";
    const marked = new Set(checks ? checked : selected);
    const part = checks
      ? (c.features as TreeViewFeature[]).find((f) => f.isChecked)
      : undefined;
    const isMarked = (id: string) =>
      part?.isChecked
        ? part.isChecked(c as Controller<unknown>, marked, id)
        : marked.has(id);

    return rows.find(isMarked) ?? rows[0] ?? null;
  }
  if (visible.has(raw)) return raw;
  if (index.has(raw)) return nearestVisible(raw) ?? rows[0] ?? null;
  const memory = c.memory;
  if (memory?.id === raw)
    for (const { id, siblings } of memory.chain) {
      // A level that stays (the removed row's folder) takes focus itself.
      if (index.has(id)) {
        const near = nearestVisible(id);
        if (near) return near;
        break;
      }
      const at = siblings.indexOf(id);
      const after = siblings.slice(at + 1).find((s) => index.has(s));
      const before = siblings
        .slice(0, Math.max(at, 0))
        .reverse()
        .find((s) => index.has(s));
      const next = nearestVisible(after) ?? nearestVisible(before);
      if (next) return next;
    }

  return rows[0] ?? null;
}

// One array per name while its content stays the same.
function stableIds<T>(c: Controller<T>, key: string, ids: string[]) {
  const previous = c.stableIds.get(key);
  if (previous && sameIds(previous, ids)) return previous;
  c.stableIds.set(key, ids);

  return ids;
}

function createController<T>(): Controller<T> {
  return {
    options: { rootId: "", items: {} },
    labels: TREE_LABELS,
    label: "",
    mode: "single",
    expandMode: "multiple",
    activation: "select",
    index: buildIndex("", {}, new Map(), new Map()),
    rows: [],
    visible: new Set(),
    focused: null,
    expanded: { ids: EMPTY, set: () => {} },
    selected: { ids: EMPTY, set: () => {} },
    checked: { ids: EMPTY, set: () => {} },
    checkedIntent: { ids: EMPTY, set: () => {} },
    setFocus: () => {},
    pinFocus: () => {},
    adoptFocus: () => {},
    features: [],
    engine: null,
    lazyNodes: new Map(),
    lazyChildren: new Map(),
    loads: new Map(),
    failures: new Map(),
    generation: 0,
    sourceKey: null,
    cause: null,
    moving: null,
    revealing: null,
    reveals: [],
    deferred: new Map(),
    keyEvent: null,
    anchor: null,
    buffer: "",
    bufferTimer: undefined,
    gone: new Set(),
    builtIndex: null,
    memory: null,
    focusWithin: false,
    release: null,
    list: null,
    actions: new Map(),
    reported: "",
    stableIds: new Map(),
    held: new Map(),
    focusHeld: null,
    unreported: null,
    extras: {},
    moveHotkey: MOVE_HOTKEY,
    bumpData: () => {},
    bumpUi: () => {},
    announce: () => {},
    said: [],
  };
}

// Key by key: a key passed as undefined keeps its default.
function mergeLabels(given: Partial<TreeLabels> | undefined): TreeLabels {
  if (!given) return TREE_LABELS;
  const merged: Record<string, unknown> = {};
  for (const key of Object.keys(TREE_LABELS) as (keyof TreeLabels)[])
    merged[key] = given[key] ?? TREE_LABELS[key];

  return merged as unknown as TreeLabels;
}

function joinSaid(said: string[]) {
  return said.reduce((all, text) =>
    /[.!?]$/.test(all) ? `${all} ${text}` : `${all}. ${text}`,
  );
}

// The controller lives in state and changes only through these functions, as a store would:
// React's lint reads a write inside a component or hook as a write during render.
function put<T>(c: Controller<T>, patch: Partial<Controller<T>>) {
  Object.assign(c, patch);
}

function syncController<T>(
  c: Controller<T>,
  patch: Partial<Controller<T>>,
  features: FeatureImplementation[] | undefined,
  set: {
    setDataRevision: React.Dispatch<React.SetStateAction<number>>;
    setUiRevision: React.Dispatch<React.SetStateAction<number>>;
    setAnnouncement: React.Dispatch<React.SetStateAction<string>>;
  },
) {
  Object.assign(c, patch);
  c.bumpData = () => set.setDataRevision((n) => n + 1);
  c.bumpUi = () => set.setUiRevision((n) => n + 1);
  c.announce = (text) => {
    // Words said before the region shows them join it: a later one never drowns an earlier.
    c.said.push(text);
    const said = joinSaid(c.said);
    // Cleared first, so the same words twice are read twice.
    set.setAnnouncement((previous) => (previous === said ? `${said} ` : said));
  };
  if (c.engine === null) c.features = features ?? [];
}

// A new source drops every loaded branch and every answer still on its way.
function syncSource<T>(c: Controller<T>, sourceKey: string) {
  if (c.sourceKey === sourceKey) return;
  if (c.sourceKey !== null) {
    abortLoads(c);
    c.failures.clear();
    c.lazyNodes = new Map();
    c.lazyChildren = new Map();
  }
  c.sourceKey = sourceKey;
}

function adoptIndex<T>(c: Controller<T>, index: TreeIndex<T>) {
  if (c.index === index) return;
  for (const id of c.index.parent.keys()) if (!index.has(id)) c.gone.add(id);
  const back = [...c.gone].filter((id) => index.has(id));
  for (const id of back) c.gone.delete(id);
  // expandMode single: a node put back open yields to the folder opened beside it meanwhile.
  if (back.length > 0 && c.expandMode === "single")
    c.reveals.push({ ids: back, cause: { reason: "api" } });
  dropStaleLoads(c, index);
  c.index = index;
}

function expandedHeld<T>(
  c: Controller<T>,
  expanded: HeldValue,
  expandMode: TreeExpandMode,
): HeldValue {
  return {
    ids: expanded.ids,
    set: (next, cause) =>
      expanded.set((old) => {
        const wanted = typeof next === "function" ? next(old) : next;
        const ids =
          expandMode === "single" ? oneBranch(c, old, wanted) : wanted;
        // A folder listed empty says so as it opens: nothing shows under it.
        const empty = ids.find(
          (id) =>
            !old.includes(id) && c.index.opens(id) && !c.index.isFolder(id),
        );
        // A move's reveal reads the old record: the folder fills as the move lands.
        if (empty !== undefined && c.moving === null)
          c.announce(emptyText(c, empty));

        return ids;
      }, cause),
  };
}

// A pinned entry row is held but not yet reported: the first move onto it still reports.
function bindFocus<T>(
  c: Controller<T>,
  rawFocus: string | null,
  setRawFocus: (id: string | null) => void,
) {
  c.focusHeld = rawFocus;
  c.setFocus = (id) => {
    if (id === c.focusHeld && id !== c.unreported) return;
    c.unreported = null;
    c.focusHeld = id;
    // Kept now: a row the same event removes still finds its neighbours.
    if (id !== null && c.index.has(id)) c.memory = placeOf(c.index, id);
    setRawFocus(id);
    if (id !== null) {
      c.extras.focusReported = true;
      c.options.onFocusedIdChange?.(id, details(c));
    }
  };
  c.adoptFocus = (id) => {
    c.focusHeld = id;
    setRawFocus(id);
  };
  c.pinFocus = (id) => {
    if (c.focusHeld !== null) return;
    c.unreported = id;
    c.focusHeld = id;
    setRawFocus(id);
  };
}

// The engine flattens lazily on the next getItems(), on the server too, so rows render
// before mount with their real level, position and size.
function attachEngine<T>(
  c: Controller<T>,
  engine: TreeInstance<TreeNode<T>>,
  index: TreeIndex<T>,
) {
  c.engine = engine;
  if (c.builtIndex === index) return;
  c.builtIndex = index;
  engine.scheduleRebuildTree();
}

function teardown<T>(c: Controller<T>) {
  abortLoads(c);
  c.release?.();
}

// Once per tree, StrictMode's second run of the effect included.
function reportUnnamed<T>(c: Controller<T>) {
  if (c.extras.unnamedReported) return;
  c.extras.unnamedReported = true;
  console.error("Tree: name the tree through label or aria-labelledby");
}

function reportFeaturesChanged<T>(c: Controller<T>) {
  if (c.extras.featuresReported) return;
  c.extras.featuresReported = true;
  console.error(
    "useTreeView: features are read on the first render only; this change is ignored",
  );
}

interface Committed<T> {
  index: TreeIndex<T>;
  selected: HeldValue;
  checked: HeldValue;
  selectedIds: string[];
  checkedIds: string[];
  focused: string | null;
  rawFocus: string | null;
}

function afterTreeCommit<T>(
  c: Controller<T>,
  engine: TreeInstance<TreeNode<T>>,
  {
    index,
    selected,
    checked,
    selectedIds,
    checkedIds,
    focused,
    rawFocus,
  }: Committed<T>,
) {
  // The region shows what was said; what comes next starts afresh.
  c.said = [];
  // Removed ids reported once per set of removals.
  const drops = [
    ["selected", selected, selectedIds],
    ["checked", checked, checkedIds],
  ] as const;
  const signature = drops
    .map(([key, held, ids]) => (held.ids !== ids ? `${key}:${ids}` : ""))
    .join("|");
  if (signature !== c.reported) {
    c.reported = signature;
    for (const [, held, ids] of drops)
      if (held.ids !== ids) held.set(ids, { reason: "removed" });
  }
  // A single-select tree holds one selected row: the focused one if selected, else the first.
  const several = c.mode === "single" && selectedIds.length > 1;
  const single = several ? `${selectedIds}` : "";
  if (single !== c.extras.singleReported) {
    c.extras.singleReported = single;
    if (several)
      selected.set(
        (ids) =>
          ids.length > 1
            ? [focused !== null && ids.includes(focused) ? focused : ids[0]!]
            : ids,
        { reason: "api" },
      );
  }

  // expandMode single, after the commit that shows them: open folders a load or a put-back
  // revealed side by side, and the closings a drag put off once it is over.
  if (c.reveals.length > 0) {
    const reveals = c.reveals;
    c.reveals = [];
    c.revealing = new Set(reveals.flatMap((reveal) => reveal.ids));
    try {
      c.expanded.set((ids) => ids, reveals[0]!.cause);
    } finally {
      c.revealing = null;
    }
  }
  if (c.deferred.size > 0 && !engine.getState().dnd?.draggedItems) {
    const late = [...c.deferred];
    c.deferred.clear();
    // Only while the folder that won is still open beside it.
    c.expanded.set(
      (ids) =>
        ids.filter(
          (id) =>
            !late.some(
              ([held, winner]) =>
                held === id &&
                ids.includes(winner) &&
                index.parent.get(id) === index.parent.get(winner),
            ),
        ),
      { reason: "move", id: late[0]![1] },
    );
  }

  // A default focus that is no visible row was never focused: its stand-in takes it silently.
  if (rawFocus !== null && focused === rawFocus) c.extras.focusReported = true;
  const unseen =
    !c.extras.focusReported && rawFocus === c.options.defaultFocusedId;
  if (focused !== null && focused !== rawFocus && rawFocus !== null && unseen)
    c.adoptFocus(focused);
  else if (focused !== null && focused !== rawFocus && rawFocus !== null)
    withCause(
      c,
      c.index.has(rawFocus) ? details(c) : { reason: "removed", id: rawFocus },
      () => c.setFocus(focused),
    );
  if (focused !== null) {
    c.memory = placeOf(index, focused);
    // The focused row went away under focus (a collapse, a removal): its stand-in takes it.
    const active = document.activeElement;
    if (c.focusWithin && (!active || active === document.body))
      engine.getItemInstance(focused).getElement()?.focus();
  }
  for (const feature of c.features as TreeViewFeature[])
    feature.afterCommit?.(engine as TreeInstance<TreeNode>);
}

function useTreeView<T = unknown>(options: TreeViewOptions<T>): TreeView<T> {
  "use no memo";
  const [c] = React.useState(() => createController<T>());
  const {
    rootId,
    items,
    source,
    selectionMode = "single",
    expandMode = "multiple",
    labels: labelsOption,
    features: featuresOption,
    scrollToItem,
  } = options;
  const activation =
    options.activation ?? (selectionMode === "none" ? "expand" : "select");
  const labels = mergeLabels(labelsOption);
  const [, setDataRevision] = React.useState(0);
  const [, setUiRevision] = React.useState(0);
  const [announcement, setAnnouncement] = React.useState("");
  const getDetails = React.useCallback(() => details(c), [c]);

  syncController(
    c,
    {
      options,
      moveHotkey: options.moveStartHotkey ?? MOVE_HOTKEY,
      labels,
      mode: selectionMode,
      expandMode,
      activation,
    },
    featuresOption,
    { setDataRevision, setUiRevision, setAnnouncement },
  );
  const featuresChanged =
    (featuresOption ?? []).map((f) => f.key).join() !==
    c.features.map((f) => f.key).join();

  const sourceKey = `${rootId}\u0000${String(source ?? "")}`;
  syncSource(c, sourceKey);

  // A load or a new source replaces the lazy maps, never edits them, so they are the deps.
  const { lazyNodes, lazyChildren } = c;
  const index = React.useMemo(
    () => buildIndex(rootId, items, lazyNodes, lazyChildren),
    [rootId, items, lazyNodes, lazyChildren],
  );
  adoptIndex(c, index);

  const expanded = useHeldIds(
    c,
    "expanded",
    options.expandedIds,
    options.defaultExpandedIds,
    options.onExpandedIdsChange,
    getDetails,
  );
  const selected = useHeldIds(
    c,
    "selected",
    options.selectedIds,
    options.defaultSelectedIds,
    options.onSelectedIdsChange,
    getDetails,
  );
  const checked = useHeldIds(
    c,
    "checked",
    options.checkedIds,
    options.defaultCheckedIds,
    options.onCheckedIdsChange,
    getDetails,
  );
  const checkedIntent = useHeldIds(
    c,
    "checkedIntent",
    options.checkedIntentIds,
    options.defaultCheckedIntentIds,
    options.onCheckedIntentIdsChange,
    getDetails,
  );
  put(c, {
    expanded: expandedHeld(c, expanded, expandMode),
    selected,
    checked,
    checkedIntent,
  });

  // Removed ids leave the held values; the drop is reported once, after the commit.
  const live = (key: string, ids: string[]) =>
    ids.some((id) => c.gone.has(id))
      ? stableIds(
          c,
          key,
          ids.filter((id) => !c.gone.has(id)),
        )
      : ids;
  const selectedIds = live("selected", selected.ids);
  const checkedIds = live("checked", checked.ids);

  const [rawFocus, setRawFocus] = React.useState<string | null>(
    options.defaultFocusedId ?? null,
  );
  bindFocus(c, rawFocus, setRawFocus);

  const expandedSet = new Set(expanded.ids);
  const rows = flatten(index, expandedSet);
  put(c, { rows, visible: new Set(rows) });
  const focused = resolveFocus(c, rawFocus, selectedIds, checkedIds);
  put(c, { focused });

  const setter =
    (held: HeldValue) => (next: string[] | ((old: string[]) => string[])) =>
      held.set(next);
  const config: TreeConfig<TreeNode<T>> & { treeView: Controller<T> } = {
    rootItemId: rootId,
    dataLoader: {
      getItem: (id) => (c.index.node(id) ?? TOMBSTONE) as TreeNode<T>,
      getChildren: (id) =>
        c.index
          .children(id)
          .filter((child) => c.index.parent.get(child) === id),
    },
    getItemName: (item) => item.getItemData()?.name ?? "",
    isItemFolder: (item) => c.index.opens(item.getId()),
    features: [
      syncDataLoaderFeature,
      selectionFeature,
      hotkeysCoreFeature,
      ...c.features,
      treeViewFeature,
    ],
    state: {
      expandedItems: expanded.ids,
      selectedItems: selectedIds,
      checkedItems: checkedIds,
      focusedItem: focused,
    },
    setExpandedItems: setter(c.expanded),
    setSelectedItems: setter(selected),
    setCheckedItems: setter(checked),
    setFocusedItem: (next) =>
      c.setFocus(typeof next === "function" ? next(c.focused) : next),
    hotkeys: CORE_HOTKEYS as CustomHotkeysConfig<TreeNode<T>>,
    scrollToItem,
    treeView: c,
  };
  const engine = useTree(config);
  attachEngine(c, engine, index);

  // Expanded folders whose children are unknown load once; the root too. A failed one waits
  // for a retry.
  React.useEffect(() => {
    for (const id of [rootId, ...expanded.ids])
      if (!c.failures.has(id)) load(c, id);
  }, [c, rootId, expanded.ids, index]);

  // StrictMode's rehearsal unmount remounts at once: only a real unmount aborts.
  const mounted = React.useRef(false);
  React.useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      queueMicrotask(() => {
        if (!mounted.current) teardown(c);
      });
    };
  }, [c]);

  React.useEffect(() => {
    if (featuresChanged) reportFeaturesChanged(c);
  }, [c, featuresChanged]);

  React.useLayoutEffect(() =>
    afterTreeCommit(c, engine, {
      index,
      selected,
      checked,
      selectedIds,
      checkedIds,
      focused,
      rawFocus,
    }),
  );

  return {
    ...engine,
    rootId,
    labels,
    selectionMode,
    expandMode,
    activation,
    announcement,
    branch: (id) => branchOf(c, id),
    retry: (id) => retry(c, id),
    focus: (id) => {
      // A hidden row hands focus to its nearest visible folder; an id that is no row is ignored.
      let at: string | undefined = id;
      while (at !== undefined && !c.visible.has(at))
        at = c.index.parent.get(at);
      if (at === undefined) return;
      const target = at;
      withCause(c, { reason: "api", id: target }, () => focusRow(c, target));
    },
    has: (part) => has(c, part),
    isDisabled: (id) => c.index.isDisabled(id),
    getNode: (id) => c.index.node(id),
    checkedIntentIds: checkedIntent.ids,
  };
}

const TreeContext = React.createContext<TreeView<unknown> | null>(null);

function useTreeContext<T = unknown>(): TreeView<T> {
  const tree = React.useContext(TreeContext);
  if (!tree) throw new Error("Tree parts must be used within a <Tree />");

  return tree as TreeView<T>;
}

interface TreeItemContextValue {
  item: ItemInstance<TreeNode>;
  id: string;
  statusId: string;
  folder: boolean;
  expanded: boolean;
  branch: TreeBranch;
  disabled: boolean;
  setHasStatus: (value: boolean) => void;
}

const TreeItemContext = React.createContext<TreeItemContextValue | null>(null);

function useTreeItemContext() {
  const value = React.useContext(TreeItemContext);
  if (!value)
    throw new Error("Tree item parts must be used within a <TreeItem />");

  return value;
}

// mergeProps never merges refs, and Base UI's own ref merger is not public.
function useComposedRef<E>(
  first: React.Ref<E> | undefined,
  second: React.Ref<E> | undefined,
  third?: React.Ref<E> | undefined,
): React.RefCallback<E> {
  return React.useCallback(
    (node: E | null) => composeRefs([first, second, third], node),
    [first, second, third],
  );
}

function composeRefs<E>(refs: (React.Ref<E> | undefined)[], node: E | null) {
  const cleanups = refs.map((ref) => {
    if (typeof ref === "function") {
      const cleanup = ref(node);

      return typeof cleanup === "function" ? cleanup : () => ref(null);
    }
    if (!ref) return undefined;
    const object = ref as React.RefObject<E | null>;
    object.current = node;

    return () => {
      object.current = null;
    };
  });

  return () => cleanups.forEach((cleanup) => cleanup?.());
}

const treeListVariants = cva("flex flex-col gap-px");

const treeItemVariants = cva(
  "group/tree-item relative flex min-h-8 cursor-default items-center gap-1.5 rounded-md pe-2 ps-(--tree-pad) text-sm select-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring aria-disabled:opacity-50 data-selected:bg-accent data-selected:font-medium data-selected:text-accent-foreground forced-colors:data-selected:outline-1 data-active:bg-accent data-active:font-medium data-active:text-accent-foreground forced-colors:data-active:outline-1",
);

const treeItemIndicatorVariants = cva(
  "flex size-6 shrink-0 items-center justify-center text-muted-foreground",
);

const treeItemStatusVariants = cva(
  "flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground",
);

type TreeProps<T = unknown> = Omit<
  useRender.ComponentProps<"div">,
  "children"
> & {
  tree: TreeView<T>;
  label?: string;
  // Pixels per level: --tree-indent for the rows, and the drag geometry's indent.
  indent?: number;
  children?: (item: ItemInstance<TreeNode<T>>) => React.ReactNode;
  // What the tree shows when the root has no children; a TreeEmpty by default.
  empty?: React.ReactNode;
  listProps?: React.ComponentProps<"div">;
};

function Tree<T = unknown>({
  tree,
  label,
  indent = 16,
  children,
  empty,
  listProps,
  render,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: TreeProps<T>) {
  "use no memo";
  const c = internals(tree);
  // The tree's name and description belong to role tree, not to the box around it.
  const name = label || ariaLabel;
  c.label = name || listProps?.["aria-label"] || "";
  const hintId = React.useId();
  const unnamed = !name && !labelledBy && !listProps?.["aria-label"];
  React.useEffect(() => {
    if (unnamed) reportUnnamed(c);
  }, [c, unnamed]);
  if (tree.getConfig().indent !== indent)
    tree.setConfig((prev) => ({ ...prev, indent }));

  const rows = tree.getItems();
  const root = rootState(c);
  const hints = [
    c.actions.size > 0 ? tree.labels.actionsHint : "",
    tree.has("rename") ? tree.labels.renameHint : "",
    tree.has("sortable")
      ? tree.labels.moveInstructions(keyName(c.moveHotkey))
      : "",
  ].filter(Boolean);
  const {
    ref: engineRef,
    className: partClassName,
    ...container
  } = tree.getContainerProps(name) as {
    ref: React.Ref<HTMLDivElement>;
    "aria-label"?: string;
    className?: string;
  };
  const {
    ref: listRef,
    className: listClassName,
    style: listStyle,
    "aria-describedby": listDescribedBy,
    ...listRest
  } = listProps ?? {};
  const described = [
    describedBy,
    listDescribedBy,
    hints.length > 0 ? hintId : "",
  ]
    .filter(Boolean)
    .join(" ");
  const ownRef = listRefOf(c);
  const composedRef = useComposedRef(engineRef, ownRef, listRef);
  const multiselectable =
    tree.selectionMode === "multiple" || tree.has("checkbox");

  const list =
    rows.length > 0 ? (
      <div
        data-slot="tree-list"
        {...mergeProps<"div">(
          // Apart from the tree's own object, so a part's handlers chain with these.
          container as React.ComponentProps<"div">,
          {
            "aria-label": labelledBy
              ? undefined
              : container["aria-label"] || undefined,
            "aria-labelledby": labelledBy,
            "aria-multiselectable": multiselectable ? true : undefined,
            "aria-describedby": described || undefined,
            "data-selection-mode": tree.selectionMode,
            style: {
              ...listStyle,
              "--tree-indent": `${indent}px`,
            } as React.CSSProperties,
            className: cn(treeListVariants(), partClassName, listClassName),
            // Before the engine's own listener: its keys read which element took this one.
            onKeyDownCapture: (event) => noteKey(c, event.nativeEvent),
            onKeyDown: (event) => typeahead(c, event),
            onFocus: (event) => {
              focusEntered(c);
              // Tab onto the entry row holds it there: marking it later must not move the stop.
              const id = c.focused;
              if (
                id !== null &&
                isRow(event.target) &&
                event.target === c.engine?.getItemInstance(id).getElement()
              )
                c.pinFocus(id);
            },
            // Nothing took focus: a removed row keeps it ours, a click elsewhere does not.
            onBlur: (event) => focusLeft(c, event.relatedTarget, event.target),
          } as React.ComponentProps<"div">,
          listRest,
        )}
        ref={composedRef}
      >
        {rows.map((item) => (
          <React.Fragment key={item.getId()}>
            {children ? children(item) : <TreeItem item={item} />}
          </React.Fragment>
        ))}
      </div>
    ) : null;

  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className,
        children: (
          <TreeContext.Provider value={tree as TreeView<unknown>}>
            {list}
            {root === "empty" ? (empty ?? <TreeEmpty />) : null}
            {root === "loading" || root === "failed" ? (
              <TreeRootStatus state={root} />
            ) : null}
            {hints.length > 0 ? (
              <span id={hintId} hidden>
                {hints.join(". ")}
              </span>
            ) : null}
            <div role="status" aria-live="polite" className="sr-only">
              {tree.announcement}
            </div>
          </TreeContext.Provider>
        ),
      },
      props,
    ),
    state: { slot: "tree" },
  });
}

type TreeItemProps<T = unknown> = useRender.ComponentProps<"div"> & {
  item: ItemInstance<TreeNode<T>>;
  // The row a navigation tree has open: aria-current="page" and data-active, as SidebarMenuButton's isActive.
  active?: boolean;
};

function TreeItem<T = unknown>({
  item,
  active = false,
  render,
  className,
  children,
  style,
  ref,
  "aria-describedby": describedBy,
  ...props
}: TreeItemProps<T>) {
  "use no memo";
  const tree = useTreeContext<T>();
  const statusId = React.useId();
  const [hasStatus, setHasStatus] = React.useState(false);
  const id = item.getId();
  // A part's classes reach the row through getProps.
  const {
    ref: engineRef,
    className: partClassName,
    ...engineProps
  } = item.getProps() as {
    ref: React.Ref<HTMLDivElement>;
  } & React.ComponentProps<"div">;
  const composedRef = useComposedRef(engineRef, ref);
  const branch = tree.branch(id);
  const folder = item.isFolder();
  const failed = branch.status === "failed";
  const loading = branch.status === "loading";
  // A failed branch has nothing to show, so it reads closed while the open intent stays.
  const expanded = folder && !failed && item.isExpanded();
  const disabled = tree.isDisabled(id);
  const selected = tree.selectionMode !== "none" && item.isSelected();
  const level = Math.max(item.getItemMeta().level, 0);
  const described = [
    describedBy,
    hasStatus && (loading || failed) ? statusId : "",
  ]
    .filter(Boolean)
    .join(" ");

  const element = useRender({
    defaultTagName: "div",
    render,
    ref: composedRef,
    props: mergeProps<"div">(
      {
        ...engineProps,
        "aria-expanded": folder ? expanded : undefined,
        "aria-disabled": disabled ? true : undefined,
        "aria-busy": loading ? true : undefined,
        "aria-describedby": described || undefined,
        "aria-current": active ? "page" : undefined,
        "data-open": folder && expanded ? "" : undefined,
        "data-closed": folder && !expanded ? "" : undefined,
        "data-folder": folder ? "" : undefined,
        // shadcn's data-selected variant matches the value "true" only.
        "data-selected": selected ? "true" : undefined,
        "data-active": active ? "" : undefined,
        "data-focused": item.isFocused() ? "" : undefined,
        "data-disabled": disabled ? "" : undefined,
        "data-loading": loading ? "" : undefined,
        "data-failed": failed ? "" : undefined,
        style: {
          ...style,
          "--tree-pad": `calc(var(--spacing) * 2 + ${level} * var(--tree-indent))`,
        } as React.CSSProperties,
        className: cn(treeItemVariants(), partClassName, className),
        children: children ?? (
          <>
            <TreeItemIndicator />
            <TreeItemLabel />
            <TreeItemStatus />
          </>
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
    state: { slot: "tree-item" },
  });

  return (
    <TreeItemContext.Provider
      value={{
        item: item as ItemInstance<TreeNode>,
        id,
        statusId,
        folder,
        expanded,
        branch,
        disabled,
        setHasStatus,
      }}
    >
      {element}
    </TreeItemContext.Provider>
  );
}

// The disclosure chevron, or the icons given as children: a pointer target only (keys expand from
// the row), a spinner while the branch loads; a leaf gets the empty box, so labels line up.
function TreeItemIndicator({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<"span">) {
  "use no memo";
  const tree = useTreeContext();
  const { id, folder, branch } = useTreeItemContext();
  const c = internals(tree);

  return (
    <span
      data-slot="tree-item-indicator"
      aria-hidden="true"
      className={cn(treeItemIndicatorVariants(), className)}
      onClick={(event) => {
        onClick?.(event);
        if (!folder || event.defaultPrevented) return;
        event.stopPropagation();
        withCause(c, { reason: "click", id, event: event.nativeEvent }, () => {
          focusRow(c, id, false);
          toggleExpanded(c, id);
        });
      }}
      onDoubleClick={(event) => event.stopPropagation()}
      {...props}
    >
      {!folder ? null : branch.status === "loading" ? (
        <Spinner />
      ) : React.Children.toArray(children).length > 0 ? (
        children
      ) : (
        <IconPlaceholder
          lucide="ChevronRightIcon"
          tabler="IconChevronRight"
          hugeicons="ArrowRight01Icon"
          phosphor="CaretRightIcon"
          remixicon="RiArrowRightSLine"
          className="size-4 transition-transform group-data-open/tree-item:rotate-90 motion-reduce:transition-none rtl:rotate-180 rtl:group-data-open/tree-item:rotate-90"
        />
      )}
    </span>
  );
}

// One line per ancestor level, under that ancestor's indicator: decoration, hidden from assistive
// tech. It assumes the indicator is the row's first box, so a drag handle before it moves off.
function TreeItemGuides({
  className,
  style,
  ...props
}: React.ComponentProps<"span">) {
  "use no memo";
  const { item } = useTreeItemContext();
  const level = Math.max(item.getItemMeta().level, 0);

  return Array.from({ length: level }, (_, i) => (
    <span
      key={i}
      data-slot="tree-item-guide"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -inset-y-px start-(--tree-guide) border-s border-border",
        className,
      )}
      style={
        {
          ...style,
          "--tree-guide": `calc(var(--spacing) * 5 + ${i} * var(--tree-indent))`,
        } as React.CSSProperties
      }
      {...props}
    />
  ));
}

function TreeItemLabel({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  "use no memo";
  const tree = useTreeContext();
  const { id } = useTreeItemContext();

  return (
    <span
      data-slot="tree-item-label"
      className={cn("min-w-0 flex-1 truncate", className)}
      {...props}
    >
      {children ?? tree.getNode(id)?.name}
    </span>
  );
}

// The branch's state beside its row: Loading for screen readers, a failure in words with a pointer
// Retry; keys retry from the row: Right Arrow (Left right to left), or Enter without onAction.
function TreeItemStatus({ className, ...props }: React.ComponentProps<"span">) {
  "use no memo";
  const tree = useTreeContext();
  const { id, statusId, branch, setHasStatus } = useTreeItemContext();
  const c = internals(tree);

  React.useLayoutEffect(() => {
    setHasStatus(true);

    return () => setHasStatus(false);
  }, [setHasStatus]);

  if (branch.status !== "loading" && branch.status !== "failed") return null;

  return (
    <span
      data-slot="tree-item-status"
      id={statusId}
      className={cn(treeItemStatusVariants(), className)}
      {...props}
    >
      {branch.status === "loading" ? (
        <span className="sr-only">{tree.labels.loading}</span>
      ) : (
        <>
          <span>{tree.labels.failed}</span>
          <Button
            type="button"
            size="xs"
            variant="ghost"
            tabIndex={-1}
            onClick={(event) => {
              event.stopPropagation();
              withCause(
                c,
                { reason: "click", id, event: event.nativeEvent },
                () => {
                  focusRow(c, id);
                  retry(c, id);
                },
              );
            }}
          >
            {tree.labels.retry}
          </Button>
        </>
      )}
    </span>
  );
}

// The root's own branch while it has no rows: a spinner, or a failure with a Retry of its own Tab
// stop; a pressed Retry hands focus to the box, then to the next Retry or the rows as they arrive.
function TreeRootStatus({ state }: { state: "loading" | "failed" }) {
  "use no memo";
  const tree = useTreeContext();
  const c = internals(tree);
  const box = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    if (state === "failed" && document.activeElement === box.current)
      box.current?.querySelector("button")?.focus();
  }, [state]);

  return (
    <div
      ref={box}
      data-slot="tree-status"
      tabIndex={-1}
      className="flex items-center justify-center gap-2 px-2 py-6 text-sm text-muted-foreground outline-none"
      onFocus={() => focusEntered(c)}
      // Removed as rows arrive, it keeps focus the tree's; a click elsewhere does not.
      onBlur={(event) => focusLeft(c, event.relatedTarget, event.target)}
    >
      {state === "loading" ? (
        <Spinner aria-label={tree.labels.loading} />
      ) : (
        <>
          <span>{loadFailedText(c, tree.rootId)}</span>
          <Button
            type="button"
            size="xs"
            variant="ghost"
            onClick={() => {
              box.current?.focus();
              retry(c, tree.rootId);
            }}
          >
            {tree.labels.retry}
          </Button>
        </>
      )}
    </div>
  );
}

// Shown in place of the rows while the root is known to have no children.
function TreeEmpty({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  "use no memo";
  const tree = useTreeContext();
  if (rootState(internals(tree)) !== "empty") return null;

  return (
    <div
      data-slot="tree-empty"
      className={cn(
        "px-2 py-6 text-center text-sm text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children ?? tree.labels.empty}
    </div>
  );
}

// A row's actions: its controls leave the tab order (one stop per tree), Shift+F10 or the
// ContextMenu key on the row presses the first one, and focus coming back to it returns to the row.
function TreeItemActions({
  className,
  ref,
  onFocus,
  ...props
}: React.ComponentProps<"span">) {
  "use no memo";
  const tree = useTreeContext();
  const { id, item } = useTreeItemContext();
  const c = internals(tree);
  const slot = React.useRef<HTMLSpanElement | null>(null);
  const composedRef = useComposedRef(slot, ref);

  React.useLayoutEffect(() => {
    slot.current
      ?.querySelectorAll(FOCUSABLE)
      .forEach((control) => control.setAttribute("tabindex", "-1"));
  });

  React.useLayoutEffect(() => {
    const node = slot.current;
    if (!node) return;
    c.actions.set(id, node);
    c.bumpUi();

    return () => {
      if (c.actions.get(id) === node) c.actions.delete(id);
      c.bumpUi();
    };
  }, [c, id]);

  return (
    <span
      ref={composedRef}
      data-slot="tree-item-actions"
      className={cn("ms-auto flex shrink-0 items-center gap-1", className)}
      onFocus={(event) => {
        onFocus?.(event);
        const from = event.relatedTarget;
        if (from && slot.current?.contains(from)) return;
        // A menu closing hands focus back to its trigger; the row takes it instead.
        setTimeout(() => {
          const active = document.activeElement;
          if (
            active instanceof HTMLElement &&
            slot.current?.contains(active) &&
            active.getAttribute("aria-expanded") !== "true"
          ) {
            focusRow(c, id, false);
            const part = (c.features as TreeViewFeature[]).find(
              (f) => f.rowFocus,
            );
            const target = part?.rowFocus?.(tree as TreeInstance<TreeNode>, id);
            (target ?? item.getElement())?.focus();
          }
        });
      }}
      {...props}
    />
  );
}

export {
  TREE_LABELS,
  Tree,
  TreeItem,
  TreeItemIndicator,
  TreeItemGuides,
  TreeItemLabel,
  TreeItemStatus,
  TreeItemActions,
  TreeEmpty,
  useTreeView,
  useTreeContext,
  useTreeItemContext,
  internals as treeViewInternals,
  withCause as withTreeCause,
};
export type {
  TreeProps,
  TreeItemProps,
  TreeNode,
  TreeItems,
  TreeLoadResult,
  TreeView,
  TreeViewOptions,
  TreeLabels,
  TreeChangeDetails,
  TreeChangeReason,
  TreeSelectionMode,
  TreeExpandMode,
  TreeActivation,
  TreeBranch,
  TreeBranchStatus,
  TreeMove,
  TreeMovePlace,
  TreePart,
  TreeViewFeature,
};
