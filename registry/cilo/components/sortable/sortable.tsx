"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import {
  closestCenter,
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MeasuringStrategy,
  MouseSensor,
  rectIntersection,
  TouchSensor,
  TraversalOrder,
  useDndContext,
  useDroppable,
  useSensor,
  useSensors,
  type Announcements,
  type ClientRect,
  type Collision,
  type CollisionDetection,
  type DragStartEvent,
  type KeyboardCoordinateGetter,
  type KeyboardSensorOptions,
  type MeasuringConfiguration,
  type Modifiers,
  type MouseSensorOptions,
  type SensorContext,
  type SensorProps,
  type TouchSensorOptions,
} from "@dnd-kit/core";
import {
  restrictToHorizontalAxis,
  restrictToVerticalAxis,
} from "@dnd-kit/modifiers";
import {
  horizontalListSortingStrategy,
  rectSortingStrategy,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  type SortingStrategy,
} from "@dnd-kit/sortable";
import { CSS, isKeyboardEvent, type Coordinates } from "@dnd-kit/utilities";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type SortableOrientation = "vertical" | "horizontal" | "grid";
type SortableChangeReason = "drag" | "keyboard" | "move";

// What move() and canMove() are asked: a missing list is the item's own, a missing index its last
// place; a list with no rank ignores index and takes the item at its end.
interface SortableTarget {
  list?: string;
  index?: number;
}

// A place as the component resolved it; list is absent in a single list, neighbours are ids.
interface SortablePlace {
  list?: string;
  index: number;
  ranked: boolean;
  before: string | null;
  after: string | null;
}

interface SortableMove<T> {
  id: string;
  item: T;
  from: SortablePlace;
  to: SortablePlace;
}

interface SortableChangeDetails {
  reason: SortableChangeReason;
  id: string;
  from: SortablePlace;
  to: SortablePlace;
  event: Event | undefined;
}

interface SortableActions {
  move(id: string, to: SortableTarget, event?: Event): boolean;
  canMove(id: string, to: SortableTarget): boolean;
  place(
    id: string,
  ): { list?: string; index: number; count: number; ranked: boolean } | null;
  announce(text: string): void;
  focus(id: string): void;
  cancel(): void;
}

// candidate is where a release lands now (null: it cancels); overList only in several lists.
interface SortableState {
  active: string | null;
  candidate: SortablePlace | null;
  refused: boolean;
  keyboard: boolean;
  overList?: string | null;
}

// What a word is told: item and list are labels, id and listId the ids they name.
interface SortableLabelItem {
  id: string;
  item: string;
  listId?: string;
  list?: string;
  ranked: boolean;
}

interface SortableLabelPlace extends SortableLabelItem {
  position: number;
  count: number;
}

interface SortableLabels {
  instructions: string;
  empty: string;
  roleDescription: (handle: SortableLabelItem) => string;
  handle: (handle: SortableLabelItem) => string;
  pickedUp: (
    place: SortableLabelPlace & { closed: { listId: string; list: string }[] },
  ) => string;
  over: (
    place: SortableLabelPlace & { before: string | null; after: string | null },
  ) => string;
  moved: (
    place: SortableLabelPlace & { before: string | null; after: string | null },
  ) => string;
  cancelled: (place: SortableLabelPlace) => string;
  rejected: (place: SortableLabelPlace & { to: SortablePlace }) => string;
}

interface SortableItemState {
  value: string;
  index: number;
  count: number;
  list?: string;
  ranked: boolean;
  disabled: boolean;
  dragging: boolean;
  canMove: (to: SortableTarget) => boolean;
  move: (to: SortableTarget, event?: Event) => boolean;
}

function inList(list: string | undefined) {
  return list ? ` in ${list}` : "";
}

function joinNames(names: string[]) {
  if (names.length < 2) return names.join("");

  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

// The words the component writes; labels replaces any of them key by key.
const SORTABLE_LABELS: SortableLabels = {
  instructions:
    "To pick up an item, press Space or Enter. Use the arrow keys to move it, Space or Enter to drop it, Escape to cancel. Tab or a press elsewhere also cancels.",
  empty: "No items",
  roleDescription: ({ ranked }) => (ranked ? "sortable" : "draggable"),
  handle: ({ item, ranked }) =>
    ranked ? `Drag to reorder ${item}` : `Drag to move ${item}`,
  pickedUp: ({ item, list, position, count, ranked, closed }) => {
    const where = ranked
      ? `, position ${position} of ${count}${inList(list)}`
      : inList(list);
    const refusing = closed.length
      ? ` ${joinNames(closed.map((each) => each.list))} can't take it.`
      : "";

    return `Picked up ${item}${where}.${refusing}`;
  },
  over: ({ item, list, position, count, ranked }) =>
    ranked
      ? `${item}, position ${position} of ${count}${inList(list)}.`
      : `${item},${inList(list)}.`,
  moved: ({ item, list, position, count, ranked }) =>
    ranked
      ? `${item} moved to position ${position} of ${count}${inList(list)}.`
      : `${item} moved to ${list ?? ""}.`,
  cancelled: ({ item, list, position, count, ranked }) =>
    ranked
      ? `Move cancelled. ${item} is back at position ${position} of ${count}${inList(list)}.`
      : `Move cancelled. ${item} is back${inList(list)}.`,
  rejected: ({ item, list, position, count, ranked }) =>
    ranked
      ? `${item} can't move to position ${position} of ${count}${inList(list)}.`
      : `${item} can't move to ${list ?? ""}.`,
};

// A place by its list and the item's final index there.
interface Spot {
  list: string;
  index: number;
}

type Direction = "ltr" | "rtl";
type Outcome = "commit" | "cancelled" | "rejected";
type Arrow = "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight";

// What the root's last render showed, read by handlers.
interface RootView {
  lists: ReadonlyMap<string, readonly string[]>;
  getItem: (id: string) => unknown;
  itemLabel: (id: string) => string;
  listLabel: (list: string) => string;
  ranked: (list: string) => boolean;
  canMove: ((move: SortableMove<unknown>) => boolean) | undefined;
  onCommit: (
    lists: ReadonlyMap<string, readonly string[]>,
    details: SortableChangeDetails,
  ) => void;
  orientation: SortableOrientation;
  disabled: boolean;
  multiple: boolean;
  name: string;
  labels: SortableLabels;
}

interface ItemEntry {
  node: HTMLElement | null;
  handle: HTMLElement | null;
  disabled: boolean;
}

interface Message {
  key: number;
  text: string;
}

interface Session {
  id: string;
  source: string;
  from: SortablePlace;
  keyboard: boolean;
  event: Event | undefined;
  direction: Direction;
  place: Spot | null;
  overList: string | null;
  draft: Spot | null;
  // The collision check's last answer, held for a frame after a draft step while layout settles.
  returned: Collision[];
  settling: boolean;
  gone: Set<string>;
  refusedSaid: Set<string>;
  outcome: Outcome | null;
  // The source place's words at pick-up, said when the item leaves the value mid-drag.
  home: SortableLabelPlace;
  // The value the place was last checked against.
  seen: ReadonlyMap<string, readonly string[]>;
  // The control inside the item that held focus, found again after a remount the drag causes.
  focus: FocusPlan | null;
}

interface DragView {
  active: string | null;
  keyboard: boolean;
  source: string | null;
  place: Spot | null;
  overList: string | null;
  draft: Spot | null;
  gone: readonly string[];
  direction: Direction;
}

// The control that held focus inside a moved item, found again by its slot after a remount.
interface FocusPlan {
  element: Element;
  slot: string | null;
  position: number;
}

interface PendingMove {
  id: string;
  spot: Spot;
  ranked: boolean;
  focus: "handle" | FocusPlan | null;
  reveal: boolean;
  input: number;
}

// With a plan, checked once at the next commit and applied only when focus fell to the body;
// one a drag's end made waits for a commit that draws no drag, where the card is home.
interface FocusRequest {
  id: string;
  input: number;
  plan?: FocusPlan;
  ended?: boolean;
}

// How a drag's end treats focus: the handle, a control found again only if lost, or the
// session's own control found again only if lost.
type EndFocus = "handle" | FocusPlan | null;

interface SensorHolder {
  sensor: object | null;
  keyboard: boolean;
  dead: WeakSet<object>;
}

type Held<T> = T & { holder: SensorHolder };

interface OverlaySnapshot {
  value: string;
  item: unknown;
  direction: Direction;
  labelItem: SortableLabelItem;
  state: SortableItemState;
}

interface Setters {
  setDrag: (view: DragView) => void;
  setLast: (last: OverlaySnapshot) => void;
  setMessage: (message: Message | null) => void;
  setContents: React.Dispatch<React.SetStateAction<ReadonlySet<string>>>;
  bump: () => void;
}

// Held in useState and written only through the module's functions, never read in render.
interface Controller extends Setters {
  view: RootView;
  closed: ReadonlySet<string>;
  session: Session | null;
  // What the last publish showed, so a pointer move renders and speaks only on a change.
  shownPlace: string;
  shownRest: string;
  items: Map<string, Set<ItemEntry>>;
  contents: Map<string, HTMLElement>;
  lanes: Map<string, HTMLElement>;
  laneIds: Map<string, number>;
  laneLists: Map<number, string>;
  root: HTMLElement | null;
  holder: SensorHolder;
  message: Message | null;
  drawn: number | null;
  nextKey: number;
  pending: PendingMove | null;
  focusRequest: FocusRequest | null;
  basis: ReadonlyMap<string, readonly string[]> | null;
  checked: ReadonlyMap<string, readonly string[]> | null;
  inputs: number;
  unmounted: boolean;
  reported: Set<string>;
  actions: SortableActions;
  sensors: {
    mouse: Held<MouseSensorOptions>;
    touch: Held<TouchSensorOptions>;
    keyboard: Held<KeyboardSensorOptions>;
  };
  engine: {
    collision: CollisionDetection;
    cancelDrop: () => boolean;
    onDragStart: (event: DragStartEvent) => void;
    onDragMove: () => void;
    onDragEnd: () => void;
    onDragCancel: () => void;
  };
  listen: {
    count: () => void;
    escape: (event: KeyboardEvent) => void;
    focusIn: (event: FocusEvent) => void;
    pointerDown: (event: PointerEvent) => void;
  };
  rootRef: (node: HTMLElement | null) => void;
}

const EMPTY_IDS: readonly string[] = [];
const EMPTY_SET: ReadonlySet<string> = new Set();
const EMPTY_LISTS: ReadonlyMap<string, readonly string[]> = new Map();
const ARROWS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);
const DRAG_KEYS = new Set([...ARROWS, "Space", "Enter"]);
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const IDLE: DragView = {
  active: null,
  keyboard: false,
  source: null,
  place: null,
  overList: null,
  draft: null,
  gone: EMPTY_IDS,
  direction: "ltr",
};

// The engine speaks English ids into its own region; the component's words go to its own.
const SILENT: Announcements = {
  onDragStart: () => undefined,
  onDragOver: () => undefined,
  onDragEnd: () => undefined,
  onDragCancel: () => undefined,
};
const ACCESSIBILITY = {
  announcements: SILENT,
  screenReaderInstructions: { draggable: "" },
  restoreFocus: false,
};
const KEYBOARD_CODES = {
  start: ["Space", "Enter"],
  cancel: ["Escape"],
  end: ["Space", "Enter"],
};
const AXIS: Record<SortableOrientation, Modifiers | undefined> = {
  vertical: [restrictToVerticalAxis],
  horizontal: [restrictToHorizontalAxis],
  grid: undefined,
};
const STRATEGIES: Record<SortableOrientation, SortingStrategy> = {
  vertical: verticalListSortingStrategy,
  horizontal: horizontalListSortingStrategy,
  grid: rectSortingStrategy,
};
const NO_STRATEGY: SortingStrategy = () => null;
const MEASURE_WHILE_DRAGGING: MeasuringConfiguration = {
  droppable: { strategy: MeasuringStrategy.WhileDragging },
};
const MEASURE_ALWAYS: MeasuringConfiguration = {
  droppable: { strategy: MeasuringStrategy.Always },
};
const AUTO_SCROLL = { order: TraversalOrder.ReversedTreeOrder };
// A list's items drag; in a list with no rank, or a closed one, they are never drop targets.
const LIST_OPEN = { draggable: false, droppable: false };
const LIST_SHUT = { draggable: false, droppable: true };
const DRAG_OFF = { draggable: true };
const SLIDE = { duration: 200, easing: "ease" };
const NO_TRANSITION = () => undefined;
// Presses on these inside a whole-item drag area stay theirs; the item's own handle drags.
const INTERACTIVE =
  'a[href], button, input, select, textarea, summary, label, [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"]), [role=button], [role=link], [role=checkbox], [role=radio], [role=switch], [role=slider], [role=combobox], [role=textbox], [role=spinbutton], [role=tab], [role=option], [role=menuitem], [role=menuitemcheckbox], [role=menuitemradio], [data-slot=slider]';
const FOCUSABLE =
  'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

const sortableContentVariants = cva(
  "data-drop-rejected:outline-2 data-drop-rejected:outline-dashed data-drop-rejected:outline-destructive",
);

// An item holds its controls' sr-only names inside whatever scroller wraps it; a dragged item or
// the floating copy passes over others on a surface, shaped by a stock Item's own radius.
const sortableItemVariants = cva(
  "relative transform-(--sortable-transform) data-dragging:z-10 data-dragging:bg-background data-dragging:outline-2 data-dragging:outline-offset-2 data-dragging:outline-dashed data-dragging:outline-muted-foreground data-[drag-area=item]:cursor-grab",
  { variants: { copy: { true: "bg-background" } } },
);

interface RootContextValue {
  c: Controller;
  view: RootView;
  actions: SortableActions;
  instructionsId: string;
  reducedMotion: boolean;
  modifiers: Modifiers | undefined;
}

interface DragContextValue {
  drag: DragView;
  last: OverlaySnapshot | null;
  closed: ReadonlySet<string>;
  refusedLists: ReadonlySet<string>;
  lists: ReadonlyMap<string, readonly string[]>;
  candidate: Spot | null;
  refused: boolean;
  target: string | null;
  state: SortableState;
}

interface ListScopeValue {
  list: string;
  ids: readonly string[];
  ranked: boolean;
  rejected: boolean;
  contentRef: (node: HTMLElement | null) => void;
}

interface ItemContextValue {
  live: boolean;
  state: SortableItemState;
  labelItem: SortableLabelItem;
  dragArea: "handle" | "item";
  listeners: SyntheticListeners | undefined;
  setActivatorNodeRef: ((node: HTMLElement | null) => void) | undefined;
  entry: ItemEntry | null;
}

type SyntheticListeners = Record<string, (event: React.SyntheticEvent) => void>;

const RootContext = React.createContext<RootContextValue | null>(null);
const DragContext = React.createContext<DragContextValue | null>(null);
const ListScopeContext = React.createContext<ListScopeValue | null>(null);
const ItemContext = React.createContext<ItemContextValue | null>(null);
const OverlayContext = React.createContext<OverlaySnapshot | null>(null);

// Sensors record their live instance on the root's holder, so cancel() can end any drag.
function hold(holder: SensorHolder, sensor: object, keyboard: boolean) {
  holder.sensor = sensor;
  holder.keyboard = keyboard;
}

interface KeyboardInternals {
  handleKeyDown: (event: Event) => void;
  handleCancel: (event: { preventDefault(): void }) => void;
  listeners: { removeAll(): void };
}

class SortableMouseSensor extends MouseSensor {
  constructor(props: SensorProps<Held<MouseSensorOptions>>) {
    super(props);
    hold(props.options.holder, this, false);
  }
}

class SortableTouchSensor extends TouchSensor {
  constructor(props: SensorProps<Held<TouchSensorOptions>>) {
    super(props);
    hold(props.options.holder, this, false);
  }
}

// The engine adds its key listener a task later; once the component cancels the sensor, that late
// listener removes itself instead of handling a key on a page that has moved on.
class SortableKeyboardSensor extends KeyboardSensor {
  constructor(props: SensorProps<Held<KeyboardSensorOptions>>) {
    super(props);
    const holder = props.options.holder;
    hold(holder, this, true);
    const internals = this as unknown as KeyboardInternals;
    const handle = internals.handleKeyDown;
    internals.handleKeyDown = (event: Event) => {
      if (holder.dead.has(this)) {
        internals.listeners.removeAll();
        return;
      }
      handle(event);
    };
  }
}

function killSensor(c: Controller) {
  const { holder } = c;
  const sensor = holder.sensor;
  holder.sensor = null;
  if (!sensor || holder.dead.has(sensor)) return;
  holder.dead.add(sensor);
  if (holder.keyboard)
    (sensor as unknown as KeyboardInternals).handleCancel({
      preventDefault() {},
    });
  else (sensor as unknown as { handleCancel(): void }).handleCancel();
}

function scheduleFrame(run: () => void) {
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(run);
  else setTimeout(run, 16);
}

function clamp(value: number, low: number, high: number) {
  return Math.min(Math.max(value, low), Math.max(low, high));
}

function contains(rect: ClientRect | DOMRect, point: Coordinates) {
  return (
    point.x >= rect.left &&
    point.x <= rect.right &&
    point.y >= rect.top &&
    point.y <= rect.bottom
  );
}

function rectOf(node: Element | null | undefined) {
  return node ? node.getBoundingClientRect() : null;
}

function locate(lists: ReadonlyMap<string, readonly string[]>, id: string) {
  for (const [list, ids] of lists) {
    const index = ids.indexOf(id);
    if (index >= 0) return { list, index };
  }

  return null;
}

function idsOf(lists: ReadonlyMap<string, readonly string[]>, list: string) {
  return lists.get(list) ?? EMPTY_IDS;
}

function sameSpot(a: Spot | null, b: Spot | null) {
  return a === b || (!!a && !!b && a.list === b.list && a.index === b.index);
}

function spotKey(spot: Spot | null) {
  return spot ? `${spot.index}\u0000${spot.list}` : "";
}

// An item's own place: the same index, or anywhere in its own list when that list has no rank.
function isOwn(view: RootView, at: Spot, spot: Spot) {
  return (
    spot.list === at.list &&
    (!view.ranked(spot.list) || spot.index === at.index)
  );
}

// The final index a target asks for: clamped, the last place when omitted, appended without a rank.
function targetIndex(
  view: RootView,
  at: Spot,
  list: string,
  asked: number | undefined,
) {
  const count = idsOf(view.lists, list).length;
  if (!view.ranked(list)) return list === at.list ? at.index : count;
  const last = list === at.list ? count - 1 : count;
  if (asked === undefined || Number.isNaN(asked)) return last;

  return clamp(Math.trunc(asked), 0, last);
}

// The list as it reads once the item stands at spot; the item's own list unchanged at home.
function arranged(view: RootView, id: string, at: Spot, spot: Spot) {
  const ids = idsOf(view.lists, spot.list);
  if (spot.list === at.list && spot.index === at.index) return ids;
  const others = ids.filter((each) => each !== id);
  others.splice(spot.index, 0, id);

  return others;
}

function publicPlace(
  view: RootView,
  id: string,
  at: Spot,
  spot: Spot,
): SortablePlace {
  const ranked = view.ranked(spot.list);
  const list = view.multiple ? { list: spot.list } : {};
  if (!ranked)
    return { ...list, index: spot.index, ranked, before: null, after: null };
  const order = arranged(view, id, at, spot);

  return {
    ...list,
    index: spot.index,
    ranked,
    before: order[spot.index - 1] ?? null,
    after: order[spot.index + 1] ?? null,
  };
}

function labelItemOf(
  view: RootView,
  id: string,
  list: string,
  ranked: boolean,
): SortableLabelItem {
  const lists = view.multiple
    ? { listId: list, list: view.listLabel(list) }
    : {};

  return { id, item: view.itemLabel(id), ...lists, ranked };
}

// Position and count as the list shows them with the item at spot (appended where there is no rank).
function labelPlaceOf(
  view: RootView,
  id: string,
  at: Spot,
  spot: Spot,
): SortableLabelPlace {
  const ranked = view.ranked(spot.list);
  const count = idsOf(view.lists, spot.list).length;
  const home = spot.list === at.list;
  const position = ranked || home ? spot.index + 1 : count + 1;

  return {
    ...labelItemOf(view, id, spot.list, ranked),
    position,
    count: home ? count : count + 1,
  };
}

function neighbourLabels(view: RootView, place: SortablePlace) {
  return {
    before: place.before === null ? null : view.itemLabel(place.before),
    after: place.after === null ? null : view.itemLabel(place.after),
  };
}

function allowed(view: RootView, id: string, at: Spot, spot: Spot) {
  if (!view.canMove || isOwn(view, at, spot)) return true;

  return view.canMove({
    id,
    item: view.getItem(id),
    from: publicPlace(view, id, at, at),
    to: publicPlace(view, id, at, spot),
  });
}

type Verdict =
  | { kind: "unknown-item" }
  | { kind: "unknown-list"; list: string }
  | { kind: "noop" | "refused" | "disabled" | "ok"; at: Spot; spot: Spot };

// The structural checks in canMove's order: unknown, the own place, the owner's rule, disabled.
function judge(
  view: RootView,
  id: string,
  to: SortableTarget,
  itemDisabled: boolean,
): Verdict {
  const at = locate(view.lists, id);
  if (!at) return { kind: "unknown-item" };
  const list = view.multiple && to.list !== undefined ? to.list : at.list;
  if (!view.lists.has(list)) return { kind: "unknown-list", list };
  const spot = { list, index: targetIndex(view, at, list, to.index) };
  if (isOwn(view, at, spot)) return { kind: "noop", at, spot };
  if (!allowed(view, id, at, spot)) return { kind: "refused", at, spot };
  if (view.disabled || itemDisabled) return { kind: "disabled", at, spot };

  return { kind: "ok", at, spot };
}

// Lists that refuse the item at every place: closed from the start, the source never.
function refusingLists(view: RootView, id: string, at: Spot) {
  const refused = new Set<string>();
  if (!view.canMove) return refused;
  for (const [list, ids] of view.lists) {
    if (list === at.list) continue;
    const places = view.ranked(list) ? ids.length + 1 : 1;
    let open = false;
    for (let index = 0; index < places && !open; index += 1) {
      const spot = { list, index: view.ranked(list) ? index : ids.length };
      open = allowed(view, id, at, spot);
    }
    if (!open) refused.add(list);
  }

  return refused;
}

// The value with the draft move applied: the item shown in the list it is dragged over.
function withDraft(
  lists: ReadonlyMap<string, readonly string[]>,
  id: string,
  draft: Spot | null,
) {
  if (!draft) return lists;
  const at = locate(lists, id);
  if (!at || at.list === draft.list || !lists.has(draft.list)) return lists;
  const next = new Map(lists);
  next.set(
    at.list,
    idsOf(lists, at.list).filter((each) => each !== id),
  );
  const target = [...idsOf(lists, draft.list)];
  target.splice(Math.min(draft.index, target.length), 0, id);
  next.set(draft.list, target);

  return next;
}

// The value after a committed move; every list it does not touch keeps its array.
function movedLists(
  lists: ReadonlyMap<string, readonly string[]>,
  id: string,
  at: Spot,
  spot: Spot,
  ranked: boolean,
) {
  const next = new Map(lists);
  const source = idsOf(lists, at.list).filter((each) => each !== id);
  if (spot.list === at.list) {
    source.splice(spot.index, 0, id);
    next.set(at.list, source);

    return next;
  }
  next.set(at.list, source);
  const target = [...idsOf(lists, spot.list)];
  if (ranked) target.splice(Math.min(spot.index, target.length), 0, id);
  else target.push(id);
  next.set(spot.list, target);

  return next;
}

function report(c: Controller, key: string, text: string) {
  if (c.reported.has(key)) return;
  c.reported.add(key);
  console.error(text);
}

// A message not drawn yet takes the next words beside it; a drawn one is replaced by a new node.
function announce(c: Controller, text: string) {
  if (!text || c.unmounted) return;
  const last = c.message;
  c.message =
    last && last.key !== c.drawn
      ? { key: last.key, text: `${last.text} ${text}` }
      : { key: c.nextKey++, text };
  c.setMessage(c.message);
}

function noteDrawn(c: Controller, key: number | null) {
  c.drawn = key;
}

function entryOf(c: Controller, id: string) {
  let found: ItemEntry | null = null;
  for (const entry of c.items.get(id) ?? []) if (entry.node) found = entry;

  return found;
}

function handleOf(c: Controller, id: string) {
  return entryOf(c, id)?.handle ?? null;
}

function registeredDisabled(c: Controller, id: string) {
  for (const entry of c.items.get(id) ?? []) if (entry.disabled) return true;

  return false;
}

function laneIdOf(c: Controller, list: string) {
  let id = c.laneIds.get(list);
  if (id === undefined) {
    id = c.laneIds.size + 1;
    c.laneIds.set(list, id);
    c.laneLists.set(id, list);
  }

  return id;
}

// The handler's view: a change made earlier in this task counts, a controlled decline does not.
function currentView(c: Controller): RootView {
  return c.basis ? { ...c.view, lists: c.basis } : c.view;
}

function createController(setters: Setters): Controller {
  const holder: SensorHolder = {
    sensor: null,
    keyboard: false,
    dead: new WeakSet(),
  };
  const c: Controller = {
    ...setters,
    view: {
      lists: EMPTY_LISTS,
      getItem: () => undefined,
      itemLabel: (id) => id,
      listLabel: (list) => list,
      ranked: () => true,
      canMove: undefined,
      onCommit: () => {},
      orientation: "vertical",
      disabled: false,
      multiple: false,
      name: "Sortable",
      labels: SORTABLE_LABELS,
    },
    closed: EMPTY_SET,
    session: null,
    shownPlace: "",
    shownRest: "",
    items: new Map(),
    contents: new Map(),
    lanes: new Map(),
    laneIds: new Map(),
    laneLists: new Map(),
    root: null,
    holder,
    message: null,
    drawn: null,
    nextKey: 0,
    pending: null,
    focusRequest: null,
    basis: null,
    checked: null,
    inputs: 0,
    unmounted: false,
    reported: new Set(),
    actions: {
      move: (id, to, event) => moveBySeam(c, id, to, event),
      canMove: (id, to) => canMoveBySeam(c, id, to),
      place: (id) => placeOf(c, id),
      announce: (text) => announce(c, text),
      focus: (id) => requestFocus(c, id),
      cancel: () => cancel(c, null),
    },
    sensors: {
      mouse: { activationConstraint: { distance: 4 }, holder },
      touch: { activationConstraint: { delay: 250, tolerance: 5 }, holder },
      keyboard: {
        coordinateGetter: ((event, args) =>
          keyStep(c, event, args.context)) as KeyboardCoordinateGetter,
        keyboardCodes: KEYBOARD_CODES,
        scrollBehavior: "instant",
        holder,
      },
    },
    engine: {
      collision: (args) => collide(c, args),
      cancelDrop: () => decideDrop(c),
      onDragStart: (event) => startDrag(c, event),
      onDragMove: () => syncDrag(c),
      onDragEnd: () => endDrag(c),
      onDragCancel: () => cancelledByEngine(c),
    },
    listen: {
      count: () => {
        c.inputs += 1;
      },
      escape: (event) => {
        if (event.key !== "Escape" || event.isComposing || !c.session) return;
        event.stopPropagation();
        event.preventDefault();
        cancel(c, c.session.keyboard ? "handle" : null);
      },
      focusIn: (event) => {
        const s = c.session;
        if (!s?.keyboard || event.target === handleOf(c, s.id)) return;
        cancel(c, exitPlan(c, s, event.target, false));
      },
      // A press inside a drafted item is prevented: the cancel detaches the pressed node, and the
      // browser would then move focus to the body, past the control found again at home.
      pointerDown: (event) => {
        const s = c.session;
        if (!s?.keyboard) return;
        const plan = exitPlan(c, s, event.target, true);
        if (plan && s.draft) event.preventDefault();
        cancel(c, plan);
      },
    },
    rootRef: (node) => {
      c.root = node;
    },
  };

  return c;
}

function mount(c: Controller) {
  c.unmounted = false;
  document.addEventListener("keydown", c.listen.count, true);
  document.addEventListener("pointerdown", c.listen.count, true);

  return () => {
    c.unmounted = true;
    document.removeEventListener("keydown", c.listen.count, true);
    document.removeEventListener("pointerdown", c.listen.count, true);
    if (c.session) {
      unlisten(c);
      c.session = null;
    }
    killSensor(c);
  };
}

function listen(c: Controller, keyboard: boolean) {
  window.addEventListener("keydown", c.listen.escape, true);
  if (!keyboard) return;
  document.addEventListener("focusin", c.listen.focusIn);
  document.addEventListener("pointerdown", c.listen.pointerDown, true);
}

function unlisten(c: Controller) {
  window.removeEventListener("keydown", c.listen.escape, true);
  document.removeEventListener("focusin", c.listen.focusIn);
  document.removeEventListener("pointerdown", c.listen.pointerDown, true);
}

function syncView(
  c: Controller,
  view: RootView,
  closed: ReadonlySet<string>,
  messageKey: number | null,
) {
  c.view = view;
  c.closed = closed;
  noteDrawn(c, messageKey);
}

function restKey(s: Session) {
  return `${spotKey(s.draft)}\u0001${s.overList ?? ""}`;
}

function publish(c: Controller) {
  const s = c.session;
  if (!s) {
    c.shownPlace = "";
    c.shownRest = "";
    c.setDrag(IDLE);
    return;
  }
  c.shownPlace = spotKey(s.place);
  c.shownRest = restKey(s);
  c.setDrag({
    active: s.id,
    keyboard: s.keyboard,
    source: s.source,
    place: s.place,
    overList: s.overList,
    draft: s.draft,
    gone: [...s.gone],
    direction: s.direction,
  });
}

function startDrag(c: Controller, event: DragStartEvent) {
  const view = c.view;
  const id = String(event.active.id);
  const at = locate(view.lists, id);
  if (!at) return;
  const keyboard = isKeyboardEvent(event.activatorEvent);
  const rtl = c.root ? getComputedStyle(c.root).direction === "rtl" : false;
  const from = publicPlace(view, id, at, at);
  const ranked = view.ranked(at.list);
  const labelItem = labelItemOf(view, id, at.list, ranked);
  const count = idsOf(view.lists, at.list).length;
  c.session = {
    id,
    source: at.list,
    from,
    keyboard,
    event: event.activatorEvent ?? undefined,
    direction: rtl ? "rtl" : "ltr",
    place: at,
    overList: at.list,
    draft: null,
    returned: [],
    settling: false,
    gone: new Set(),
    refusedSaid: new Set(),
    outcome: null,
    home: labelPlaceOf(view, id, at, at),
    seen: view.lists,
    focus: focusPlan(c, id),
  };
  listen(c, keyboard);
  c.setLast({
    value: id,
    item: view.getItem(id),
    direction: rtl ? "rtl" : "ltr",
    labelItem,
    state: {
      value: id,
      index: at.index,
      count,
      ...(view.multiple ? { list: at.list } : {}),
      ranked,
      disabled: false,
      dragging: true,
      canMove: () => false,
      move: () => false,
    },
  });
  publish(c);
  const closed = [...refusingLists(view, id, at)].map((list) => ({
    listId: list,
    list: view.listLabel(list),
  }));
  announce(
    c,
    view.labels.pickedUp({ ...labelPlaceOf(view, id, at, at), closed }),
  );
}

// Says the candidate: its place, a refusal once per place, nothing outside every list.
function speakPlace(c: Controller, s: Session, again: boolean) {
  const view = c.view;
  const spot = s.place;
  const at = locate(view.lists, s.id);
  if (!spot || !at) return;
  const place = publicPlace(view, s.id, at, spot);
  const words = labelPlaceOf(view, s.id, at, spot);
  if (!isOwn(view, at, spot) && !allowed(view, s.id, at, spot)) {
    const key = spotKey(spot);
    if (s.refusedSaid.has(key) && !again) return;
    s.refusedSaid.add(key);
    announce(c, view.labels.rejected({ ...words, to: place }));
    return;
  }
  announce(c, view.labels.over({ ...words, ...neighbourLabels(view, place) }));
}

// After the engine moved: a new place or draft from the collision check renders, said once changed.
function syncDrag(c: Controller) {
  const s = c.session;
  if (!s || s.keyboard) return;
  const placeChanged = spotKey(s.place) !== c.shownPlace;
  if (!placeChanged && restKey(s) === c.shownRest) return;
  publish(c);
  if (placeChanged) speakPlace(c, s, false);
}

// The collision check's answer recorded with the place, list and draft it stands for.
function note(
  s: Session,
  place: Spot | null,
  overList: string | null,
  draft: Spot | null,
  result: Collision[],
) {
  s.place = place;
  s.overList = overList;
  if (!sameSpot(draft, s.draft)) {
    s.draft = draft;
    s.settling = true;
    scheduleFrame(() => {
      s.settling = false;
    });
  }
  s.returned = result;

  return result;
}

function collide(
  c: Controller,
  args: Parameters<CollisionDetection>[0],
): Collision[] {
  const s = c.session;
  if (!s) return closestCenter(args);
  if (s.keyboard) return keyCollision(c, s);
  if (!c.view.multiple) return listCollision(c, s, args);

  return listsCollision(c, s, args);
}

// A key drag lands where the key step put it: the item at that index, or the list's own droppable.
function keyCollision(c: Controller, s: Session): Collision[] {
  const view = c.view;
  const spot = s.place;
  if (!spot) return [];
  if (spot.list === s.source && !s.draft && view.ranked(spot.list)) {
    const over = idsOf(view.lists, spot.list)[spot.index];

    return over === undefined ? [] : [{ id: over }];
  }

  return view.multiple ? [{ id: laneIdOf(c, spot.list) }] : [];
}

function listCollision(
  c: Controller,
  s: Session,
  args: Parameters<CollisionDetection>[0],
) {
  const point = args.pointerCoordinates;
  const inside = [c.root, c.contents.get(s.source)].some((node) => {
    const rect = rectOf(node);

    return !!rect && !!point && contains(rect, point);
  });
  if (point && !inside) return note(s, null, null, null, []);
  const detect = c.view.orientation === "grid" ? closestCorners : closestCenter;
  const hits = detect(args);
  const over = hits[0]?.id;
  if (over === undefined) return s.returned;
  const index = idsOf(c.view.lists, s.source).indexOf(String(over));

  return note(
    s,
    index < 0 ? s.place : { list: s.source, index },
    s.source,
    null,
    hits,
  );
}

// The lane under the pointer: the smallest registered list rect holding it.
function laneAt(c: Controller, point: Coordinates) {
  let found: string | null = null;
  let area = Infinity;
  for (const [list, node] of c.lanes) {
    const rect = node.getBoundingClientRect();
    if (!contains(rect, point) || rect.width * rect.height >= area) continue;
    found = list;
    area = rect.width * rect.height;
  }

  return found;
}

function listRect(c: Controller, list: string) {
  return rectOf(c.lanes.get(list) ?? c.contents.get(list));
}

function isClosed(c: Controller, s: Session, list: string) {
  return list !== s.source && (c.closed.has(list) || s.gone.has(list));
}

// Several lists: the pointer picks the list, the source keeps the engine's own sort, another ranked
// list takes a draft at the insertion point and the engine sees only its droppable.
function listsCollision(
  c: Controller,
  s: Session,
  args: Parameters<CollisionDetection>[0],
): Collision[] {
  const view = c.view;
  const point = args.pointerCoordinates;
  if (!point) return s.returned;
  let list = laneAt(c, point);
  if (list === null) {
    const root = rectOf(c.root);
    if (!root || !contains(root, point)) return note(s, null, null, null, []);
    const lanes = rectIntersection({
      ...args,
      droppableContainers: args.droppableContainers.filter(
        (each) => typeof each.id === "number",
      ),
    });
    const hit = lanes[0]?.id;
    list = typeof hit === "number" ? (c.laneLists.get(hit) ?? null) : null;
    list ??= s.overList;
    if (list === null) return note(s, null, null, null, []);
  }
  if (!view.lists.has(list) || isClosed(c, s, list))
    return note(s, null, list, null, []);
  const lane = [{ id: laneIdOf(c, list) }];
  const at = locate(view.lists, s.id);
  if (!at) return s.returned;
  if (!view.ranked(list)) {
    const index = list === at.list ? at.index : idsOf(view.lists, list).length;

    return note(s, { list, index }, list, null, lane);
  }
  if (list === at.list) {
    const ids = idsOf(view.lists, list);
    const hits = closestCenter({
      ...args,
      droppableContainers: args.droppableContainers.filter((each) =>
        ids.includes(String(each.id)),
      ),
    });
    const over = hits[0]?.id;
    if (over === undefined) return s.returned;

    return note(
      s,
      { list, index: ids.indexOf(String(over)) },
      list,
      null,
      hits,
    );
  }
  if (s.settling && s.draft?.list === list) return s.returned;
  const spot = { list, index: insertionIndex(c, s, args, list, point) };
  const draft = allowed(view, s.id, at, spot) ? spot : null;

  return note(s, spot, list, draft, lane);
}

// Where the pointer falls among a list's other items, by their centres along the list's axis.
function insertionIndex(
  c: Controller,
  s: Session,
  args: Parameters<CollisionDetection>[0],
  list: string,
  point: Coordinates,
) {
  const horizontal = c.view.orientation === "horizontal";
  const rtl = s.direction === "rtl";
  const ids = idsOf(c.view.lists, list).filter((each) => each !== s.id);
  let index = 0;
  for (const id of ids) {
    const rect = args.droppableRects.get(id) ?? rectOf(entryOf(c, id)?.node);
    if (!rect) continue;
    const centre = horizontal
      ? rect.left + rect.width / 2
      : rect.top + rect.height / 2;
    const at = horizontal ? point.x : point.y;
    if (horizontal && rtl ? centre > at : centre < at) index += 1;
  }

  return index;
}

// One place per arrow, never into a refused place or a closed list; the copy follows.
function keyStep(
  c: Controller,
  event: KeyboardEvent,
  context: SensorContext,
): Coordinates | undefined {
  if (!ARROWS.has(event.code)) return undefined;
  event.preventDefault();
  const s = c.session;
  if (!s?.keyboard) return undefined;
  const next = c.view.multiple
    ? nextInLists(c, s, event.code as Arrow)
    : nextInList(c, s, event.code as Arrow, context);
  if (!next) {
    speakPlace(c, s, true);
    return undefined;
  }
  const view = c.view;
  s.place = next;
  s.overList = next.list;
  s.draft =
    view.multiple && next.list !== s.source && view.ranked(next.list)
      ? next
      : null;
  publish(c);
  speakPlace(c, s, false);

  return keyCoordinates(c, s, next, context);
}

function stepOf(c: Controller, s: Session, arrow: Arrow) {
  const orientation = c.view.orientation;
  const rtl = s.direction === "rtl";
  if (orientation === "vertical") {
    if (arrow === "ArrowDown") return 1;
    if (arrow === "ArrowUp") return -1;

    return 0;
  }
  if (arrow === "ArrowRight") return rtl ? -1 : 1;
  if (arrow === "ArrowLeft") return rtl ? 1 : -1;

  return 0;
}

function placeOpen(c: Controller, s: Session, at: Spot, spot: Spot) {
  return isOwn(c.view, at, spot) || allowed(c.view, s.id, at, spot);
}

function nextInList(
  c: Controller,
  s: Session,
  arrow: Arrow,
  context: SensorContext,
): Spot | null {
  const view = c.view;
  const at = locate(view.lists, s.id);
  const current = s.place ?? at;
  if (!at || !current) return null;
  const ids = idsOf(view.lists, at.list);
  if (
    view.orientation === "grid" &&
    (arrow === "ArrowUp" || arrow === "ArrowDown")
  )
    return gridRow(c, s, at, current.index, arrow === "ArrowDown", context);
  const step = stepOf(c, s, arrow);
  if (step === 0) return null;
  for (
    let index = current.index + step;
    index >= 0 && index < ids.length;
    index += step
  ) {
    const spot = { list: at.list, index };
    if (placeOpen(c, s, at, spot)) return spot;
  }

  return null;
}

// Up or Down in a grid: the open slot nearest across in the closest row that way.
function gridRow(
  c: Controller,
  s: Session,
  at: Spot,
  index: number,
  down: boolean,
  context: SensorContext,
): Spot | null {
  const ids = idsOf(c.view.lists, at.list);
  const rects = ids.map(
    (id) => context.droppableRects.get(id) ?? rectOf(entryOf(c, id)?.node),
  );
  const from = rects[index];
  if (!from) return null;
  const middle = from.left + from.width / 2;
  const slots = rects
    .map((rect, slot) => ({ rect, slot }))
    .filter(
      ({ rect }) =>
        !!rect &&
        (down
          ? rect.top + rect.height / 2 > from.bottom
          : rect.top + rect.height / 2 < from.top),
    )
    .sort((a, b) => {
      const rowA = Math.abs(a.rect!.top - from.top);
      const rowB = Math.abs(b.rect!.top - from.top);
      if (Math.abs(rowA - rowB) > from.height / 2) return rowA - rowB;

      return (
        Math.abs(a.rect!.left + a.rect!.width / 2 - middle) -
        Math.abs(b.rect!.left + b.rect!.width / 2 - middle)
      );
    });
  for (const { slot } of slots) {
    const spot = { list: at.list, index: slot };
    if (placeOpen(c, s, at, spot)) return spot;
  }

  return null;
}

// How many places a list offers the item: one without a rank or when empty, else each index.
function placesIn(c: Controller, s: Session, list: string) {
  const view = c.view;
  if (!view.ranked(list)) return 1;
  const ids = withDraft(view.lists, s.id, s.draft).get(list) ?? EMPTY_IDS;
  const holds = ids.includes(s.id);

  return holds ? ids.length : ids.length + 1;
}

function laneSpot(c: Controller, at: Spot, list: string): Spot {
  return list === at.list
    ? { list, index: at.index }
    : { list, index: idsOf(c.view.lists, list).length };
}

function nextInLists(c: Controller, s: Session, arrow: Arrow): Spot | null {
  const view = c.view;
  const at = locate(view.lists, s.id);
  const current = s.place ?? at;
  if (!at || !current) return null;
  const places = placesIn(c, s, current.list);
  const step = stepOf(c, s, arrow);
  const single = !view.ranked(current.list) || places === 1;
  if (!single && step !== 0) {
    for (
      let index = current.index + step;
      index >= 0 && index < places;
      index += step
    ) {
      const spot = { list: current.list, index };
      if (placeOpen(c, s, at, spot)) return spot;
    }

    return enterBeyond(c, s, at, current.list, arrow, undefined);
  }

  return enterBeyond(
    c,
    s,
    at,
    current.list,
    arrow,
    single ? undefined : current.index,
  );
}

// The nearest open list whose rect lies beyond the current one that way, entered at its first open
// place going forward, its last going back, the kept index across (index 0 from a single place).
function enterBeyond(
  c: Controller,
  s: Session,
  at: Spot,
  from: string,
  arrow: Arrow,
  keep: number | undefined,
): Spot | null {
  const view = c.view;
  const origin = listRect(c, from);
  if (!origin) return null;
  const beyond: { list: string; distance: number }[] = [];
  for (const list of view.lists.keys()) {
    if (list === from || isClosed(c, s, list) || !c.contents.has(list))
      continue;
    const rect = listRect(c, list);
    if (!rect) continue;
    const ahead =
      arrow === "ArrowDown"
        ? rect.top >= origin.bottom - 1
        : arrow === "ArrowUp"
          ? rect.bottom <= origin.top + 1
          : arrow === "ArrowRight"
            ? rect.left >= origin.right - 1
            : rect.right <= origin.left + 1;
    if (!ahead) continue;
    const dx = Math.max(0, rect.left - origin.right, origin.left - rect.right);
    const dy = Math.max(0, rect.top - origin.bottom, origin.top - rect.bottom);
    beyond.push({ list, distance: Math.hypot(dx, dy) });
  }
  beyond.sort((a, b) => a.distance - b.distance);
  const step = stepOf(c, s, arrow);
  for (const { list } of beyond) {
    if (!view.ranked(list)) return laneSpot(c, at, list);
    const places = placesIn(c, s, list);
    const first = step < 0 ? places - 1 : clamp(keep ?? 0, 0, places - 1);
    const direction = step < 0 ? -1 : 1;
    for (let index = first; index >= 0 && index < places; index += direction) {
      const spot = { list, index };
      if (placeOpen(c, s, at, spot)) return spot;
    }
    if (step === 0)
      for (let index = first - 1; index >= 0; index -= 1) {
        const spot = { list, index };
        if (placeOpen(c, s, at, spot)) return spot;
      }
  }

  return null;
}

// Where the copy goes for a key place: the target slot in the item's own list, else the current
// rect kept inside the list's content or beside its neighbour there.
function keyCoordinates(
  c: Controller,
  s: Session,
  spot: Spot,
  context: SensorContext,
): Coordinates | undefined {
  const view = c.view;
  const current = context.collisionRect;
  const at = locate(view.lists, s.id);
  if (!current || !at) return undefined;
  if (spot.list === at.list && view.ranked(spot.list)) {
    const over = idsOf(view.lists, spot.list)[spot.index];
    const rect =
      over === undefined
        ? null
        : (context.droppableRects.get(over) ?? rectOf(entryOf(c, over)?.node));
    if (!rect) return undefined;
    const after = spot.index > at.index;
    if (view.orientation === "grid") return { x: rect.left, y: rect.top };
    if (view.orientation === "vertical")
      return {
        x: rect.left,
        y: after ? rect.bottom - current.height : rect.top,
      };
    const endAligned = after !== (s.direction === "rtl");

    return {
      x: endAligned ? rect.right - current.width : rect.left,
      y: rect.top,
    };
  }
  const box =
    rectOf(c.contents.get(spot.list)) ?? listRect(c, spot.list) ?? current;
  let x = current.left;
  let y = current.top;
  if (view.ranked(spot.list)) {
    const others = idsOf(view.lists, spot.list).filter((each) => each !== s.id);
    const next = rectOf(entryOf(c, others[spot.index] ?? "")?.node);
    const last = rectOf(entryOf(c, others.at(-1) ?? "")?.node);
    const horizontal = view.orientation === "horizontal";
    const rtl = s.direction === "rtl";
    if (next) {
      x = horizontal ? (rtl ? next.right - current.width : next.left) : x;
      y = horizontal ? y : next.top;
    } else if (last) {
      x = horizontal ? (rtl ? last.left - current.width : last.right) : x;
      y = horizontal ? y : last.bottom;
    }
  }

  return {
    x: clamp(x, box.left, box.right - current.width),
    y: clamp(y, box.top, box.bottom - current.height),
  };
}

// The drop: nothing outside or on a closed list, a no-op on the own place, then the owner's rule.
function decideDrop(c: Controller) {
  const s = c.session;
  if (!s) return false;
  const view = c.view;
  const spot = s.place;
  const at = locate(view.lists, s.id);
  // Turned off mid-drag, the root or the item holds it, as canMove and move() do.
  if (view.disabled || registeredDisabled(c, s.id)) s.outcome = "cancelled";
  else if (
    !spot ||
    !at ||
    !view.lists.has(spot.list) ||
    isClosed(c, s, spot.list)
  )
    s.outcome = "cancelled";
  else if (isOwn(view, at, spot)) s.outcome = "cancelled";
  else if (!allowed(view, s.id, at, spot)) s.outcome = "rejected";
  else s.outcome = "commit";

  return s.outcome !== "commit";
}

function endDrag(c: Controller) {
  const s = c.session;
  if (!s) return;
  if (s.outcome === null) decideDrop(c);
  finish(c, s.outcome ?? "cancelled", s.keyboard ? "handle" : null);
}

// The engine's own cancel (a resize, a touch cancel) says cancelled; a refused drop keeps its words.
function cancelledByEngine(c: Controller) {
  const s = c.session;
  if (!s) return;
  finish(
    c,
    s.outcome ?? "cancelled",
    s.keyboard && s.outcome !== null ? "handle" : null,
  );
}

function cancel(c: Controller, focus: EndFocus) {
  if (!c.session) return;
  finish(c, "cancelled", focus);
  killSensor(c);
}

function finish(c: Controller, outcome: Outcome, focus: EndFocus) {
  const s = c.session;
  if (!s) return;
  c.session = null;
  unlisten(c);
  publish(c);
  const view = c.view;
  const at = locate(view.lists, s.id);
  const spot = s.place;
  if (!at) {
    announce(c, view.labels.cancelled(s.home));
    return;
  }
  if (
    outcome === "commit" &&
    spot &&
    !view.disabled &&
    !registeredDisabled(c, s.id)
  ) {
    commitMove(
      c,
      s.id,
      at,
      spot,
      s.keyboard ? "keyboard" : "drag",
      s.event,
      s.keyboard ? "handle" : focusPlan(c, s.id),
      s.from,
    );
    return;
  }
  if (outcome === "rejected" && spot)
    announce(
      c,
      view.labels.rejected({
        ...labelPlaceOf(view, s.id, at, spot),
        to: publicPlace(view, s.id, at, spot),
      }),
    );
  else announce(c, view.labels.cancelled(labelPlaceOf(view, s.id, at, at)));
  if (focus === "handle") requestFocus(c, s.id, true);
  else restoreFocus(c, s.id, focus ?? s.focus);
}

function commitMove(
  c: Controller,
  id: string,
  at: Spot,
  spot: Spot,
  reason: SortableChangeReason,
  event: Event | undefined,
  focus: PendingMove["focus"],
  from?: SortablePlace,
) {
  const view = currentView(c);
  const ranked = view.ranked(spot.list);
  const next = movedLists(view.lists, id, at, spot, ranked);
  const details: SortableChangeDetails = {
    reason,
    id,
    from: from ?? publicPlace(view, id, at, at),
    to: publicPlace(view, id, at, spot),
    event,
  };
  c.basis = next;
  queueMicrotask(() => {
    if (c.basis === next) c.basis = null;
  });
  c.pending = {
    id,
    spot,
    ranked,
    focus,
    reveal: reason !== "drag",
    input: c.inputs,
  };
  view.onCommit(next, details);
  c.bump();
}

function moveBySeam(
  c: Controller,
  id: string,
  to: SortableTarget,
  event?: Event,
): boolean {
  if (c.session) return false;
  const view = currentView(c);
  const verdict = judge(view, id, to, registeredDisabled(c, id));
  if (verdict.kind === "unknown-item") {
    report(c, `item:${id}`, `${view.name}: move() names no item "${id}"`);
    return false;
  }
  if (verdict.kind === "unknown-list") {
    report(
      c,
      `list:${verdict.list}`,
      `${view.name}: move() names no list "${verdict.list}"`,
    );
    return false;
  }
  const { at, spot } = verdict;
  if (verdict.kind === "noop") {
    announce(c, view.labels.cancelled(labelPlaceOf(view, id, at, at)));
    return false;
  }
  if (verdict.kind === "refused") {
    announce(
      c,
      view.labels.rejected({
        ...labelPlaceOf(view, id, at, spot),
        to: publicPlace(view, id, at, spot),
      }),
    );
    return false;
  }
  if (verdict.kind === "disabled") return false;
  commitMove(c, id, at, spot, "move", event, focusPlan(c, id));

  return true;
}

function canMoveBySeam(c: Controller, id: string, to: SortableTarget) {
  const view = currentView(c);
  const verdict = judge(view, id, to, registeredDisabled(c, id));
  if (verdict.kind === "unknown-item")
    report(c, `item:${id}`, `${view.name}: move() names no item "${id}"`);
  if (verdict.kind === "unknown-list")
    report(
      c,
      `list:${verdict.list}`,
      `${view.name}: move() names no list "${verdict.list}"`,
    );

  return verdict.kind === "ok";
}

function placeOf(c: Controller, id: string) {
  const view = currentView(c);
  const at = locate(view.lists, id);
  if (!at) return null;

  return {
    ...(view.multiple ? { list: at.list } : {}),
    index: at.index,
    count: idsOf(view.lists, at.list).length,
    ranked: view.ranked(at.list),
  };
}

function requestFocus(c: Controller, id: string, ended = false) {
  c.focusRequest = { id, input: c.inputs, ended };
  c.bump();
}

// A drag ending in a remount (a draft sent home) finds its focused control again.
function restoreFocus(c: Controller, id: string, plan: FocusPlan | null) {
  if (!plan) return;
  c.focusRequest = { id, input: c.inputs, plan, ended: true };
  c.bump();
}

function focusLost() {
  const active = document.activeElement;

  return !active || active === document.body;
}

function sameItem(node: Element, item: HTMLElement) {
  return node.closest("[data-slot=sortable-item]") === item;
}

function slotsIn(item: HTMLElement, slot: string) {
  return [...item.querySelectorAll("[data-slot]")].filter(
    (node) => node.getAttribute("data-slot") === slot && sameItem(node, item),
  );
}

// The popup's opener inside the item: open, and its popup holds focus (a Move menu).
function openerIn(item: HTMLElement, active: Element) {
  return (
    [...item.querySelectorAll('[aria-expanded="true"]')].find((node) => {
      const popup = node.getAttribute("aria-controls");
      const panel = popup ? document.getElementById(popup) : null;

      return !!panel && panel.contains(active);
    }) ?? null
  );
}

function planFor(item: HTMLElement, control: Element): FocusPlan {
  const slot = control.getAttribute("data-slot");

  return {
    element: control,
    slot,
    position: slot ? slotsIn(item, slot).indexOf(control) : -1,
  };
}

// Focus inside the moved item, or in the popup its opener controls, is found again after.
function focusPlan(c: Controller, id: string): FocusPlan | null {
  const item = entryOf(c, id)?.node;
  const active = document.activeElement;
  if (!item || !active) return null;
  const control =
    item.contains(active) && active !== item ? active : openerIn(item, active);

  return control ? planFor(item, control) : null;
}

// An exit inside the dragged item: the control it reached, or the one a press lands on, else the
// session's own; an exit elsewhere keeps no plan.
function exitPlan(
  c: Controller,
  s: Session,
  target: EventTarget | null,
  press: boolean,
) {
  const item = entryOf(c, s.id)?.node;
  if (!item || !(target instanceof Element) || !item.contains(target))
    return null;
  const control = press ? target.closest(FOCUSABLE) : target;

  return control && control !== item && item.contains(control)
    ? planFor(item, control)
    : s.focus;
}

function usable(node: Element | null | undefined): node is HTMLElement {
  return (
    node instanceof HTMLElement &&
    node.isConnected &&
    !node.hasAttribute("disabled") &&
    node.getAttribute("aria-disabled") !== "true"
  );
}

function focusNode(node: HTMLElement) {
  if (document.activeElement !== node) node.focus({ preventScroll: true });
}

// The kept control, its counterpart by slot and position, the nearest of that slot, the handle,
// then the item's first control; focus never falls to the body.
function applyPlan(c: Controller, id: string, plan: FocusPlan) {
  const entry = entryOf(c, id);
  const item = entry?.node;
  if (!item) return;
  if (
    usable(plan.element) &&
    item.contains(plan.element) &&
    document.activeElement === plan.element
  )
    return;
  const peers = plan.slot ? slotsIn(item, plan.slot) : [];
  const at = Math.min(Math.max(plan.position, 0), peers.length);
  const target =
    [peers[at], ...peers.slice(at + 1), ...peers.slice(0, at).reverse()].find(
      usable,
    ) ??
    (usable(entry.handle) ? entry.handle : null) ??
    [...item.querySelectorAll(FOCUSABLE)].find(usable) ??
    null;
  if (target) focusNode(target);
}

function focusItem(c: Controller, id: string) {
  const entry = entryOf(c, id);
  const target = usable(entry?.handle)
    ? entry?.handle
    : [...(entry?.node?.querySelectorAll(FOCUSABLE) ?? [])].find(usable);
  if (target) focusNode(target);
}

function reveal(c: Controller, id: string) {
  entryOf(c, id)?.node?.scrollIntoView?.({
    block: "nearest",
    inline: "nearest",
    behavior: "instant",
  });
}

// A ranked place past its list's last place, which only a value shrunk under the drag leaves.
function pastEnd(view: RootView, at: Spot, spot: Spot) {
  const count = idsOf(view.lists, spot.list).length;

  return (
    view.ranked(spot.list) &&
    spot.index > (spot.list === at.list ? count - 1 : count)
  );
}

// A value change leaving the place past its list's end, or taking an item out of that list
// so the place's neighbours change, cancels; an added item or a far removal keeps the drag.
function placeLost(view: RootView, s: Session) {
  const seen = s.seen;
  const spot = s.place;
  s.seen = view.lists;
  if (seen === view.lists || !spot || !view.ranked(spot.list)) return false;
  const at = locate(view.lists, s.id);
  const was = locate(seen, s.id);
  if (!at || !was) return false;
  if (pastEnd(view, at, spot)) return true;
  const ids = idsOf(view.lists, spot.list);
  const left = idsOf(seen, spot.list).some(
    (id) => id !== s.id && !ids.includes(id),
  );
  if (!left) return false;
  const then = publicPlace({ ...view, lists: seen }, s.id, was, spot);
  const now = publicPlace(view, s.id, at, spot);

  return then.before !== now.before || then.after !== now.after;
}

// "The value shows the move": the id at its index, or anywhere in a list with no rank.
function shows(
  lists: ReadonlyMap<string, readonly string[]>,
  move: PendingMove,
) {
  const ids = lists.get(move.spot.list);
  if (!ids) return false;

  return move.ranked ? ids[move.spot.index] === move.id : ids.includes(move.id);
}

// After every commit (drawn: its render drew a drag): a move the value shows is said and focused,
// waiting focus lands, a key drag's remounted handle takes focus back, the value is checked.
function settle(c: Controller, drawn: boolean) {
  const view = c.view;
  const move = c.pending;
  if (move && move.input !== c.inputs) c.pending = null;
  else if (move && shows(view.lists, move)) {
    c.pending = null;
    const at = locate(view.lists, move.id);
    const ids = idsOf(view.lists, move.spot.list);
    if (at) {
      const shown = { list: at.list, index: at.index };
      const place = publicPlace(view, move.id, shown, shown);
      announce(
        c,
        view.labels.moved({
          ...labelItemOf(view, move.id, at.list, move.ranked),
          position: at.index + 1,
          count: ids.length,
          ...neighbourLabels(view, place),
        }),
      );
    }
    if (move.focus === "handle") focusItem(c, move.id);
    else if (move.focus) applyPlan(c, move.id, move.focus);
    if (move.reveal) reveal(c, move.id);
  }
  const request = c.focusRequest;
  // A drag ended inside this commit (a layout effect's cancel) draws its card home in the next.
  const waits = !!request?.ended && drawn;
  if (request && request.input !== c.inputs) c.focusRequest = null;
  else if (request?.plan && !waits) {
    c.focusRequest = null;
    if (focusLost()) applyPlan(c, request.id, request.plan);
  } else if (request && !waits && entryOf(c, request.id)) {
    c.focusRequest = null;
    focusItem(c, request.id);
  }
  const s = c.session;
  if (s?.keyboard) {
    const handle = handleOf(c, s.id);
    if (handle && focusLost()) focusNode(handle);
  } else if (s?.focus && focusLost() && !s.focus.element.isConnected) {
    applyPlan(c, s.id, s.focus);
    s.focus = focusPlan(c, s.id) ?? s.focus;
  }
  if (s && !locate(view.lists, s.id)) cancel(c, null);
  else if (s?.place && !view.lists.has(s.place.list)) cancel(c, null);
  else if (s && placeLost(view, s)) cancel(c, null);
  if (c.checked !== view.lists) {
    c.checked = view.lists;
    const seen = new Set<string>();
    for (const ids of view.lists.values())
      for (const id of ids) {
        if (seen.has(id))
          report(
            c,
            `duplicate:${id}`,
            `${view.name}: two items share the value "${id}"`,
          );
        seen.add(id);
      }
  }
}

function enlistItem(c: Controller, id: string, entry: ItemEntry) {
  let entries = c.items.get(id);
  if (!entries) {
    entries = new Set();
    c.items.set(id, entries);
  }
  entries.add(entry);

  return () => {
    entries.delete(entry);
    if (entries.size > 0) return;
    c.items.delete(id);
    if (c.session?.id === id) queueMicrotask(() => itemLost(c, id));
  };
}

// The dragged item left without coming back in the same commit; a draft into a list that
// does not render it goes home and closes that list, any other loss cancels.
function itemLost(c: Controller, id: string) {
  const s = c.session;
  if (!s || s.id !== id || c.items.has(id)) return;
  if (s.draft) {
    s.gone.add(s.draft.list);
    s.draft = null;
    s.place = locate(c.view.lists, id);
    s.overList = s.place?.list ?? null;
    publish(c);
    return;
  }
  cancel(c, null);
}

function setEntryNode(entry: ItemEntry, node: HTMLElement | null) {
  setEntryRef(entry, "node", node);
}

function setEntryHandle(entry: ItemEntry, node: HTMLElement | null) {
  setEntryRef(entry, "handle", node);
}

// An inline ref detaches and reattaches its node in one commit, and React refocuses a moved
// handle in between: a node stays registered until a microtask finds it out of the document.
function setEntryRef(
  entry: ItemEntry,
  key: "node" | "handle",
  node: HTMLElement | null,
) {
  const was = entry[key];
  if (node || !was) {
    entry[key] = node;
    return;
  }
  queueMicrotask(() => {
    if (entry[key] === was && !was.isConnected) entry[key] = null;
  });
}

function setEntryDisabled(entry: ItemEntry, disabled: boolean) {
  entry.disabled = disabled;
}

// A list re-registered in the same commit (an inline ref) changes no state, so a reader of the
// drag state never re-renders into a new ref: the removal waits a microtask for it.
function enlistContent(c: Controller, list: string, node: HTMLElement) {
  c.contents.set(list, node);
  c.setContents((previous) =>
    previous.has(list) ? previous : new Set(previous).add(list),
  );

  return () => {
    if (c.contents.get(list) === node) dropContent(c, list);
  };
}

function dropContent(c: Controller, list: string) {
  c.contents.delete(list);
  queueMicrotask(() => {
    if (c.contents.has(list)) return;
    c.setContents((previous) => {
      if (!previous.has(list)) return previous;
      const next = new Set(previous);
      next.delete(list);

      return next;
    });
  });
}

function enlistLane(c: Controller, list: string, node: HTMLElement | null) {
  if (node) c.lanes.set(list, node);
  else c.lanes.delete(list);
}

function assignActions(
  ref: React.RefObject<SortableActions | null> | undefined,
  actions: SortableActions,
) {
  if (!ref) return undefined;
  ref.current = actions;

  return () => {
    if (ref.current === actions) ref.current = null;
  };
}

// The key a key drag still needs: the handle stops the card's own Space, Enter and arrows.
function holdDragKeys(c: Controller, id: string, event: React.KeyboardEvent) {
  const s = c.session;
  if (s?.keyboard && s.id === id && DRAG_KEYS.has(event.code))
    event.preventDefault();
}

const subscribeNothing = () => () => {};

function useMounted() {
  return React.useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
}

function subscribeMotion(onChange: () => void) {
  const query = window.matchMedia?.(REDUCED_MOTION);
  query?.addEventListener?.("change", onChange);

  return () => query?.removeEventListener?.("change", onChange);
}

function useReducedMotion() {
  return React.useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia?.(REDUCED_MOTION)?.matches ?? false,
    () => false,
  );
}

// mergeProps never merges refs, and Base UI's own ref merger is not public.
function useComposedRef<E>(
  first: React.Ref<E> | undefined,
  second: React.Ref<E> | undefined,
  third: React.Ref<E> | undefined,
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

function useRootContext(part: string) {
  const root = React.useContext(RootContext);
  const drag = React.useContext(DragContext);
  if (!root || !drag)
    throw new Error(
      `${part} must be used within a <Sortable /> or <SortableLists />`,
    );

  return { root, drag };
}

// One list as the root shows it: its items with the draft applied, its rank and drop state.
function listView(
  root: RootContextValue,
  drag: DragContextValue,
  list: string,
) {
  const ranked = root.view.ranked(list);
  const closed = drag.closed.has(list);
  const candidate = drag.candidate?.list === list;

  return {
    ids: drag.lists.get(list) ?? EMPTY_IDS,
    ranked,
    closed,
    target: drag.target === list,
    rejected: drag.refusedLists.has(list) || (candidate && drag.refused),
  };
}

type SortableRootProps = Omit<useRender.ComponentProps<"div">, "children"> & {
  lists: ReadonlyMap<string, readonly string[]>;
  getItem?: (id: string) => unknown;
  getItemLabel?: (id: string) => string;
  getListLabel?: (list: string) => string;
  isListRanked?: (list: string) => boolean;
  onCommit: (
    lists: ReadonlyMap<string, readonly string[]>,
    details: SortableChangeDetails,
  ) => void;
  orientation?: SortableOrientation;
  canMove?: (move: SortableMove<unknown>) => boolean;
  disabled?: boolean;
  labels?: Partial<SortableLabels>;
  actionsRef?: React.RefObject<SortableActions | null>;
  // multiple: places name their list, as in several lists; name: what misuse messages start with.
  multiple?: boolean;
  name?: string;
  children?: React.ReactNode;
};

const returnId = (id: string) => id;
const everyListRanked = () => true;
const noItem = () => undefined;

// The drag domain over one list or several: sensors, collisions, keys, words, focus and the
// commit path. Parts render their lists inside it; the engine's own nodes land in its element.
function SortableRoot({
  lists,
  getItem = noItem,
  getItemLabel = returnId,
  getListLabel = returnId,
  isListRanked = everyListRanked,
  onCommit,
  orientation = "vertical",
  canMove,
  disabled = false,
  labels: labelsProp,
  actionsRef,
  multiple = false,
  name = "Sortable",
  render,
  className,
  children,
  ref,
  ...props
}: SortableRootProps) {
  const [drag, setDrag] = React.useState<DragView>(IDLE);
  const [last, setLast] = React.useState<OverlaySnapshot | null>(null);
  const [message, setMessage] = React.useState<Message | null>(null);
  const [contents, setContents] =
    React.useState<ReadonlySet<string>>(EMPTY_SET);
  const [, setRevision] = React.useState(0);
  const [c] = React.useState(() =>
    createController({
      setDrag,
      setLast,
      setMessage,
      setContents,
      bump: () => setRevision((n) => n + 1),
    }),
  );
  const dndId = React.useId();
  const instructionsId = React.useId();
  const reducedMotion = useReducedMotion();
  const sensors = useSensors(
    useSensor(SortableMouseSensor, c.sensors.mouse),
    useSensor(SortableTouchSensor, c.sensors.touch),
    useSensor(SortableKeyboardSensor, c.sensors.keyboard),
  );

  // Per key, so a wrapper forwarding an unset word keeps the default.
  const labels = React.useMemo<SortableLabels>(
    () => ({
      instructions: labelsProp?.instructions ?? SORTABLE_LABELS.instructions,
      empty: labelsProp?.empty ?? SORTABLE_LABELS.empty,
      roleDescription:
        labelsProp?.roleDescription ?? SORTABLE_LABELS.roleDescription,
      handle: labelsProp?.handle ?? SORTABLE_LABELS.handle,
      pickedUp: labelsProp?.pickedUp ?? SORTABLE_LABELS.pickedUp,
      over: labelsProp?.over ?? SORTABLE_LABELS.over,
      moved: labelsProp?.moved ?? SORTABLE_LABELS.moved,
      cancelled: labelsProp?.cancelled ?? SORTABLE_LABELS.cancelled,
      rejected: labelsProp?.rejected ?? SORTABLE_LABELS.rejected,
    }),
    [
      labelsProp?.instructions,
      labelsProp?.empty,
      labelsProp?.roleDescription,
      labelsProp?.handle,
      labelsProp?.pickedUp,
      labelsProp?.over,
      labelsProp?.moved,
      labelsProp?.cancelled,
      labelsProp?.rejected,
    ],
  );

  const view = React.useMemo<RootView>(
    () => ({
      lists,
      getItem,
      itemLabel: getItemLabel,
      listLabel: getListLabel,
      ranked: multiple ? isListRanked : everyListRanked,
      canMove,
      onCommit,
      orientation,
      disabled,
      multiple,
      name,
      labels,
    }),
    [
      lists,
      getItem,
      getItemLabel,
      getListLabel,
      isListRanked,
      canMove,
      onCommit,
      orientation,
      disabled,
      multiple,
      name,
      labels,
    ],
  );

  // Recomputed whenever the value or the rules change during a drag.
  const derived = React.useMemo(() => {
    const at = drag.active === null ? null : locate(view.lists, drag.active);
    if (drag.active === null || !at)
      return {
        refusedLists: EMPTY_SET,
        closed: EMPTY_SET,
        lists: view.lists,
        candidate: null,
        refused: false,
        target: null,
      };
    const refusedLists = refusingLists(view, drag.active, at);
    const closed = new Set([...refusedLists, ...drag.gone]);
    if (view.multiple)
      for (const list of view.lists.keys())
        if (!contents.has(list)) closed.add(list);
    closed.delete(at.list);
    const draft =
      drag.draft &&
      !closed.has(drag.draft.list) &&
      view.ranked(drag.draft.list) &&
      view.lists.has(drag.draft.list)
        ? drag.draft
        : null;
    const place =
      drag.place &&
      view.lists.has(drag.place.list) &&
      !closed.has(drag.place.list)
        ? drag.place
        : null;
    const own = !!place && isOwn(view, at, place);
    const refused = !!place && !own && !allowed(view, drag.active, at, place);
    const homeLane = own && !view.ranked(at.list);

    return {
      refusedLists,
      closed,
      lists: withDraft(view.lists, drag.active, draft),
      candidate: place,
      refused,
      target: place && !refused && !homeLane ? place.list : null,
    };
  }, [view, drag, contents]);

  const state = React.useMemo<SortableState>(() => {
    const at = drag.active === null ? null : locate(view.lists, drag.active);
    const candidate =
      derived.candidate && at && drag.active !== null
        ? publicPlace(view, drag.active, at, derived.candidate)
        : null;

    return {
      active: drag.active,
      candidate,
      refused: derived.refused,
      keyboard: drag.keyboard,
      ...(view.multiple ? { overList: drag.overList } : {}),
    };
  }, [view, drag, derived]);

  const rootContext = React.useMemo<RootContextValue>(
    () => ({
      c,
      view,
      actions: c.actions,
      instructionsId,
      reducedMotion,
      modifiers: multiple ? undefined : AXIS[orientation],
    }),
    [c, view, instructionsId, reducedMotion, multiple, orientation],
  );

  const dragContext = React.useMemo<DragContextValue>(
    () => ({ drag, last, ...derived, state }),
    [drag, last, derived, state],
  );

  React.useLayoutEffect(() => mount(c), [c]);
  React.useLayoutEffect(
    () => assignActions(actionsRef, c.actions),
    [c, actionsRef],
  );
  React.useLayoutEffect(() => {
    syncView(c, view, derived.closed, message?.key ?? null);
    settle(c, drag.active !== null);
  });

  return useRender({
    defaultTagName: "div",
    render,
    ref: [c.rootRef, ref ?? null],
    props: mergeProps<"div">(
      {
        "data-orientation": orientation,
        "data-dragging": drag.active !== null || undefined,
        "data-disabled": disabled || undefined,
        className,
        children: (
          <RootContext.Provider value={rootContext}>
            <DragContext.Provider value={dragContext}>
              <DndContext
                id={dndId}
                sensors={sensors}
                collisionDetection={c.engine.collision}
                measuring={multiple ? MEASURE_ALWAYS : MEASURE_WHILE_DRAGGING}
                modifiers={rootContext.modifiers}
                autoScroll={AUTO_SCROLL}
                accessibility={ACCESSIBILITY}
                cancelDrop={c.engine.cancelDrop}
                onDragStart={c.engine.onDragStart}
                onDragMove={c.engine.onDragMove}
                onDragOver={c.engine.onDragMove}
                onDragEnd={c.engine.onDragEnd}
                onDragCancel={c.engine.onDragCancel}
              >
                {children}
                <DragWatch c={c} />
              </DndContext>
              <div id={instructionsId} data-slot="sortable-instructions" hidden>
                {labels.instructions}
              </div>
              <div
                data-slot="sortable-announcer"
                role="status"
                aria-live="polite"
                className="sr-only"
              >
                {message ? <span key={message.key}>{message.text}</span> : null}
              </div>
            </DragContext.Provider>
          </RootContext.Provider>
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

function engineIdle(c: Controller) {
  if (c.session) finish(c, "cancelled", null);
}

// A drag the engine ended without telling (a cancel before its first measure) ends here too.
function DragWatch({ c }: { c: Controller }) {
  const { active } = useDndContext();
  const idle = active === null;
  React.useLayoutEffect(() => {
    if (idle) engineIdle(c);
  }, [c, idle]);

  return null;
}

interface SortableListScopeProps {
  list: string;
  children?: React.ReactNode;
}

// One list's engine context over its draft-aware items, with no element of its own.
function SortableListScope({ list, children }: SortableListScopeProps) {
  const { root, drag } = useRootContext("SortableListScope");
  const sortableId = React.useId();
  const { ids, ranked, closed, rejected } = listView(root, drag, list);
  const contentRef = useContentRef(root.c, list);
  const suppress = !ranked || rejected;
  const strategy = suppress ? NO_STRATEGY : STRATEGIES[root.view.orientation];
  const scope = React.useMemo<ListScopeValue>(
    () => ({ list, ids, ranked, rejected, contentRef }),
    [list, ids, ranked, rejected, contentRef],
  );

  return (
    <SortableContext
      id={sortableId}
      items={ids as string[]}
      strategy={strategy}
      disabled={ranked && !closed ? LIST_OPEN : LIST_SHUT}
    >
      <ListScopeContext.Provider value={scope}>
        {children}
      </ListScopeContext.Provider>
    </SortableContext>
  );
}

// A wrapper that drops the returned cleanup calls the ref with null instead.
function useContentRef(c: Controller, list: string) {
  return React.useCallback(
    (node: HTMLElement | null) =>
      node ? enlistContent(c, list, node) : dropContent(c, list),
    [c, list],
  );
}

interface SortableListState {
  list: string;
  ids: readonly string[];
  ranked: boolean;
  closed: boolean;
  dropTarget: boolean;
  dropRejected: boolean;
  orientation: SortableOrientation;
  setDroppableRef: (node: HTMLElement | null) => void;
  contentRef: (node: HTMLElement | null) => void;
}

// A list of several, for parts: its droppable area, draft-aware ids, rank and drop state.
function useSortableList(list: string): SortableListState {
  const { root, drag } = useRootContext("useSortableList");
  const { c } = root;
  const { ids, ranked, closed, target, rejected } = listView(root, drag, list);
  const { setNodeRef } = useDroppable({
    id: laneIdOf(c, list),
    disabled: closed,
  });
  const laneRef = React.useCallback(
    (node: HTMLElement | null) => enlistLane(c, list, node),
    [c, list],
  );
  const setDroppableRef = useComposedRef(setNodeRef, laneRef, undefined);
  const contentRef = useContentRef(c, list);

  return {
    list,
    ids,
    ranked,
    closed,
    dropTarget: target,
    dropRejected: rejected && !target,
    orientation: root.view.orientation,
    setDroppableRef,
    contentRef,
  };
}

type SortableValueProps<T> =
  { value: T[]; defaultValue?: never } | { defaultValue?: T[]; value?: never };

// Optional for strings and { id: string } objects, required for any other item.
type SortableItemValueProps<T> = [T] extends [string | { id: string }]
  ? unknown
  : { getItemValue: (item: T) => string };

type SortableProps<T = string> = Omit<
  useRender.ComponentProps<"div">,
  "defaultValue" | "children"
> &
  SortableValueProps<T> &
  SortableItemValueProps<T> & {
    onValueChange?: (value: T[], details: SortableChangeDetails) => void;
    getItemValue?: (item: T) => string;
    getItemLabel?: (item: T) => string;
    orientation?: SortableOrientation;
    canMove?: (move: SortableMove<T>) => boolean;
    disabled?: boolean;
    labels?: Partial<SortableLabels>;
    actionsRef?: React.RefObject<SortableActions | null>;
    children?: React.ReactNode;
  };

const CORE_LIST = "sortable";
const NO_ITEMS: readonly never[] = [];

function defaultItemValue(item: unknown) {
  if (typeof item === "string") return item;
  if (typeof item === "object" && item !== null) {
    const { id } = item as { id?: unknown };
    if (typeof id === "string") return id;
  }

  return undefined;
}

function reportOnce(reported: Set<string>, key: string, text: string) {
  if (reported.has(key)) return;
  reported.add(key);
  console.error(text);
}

// One sortable list: the owner holds the order, every move reported once with its details.
function Sortable<T = string>({
  value: valueProp,
  defaultValue,
  onValueChange,
  getItemValue,
  getItemLabel,
  orientation = "vertical",
  canMove,
  disabled = false,
  labels,
  actionsRef,
  className,
  children,
  ...props
}: SortableProps<T>) {
  const [controlled] = React.useState(valueProp !== undefined);
  const [inner, setInner] = React.useState<readonly T[]>(
    defaultValue ?? NO_ITEMS,
  );
  const [reported] = React.useState(() => new Set<string>());
  const items = controlled ? (valueProp ?? inner) : inner;
  const switched = controlled !== (valueProp !== undefined);

  const resolved = items.map((item, index) => {
    const id = getItemValue ? getItemValue(item) : defaultItemValue(item);

    return id ?? String(index);
  });
  const missing =
    !getItemValue && items.some((item) => defaultItemValue(item) === undefined);
  const key = JSON.stringify(resolved);
  const ids = React.useMemo(() => JSON.parse(key) as string[], [key]);
  const lists = React.useMemo(() => new Map([[CORE_LIST, ids]]), [ids]);
  const byId = React.useMemo(() => {
    const map = new Map<string, T>();
    items.forEach((item, index) => map.set(ids[index] ?? "", item));

    return map;
  }, [items, ids]);

  React.useEffect(() => {
    if (switched)
      reportOnce(
        reported,
        "mode",
        `Sortable: a list changed from ${controlled ? "controlled to uncontrolled" : "uncontrolled to controlled"}. Its first render decides, as in Base UI: a value other than undefined makes it controlled for good.`,
      );
    if (missing)
      reportOnce(
        reported,
        "value",
        "Sortable: getItemValue is needed for items that are not strings or { id } objects",
      );
  }, [reported, switched, controlled, missing]);

  const getItem = React.useCallback((id: string) => byId.get(id), [byId]);
  const itemLabel = React.useCallback(
    (id: string) => {
      const item = byId.get(id);

      return getItemLabel && item !== undefined ? getItemLabel(item) : id;
    },
    [byId, getItemLabel],
  );
  const commit = React.useCallback(
    (
      next: ReadonlyMap<string, readonly string[]>,
      details: SortableChangeDetails,
    ) => {
      const order = (next.get(CORE_LIST) ?? EMPTY_IDS).flatMap((id) =>
        byId.has(id) ? [byId.get(id) as T] : [],
      );
      if (!controlled) setInner(order);
      onValueChange?.(order, details);
    },
    [byId, controlled, onValueChange],
  );

  return (
    <SortableRoot
      data-slot="sortable"
      lists={lists}
      getItem={getItem}
      getItemLabel={itemLabel}
      onCommit={commit}
      orientation={orientation}
      canMove={canMove as SortableRootProps["canMove"]}
      disabled={disabled}
      labels={labels}
      actionsRef={actionsRef}
      className={className}
      {...props}
    >
      <SortableListScope list={CORE_LIST}>{children}</SortableListScope>
    </SortableRoot>
  );
}

type SortableContentProps = useRender.ComponentProps<"div">;

// The list element of a Sortable: role list, named by its heading, swappable through render.
function SortableContent({
  render,
  className,
  ref,
  ...props
}: SortableContentProps) {
  const root = React.useContext(RootContext);
  const scope = React.useContext(ListScopeContext);
  if (!root || !scope)
    throw new Error("SortableContent must be used within a <Sortable />");

  return useRender({
    defaultTagName: "div",
    render,
    ref: [scope.contentRef, ref ?? null],
    props: mergeProps<"div">(
      {
        role: "list",
        "data-slot": "sortable-content",
        "data-orientation": scope.ranked ? root.view.orientation : undefined,
        "data-drop-rejected": scope.rejected || undefined,
        className: cn(sortableContentVariants(), className),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

type SortableItemProps = useRender.ComponentProps<"div"> & {
  value: string;
  disabled?: boolean;
  dragArea?: "handle" | "item";
};

// One item, its id its value; inside SortableOverlay it draws the copy without registering.
function SortableItem({
  value,
  disabled,
  className,
  ...props
}: SortableItemProps) {
  const overlay = React.useContext(OverlayContext);

  return overlay ? (
    <SortableItemCopy snapshot={overlay} className={className} {...props} />
  ) : (
    <SortableItemLive
      value={value}
      disabled={disabled}
      className={className}
      {...props}
    />
  );
}

const SLIDE_EASING = SLIDE.easing;

// The duration of the engine's transition string; 0 where it snaps after an index change.
function slideDuration(transition: string | undefined) {
  const match = /(\d+)ms/.exec(transition ?? "");

  return match ? Number(match[1]) : 0;
}

// Items slide through the Web Animations API, so a composed stock Item keeps its own transitions.
function useSlide(
  node: React.RefObject<HTMLElement | null>,
  transform: string | undefined,
  transition: string | undefined,
  reducedMotion: boolean,
) {
  const previous = React.useRef(transform);
  const running = React.useRef<Animation | null>(null);

  React.useLayoutEffect(() => {
    const from = previous.current;
    previous.current = transform;
    const element = node.current;
    const duration = slideDuration(transition);
    if (!element || from === transform) return;
    running.current?.cancel();
    running.current = null;
    if (
      duration === 0 ||
      reducedMotion ||
      typeof element.animate !== "function"
    )
      return;

    running.current = element.animate(
      [{ transform: from ?? "none" }, { transform: transform ?? "none" }],
      { duration, easing: SLIDE_EASING },
    );
  }, [node, transform, transition, reducedMotion]);
}

// A press inside a whole-item drag area drags unless it lands on a control other than the item's
// own handle, or comes from a popup portalled out of the item.
function pressDrags(event: React.SyntheticEvent<HTMLElement>) {
  const item = event.currentTarget;
  const target = event.target;
  if (!(target instanceof Element) || !item.contains(target)) return false;
  const control = target.closest(INTERACTIVE);
  if (!control || control === item || !item.contains(control)) return true;

  return (
    control.getAttribute("data-slot") === "sortable-item-handle" &&
    sameItem(control, item)
  );
}

function createEntry(): ItemEntry {
  return { node: null, handle: null, disabled: false };
}

function SortableItemLive({
  value,
  disabled = false,
  dragArea = "handle",
  render,
  className,
  ref,
  ...props
}: SortableItemProps) {
  const { root } = useRootContext("SortableItem");
  const scope = React.useContext(ListScopeContext);
  if (!scope)
    throw new Error("SortableItem must be used within a <SortableContent />");
  const { c, view, actions, reducedMotion } = root;
  const off = disabled || view.disabled;
  const [entry] = React.useState(createEntry);
  const {
    setNodeRef,
    setActivatorNodeRef,
    listeners,
    node,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: value,
    disabled: off ? DRAG_OFF : undefined,
    transition: reducedMotion ? null : SLIDE,
  });
  const moved = CSS.Translate.toString(transform);
  useSlide(node, moved, isDragging ? undefined : transition, reducedMotion);

  React.useLayoutEffect(() => enlistItem(c, value, entry), [c, value, entry]);
  React.useLayoutEffect(() => setEntryDisabled(entry, off), [entry, off]);
  const nodeRef = React.useCallback(
    (element: HTMLElement | null) => setEntryNode(entry, element),
    [entry],
  );

  const index = scope.ids.indexOf(value);
  const count = scope.ids.length;
  const context = React.useMemo<ItemContextValue>(
    () => ({
      live: true,
      state: {
        value,
        index,
        count,
        ...(view.multiple ? { list: scope.list } : {}),
        ranked: scope.ranked,
        disabled: off,
        dragging: isDragging,
        canMove: (to) => judge(view, value, to, off).kind === "ok",
        move: (to, event) => actions.move(value, to, event),
      },
      labelItem: labelItemOf(view, value, scope.list, scope.ranked),
      dragArea,
      listeners: listeners as SyntheticListeners | undefined,
      setActivatorNodeRef,
      entry,
    }),
    [
      value,
      index,
      count,
      view,
      scope.list,
      scope.ranked,
      off,
      isDragging,
      actions,
      dragArea,
      listeners,
      setActivatorNodeRef,
      entry,
    ],
  );
  const engine = listeners as SyntheticListeners | undefined;
  const press =
    dragArea === "item" && engine
      ? {
          onMouseDown: (event: React.MouseEvent<HTMLElement>) => {
            if (pressDrags(event)) engine.onMouseDown?.(event);
          },
          onTouchStart: (event: React.TouchEvent<HTMLElement>) => {
            if (pressDrags(event)) engine.onTouchStart?.(event);
          },
        }
      : undefined;

  const element = useRender({
    defaultTagName: "div",
    render,
    ref: [setNodeRef, nodeRef, ref ?? null],
    props: mergeProps<"div">(
      {
        role: "listitem",
        "data-slot": "sortable-item",
        "data-dragging": isDragging || undefined,
        "data-disabled": off || undefined,
        "data-drag-area": dragArea,
        style: { "--sortable-transform": moved } as React.CSSProperties,
        className: cn(sortableItemVariants(), className),
      } as React.ComponentProps<"div">,
      press as React.ComponentProps<"div"> | undefined,
      props,
    ),
  });

  return <ItemContext.Provider value={context}>{element}</ItemContext.Provider>;
}

function SortableItemCopy({
  snapshot,
  dragArea = "handle",
  render,
  className,
  ...props
}: Omit<SortableItemProps, "value" | "disabled"> & {
  snapshot: OverlaySnapshot;
}) {
  const context = React.useMemo<ItemContextValue>(
    () => ({
      live: false,
      state: snapshot.state,
      labelItem: snapshot.labelItem,
      dragArea,
      listeners: undefined,
      setActivatorNodeRef: undefined,
      entry: null,
    }),
    [snapshot, dragArea],
  );
  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        role: "listitem",
        "data-slot": "sortable-item",
        "data-drag-area": dragArea,
        className: cn(sortableItemVariants({ copy: true }), className),
      } as React.ComponentProps<"div">,
      props,
    ),
  });

  return <ItemContext.Provider value={context}>{element}</ItemContext.Provider>;
}

type SortableItemHandleProps = Omit<
  React.ComponentProps<typeof Button>,
  "nativeButton"
>;

// Not named GripVerticalIcon: the CLI imports an icon of that name into this file.
function Grip() {
  return (
    <IconPlaceholder
      lucide="GripVerticalIcon"
      hugeicons="DragDropVerticalIcon"
      phosphor="DotsSixVerticalIcon"
      tabler="IconGripVertical"
      remixicon="RiDraggable"
    />
  );
}

// The item's drag handle on the stock ghost Button: named per item, described by the instructions.
function SortableItemHandle({
  disabled,
  className,
  ...props
}: SortableItemHandleProps) {
  const item = React.useContext(ItemContext);
  if (!item)
    throw new Error(
      "SortableItemHandle must be used within a <SortableItem />",
    );

  return item.live ? (
    <SortableItemHandleLive
      item={item}
      disabled={disabled}
      className={className}
      {...props}
    />
  ) : (
    <SortableItemHandleCopy item={item} className={className} {...props} />
  );
}

function SortableItemHandleLive({
  item,
  className,
  disabled,
  children,
  "aria-describedby": describedBy,
  ref,
  ...props
}: SortableItemHandleProps & { item: ItemContextValue }) {
  const { root } = useRootContext("SortableItemHandle");
  const { c, view, instructionsId } = root;
  const [focused, setFocused] = React.useState(false);
  const off = item.state.disabled || !!disabled;
  const entry = item.entry;
  const handleRef = React.useCallback(
    (node: HTMLElement | null) => {
      if (entry) setEntryHandle(entry, node);
    },
    [entry],
  );
  const composedRef = useComposedRef<HTMLElement>(
    item.setActivatorNodeRef,
    handleRef,
    ref as React.Ref<HTMLElement> | undefined,
  );
  const value = item.state.value;
  const engine =
    off || !item.listeners
      ? undefined
      : item.dragArea === "handle"
        ? item.listeners
        : { onKeyDown: item.listeners.onKeyDown };
  const own = {
    onKeyDown: (event: React.KeyboardEvent) => holdDragKeys(c, value, event),
    onClick: (event: React.MouseEvent) => event.stopPropagation(),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };
  const described = [instructionsId, describedBy].filter(Boolean).join(" ");

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      data-slot="sortable-item-handle"
      // The stock Button's focus is a shadow ring and a border colour, both gone in forced colours.
      className={cn(
        "cursor-grab touch-none text-muted-foreground data-dragging:cursor-grabbing forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-solid",
        className,
      )}
      {...mergeProps<typeof Button>(
        engine as React.ComponentProps<typeof Button> | undefined,
        own as React.ComponentProps<typeof Button>,
        props,
      )}
      data-dragging={item.state.dragging || undefined}
      aria-roledescription={view.labels.roleDescription(item.labelItem)}
      aria-pressed={item.state.dragging || undefined}
      aria-describedby={described}
      disabled={off}
      focusableWhenDisabled={off && focused}
      ref={composedRef}
    >
      {children ?? <Grip />}
      {props["aria-label"] === undefined ? (
        <span className="sr-only">{view.labels.handle(item.labelItem)}</span>
      ) : null}
    </Button>
  );
}

function SortableItemHandleCopy({
  item,
  className,
  children,
  ...props
}: Omit<SortableItemHandleProps, "disabled"> & { item: ItemContextValue }) {
  const { root } = useRootContext("SortableItemHandle");

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      data-slot="sortable-item-handle"
      className={cn(
        "cursor-grab touch-none text-muted-foreground data-dragging:cursor-grabbing forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-solid",
        className,
      )}
      {...props}
      tabIndex={-1}
    >
      {children ?? <Grip />}
      {props["aria-label"] === undefined ? (
        <span className="sr-only">
          {root.view.labels.handle(item.labelItem)}
        </span>
      ) : null}
    </Button>
  );
}

type SortableOverlayProps<T = unknown> = Omit<
  React.ComponentProps<"div">,
  "children"
> & {
  container?: Element | null;
  children: (active: { value: string; item: T }) => React.ReactNode;
};

// The floating copy, portalled and inert; mounted from the first drag on, so the drop animates.
function SortableOverlay<T = unknown>({
  container,
  children,
  className,
  ...props
}: SortableOverlayProps<T>) {
  const { root, drag } = useRootContext("SortableOverlay");
  useSortableState();
  const mounted = useMounted();
  const last = drag.last;
  if (!mounted || !last) return null;

  return createPortal(
    <div
      data-slot="sortable-overlay"
      aria-hidden
      inert
      dir={last.direction}
      className={cn(className)}
      {...props}
    >
      <DragOverlay
        dropAnimation={root.reducedMotion ? null : undefined}
        transition={root.reducedMotion ? NO_TRANSITION : undefined}
        modifiers={root.modifiers}
      >
        <OverlayContext.Provider value={last}>
          {children({ value: last.value, item: last.item as T })}
        </OverlayContext.Provider>
      </DragOverlay>
    </div>,
    container ?? document.body,
  );
}

function useSortableItem(): SortableItemState {
  const item = React.useContext(ItemContext);
  const overlay = React.useContext(OverlayContext);
  if (item) return item.state;
  if (overlay) return overlay.state;
  throw new Error("useSortableItem must be used within a <SortableItem />");
}

function useSortableActions(): SortableActions {
  const root = React.useContext(RootContext);
  if (!root)
    throw new Error(
      "useSortableActions must be used within a <Sortable /> or <SortableLists />",
    );

  return root.actions;
}

function useSortableState(): SortableState {
  const drag = React.useContext(DragContext);
  if (!drag)
    throw new Error(
      "useSortableState must be used within a <Sortable /> or <SortableLists />",
    );

  return drag.state;
}

export {
  Sortable,
  SortableContent,
  SortableItem,
  SortableItemHandle,
  SortableOverlay,
  SortableRoot,
  SortableListScope,
  useSortableItem,
  useSortableActions,
  useSortableState,
  useSortableList,
  SORTABLE_LABELS,
};
export type {
  SortableProps,
  SortableContentProps,
  SortableItemProps,
  SortableItemHandleProps,
  SortableOverlayProps,
  SortableRootProps,
  SortableListScopeProps,
  SortableListState,
  SortableItemState,
  SortableOrientation,
  SortableChangeReason,
  SortableTarget,
  SortablePlace,
  SortableMove,
  SortableChangeDetails,
  SortableActions,
  SortableState,
  SortableLabels,
  SortableLabelItem,
  SortableLabelPlace,
};
