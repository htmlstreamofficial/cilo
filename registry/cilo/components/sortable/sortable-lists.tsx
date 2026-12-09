"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";
import {
  SORTABLE_LABELS,
  SortableListScope,
  SortableRoot,
  useSortableList,
  type SortableActions,
  type SortableChangeDetails,
  type SortableLabels,
  type SortableMove,
  type SortableOrientation,
  type SortablePlace,
  type SortableRootProps,
} from "@/components/ui/cilo/sortable/sortable";

// Every place in several lists names its list, typed by the value's keys.
type SortableListsPlace<L extends string = string> = SortablePlace & {
  list: L;
};

interface SortableListsMove<
  T,
  L extends string = string,
> extends SortableMove<T> {
  from: SortableListsPlace<L>;
  to: SortableListsPlace<L>;
}

interface SortableListsChangeDetails<
  L extends string = string,
> extends SortableChangeDetails {
  from: SortableListsPlace<L>;
  to: SortableListsPlace<L>;
}

type SortableListsValueProps<T, L extends string> =
  | { value: Record<L, T[]>; defaultValue?: never }
  | { defaultValue?: Record<L, T[]>; value?: never };

// Optional for strings and { id: string } objects, required for any other item.
type SortableListsItemValueProps<T> = [T] extends [string | { id: string }]
  ? unknown
  : { getItemValue: (item: T) => string };

type SortableListsProps<T = string, L extends string = string> = Omit<
  useRender.ComponentProps<"div">,
  "defaultValue" | "children"
> &
  SortableListsValueProps<T, L> &
  SortableListsItemValueProps<T> & {
    onValueChange?: (
      value: Record<L, T[]>,
      details: SortableListsChangeDetails<L>,
    ) => void;
    getItemValue?: (item: T) => string;
    getItemLabel?: (item: T) => string;
    getListLabel?: (list: L) => string;
    isListRanked?: (list: L) => boolean;
    orientation?: Exclude<SortableOrientation, "grid">;
    canMove?: (move: SortableListsMove<T, L>) => boolean;
    disabled?: boolean;
    labels?: Partial<SortableLabels>;
    actionsRef?: React.RefObject<SortableActions | null>;
    children?: React.ReactNode;
  };

type SortableListProps = useRender.ComponentProps<"div"> & { value: string };

type SortableListContentProps<T = unknown> = Omit<
  useRender.ComponentProps<"div">,
  "children"
> & {
  children: (item: T, index: number) => React.ReactNode;
};

type SortableListEmptyProps = React.ComponentProps<"div">;

interface ListsContextValue {
  items: ReadonlyMap<string, unknown>;
  empty: string;
}

interface LaneContextValue extends ListsContextValue {
  list: string;
  ids: readonly string[];
  ranked: boolean;
  orientation: SortableOrientation;
  contentRef: (node: HTMLElement | null) => void;
}

const ListsContext = React.createContext<ListsContextValue | null>(null);
const LaneContext = React.createContext<LaneContextValue | null>(null);

const NO_LISTS = {};
const NO_ITEMS: readonly never[] = [];

// A lane keeps a drop area when empty; its target and refused outlines are two shapes, never both.
const sortableListVariants = cva(
  "min-h-16 data-drop-rejected:outline-2 data-drop-rejected:outline-dashed data-drop-rejected:outline-destructive data-drop-target:outline-2 data-drop-target:outline-solid data-drop-target:outline-primary",
);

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

function sameIds(a: readonly string[], b: readonly string[]) {
  return a.length === b.length && a.every((id, index) => id === b[index]);
}

// Several lists held as one value keyed by list id; one move reports both lists it changed.
function SortableLists<T = string, L extends string = string>({
  value: valueProp,
  defaultValue,
  onValueChange,
  getItemValue,
  getItemLabel,
  getListLabel,
  isListRanked,
  orientation = "vertical",
  canMove,
  disabled = false,
  labels,
  actionsRef,
  className,
  children,
  ...props
}: SortableListsProps<T, L>) {
  const [controlled] = React.useState(valueProp !== undefined);
  const [inner, setInner] = React.useState<Record<L, T[]>>(
    () => defaultValue ?? (NO_LISTS as Record<L, T[]>),
  );
  const [reported] = React.useState(() => new Set<string>());
  const value: Record<string, T[]> = controlled ? (valueProp ?? inner) : inner;
  const switched = controlled !== (valueProp !== undefined);

  // The keys say which lists exist, never their order: words and moves name a list by its key.
  const held = Object.keys(value).map(
    (list) => [list, value[list] ?? NO_ITEMS] as const,
  );
  const resolved = held.map(([list, items]) => [
    list,
    items.map(
      (item, index) =>
        (getItemValue ? getItemValue(item) : defaultItemValue(item)) ??
        `${list}-${index}`,
    ),
  ]);
  const missing =
    !getItemValue &&
    held.some(([, items]) =>
      items.some((item) => defaultItemValue(item) === undefined),
    );
  const key = JSON.stringify(resolved);
  const lists = React.useMemo(
    () => new Map(JSON.parse(key) as [string, string[]][]),
    [key],
  );
  const byId = React.useMemo(() => {
    const map = new Map<string, T>();
    for (const [list, ids] of lists) {
      const items = Object.hasOwn(value, list) ? (value[list] ?? NO_ITEMS) : [];
      items.forEach((item, index) => map.set(ids[index] ?? "", item));
    }

    return map;
  }, [lists, value]);

  React.useEffect(() => {
    if (switched)
      reportOnce(
        reported,
        "mode",
        `SortableLists: the lists changed from ${controlled ? "controlled to uncontrolled" : "uncontrolled to controlled"}. Their first render decides, as in Base UI: a value other than undefined makes them controlled for good.`,
      );
    if (missing)
      reportOnce(
        reported,
        "value",
        "SortableLists: getItemValue is needed for items that are not strings or { id } objects",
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
  // The root speaks string ids; the owner's functions are typed by the value's keys.
  const listLabel = React.useMemo(
    () =>
      getListLabel ? (list: string) => getListLabel(list as L) : undefined,
    [getListLabel],
  );
  const ranked = React.useMemo(
    () =>
      isListRanked ? (list: string) => isListRanked(list as L) : undefined,
    [isListRanked],
  );
  const rule = React.useMemo<SortableRootProps["canMove"]>(
    () =>
      canMove
        ? (move: SortableMove<unknown>) =>
            canMove(move as SortableListsMove<T, L>)
        : undefined,
    [canMove],
  );

  // A list the move left as it was keeps its own array.
  const commit = React.useCallback(
    (
      next: ReadonlyMap<string, readonly string[]>,
      details: SortableChangeDetails,
    ) => {
      const result: Record<string, T[]> = {};
      for (const [list, ids] of next) {
        const kept = lists.get(list);
        const current = Object.hasOwn(value, list) ? value[list] : undefined;
        result[list] =
          kept && current && sameIds(kept, ids)
            ? current
            : ids.flatMap((id) => (byId.has(id) ? [byId.get(id) as T] : []));
      }
      if (!controlled) setInner(result as Record<L, T[]>);
      onValueChange?.(
        result as Record<L, T[]>,
        details as SortableListsChangeDetails<L>,
      );
    },
    [lists, value, byId, controlled, onValueChange],
  );

  const context = React.useMemo<ListsContextValue>(
    () => ({ items: byId, empty: labels?.empty ?? SORTABLE_LABELS.empty }),
    [byId, labels?.empty],
  );

  return (
    <SortableRoot
      data-slot="sortable-lists"
      multiple
      name="SortableLists"
      lists={lists}
      getItem={getItem}
      getItemLabel={itemLabel}
      getListLabel={listLabel}
      isListRanked={ranked}
      onCommit={commit}
      orientation={orientation}
      canMove={rule}
      disabled={disabled}
      labels={labels}
      actionsRef={actionsRef}
      className={className}
      {...props}
    >
      <ListsContext.Provider value={context}>{children}</ListsContext.Provider>
    </SortableRoot>
  );
}

// One lane: the area a drop lands in, holding its heading, its list and its empty text.
function SortableList({
  value,
  render,
  className,
  children,
  ref,
  ...props
}: SortableListProps) {
  const lists = React.useContext(ListsContext);
  if (!lists)
    throw new Error("SortableList must be used within a <SortableLists />");
  const state = useSortableList(value);
  const lane = React.useMemo<LaneContextValue>(
    () => ({
      ...lists,
      list: value,
      ids: state.ids,
      ranked: state.ranked,
      orientation: state.orientation,
      contentRef: state.contentRef,
    }),
    [
      lists,
      value,
      state.ids,
      state.ranked,
      state.orientation,
      state.contentRef,
    ],
  );

  return useRender({
    defaultTagName: "div",
    render,
    ref: [state.setDroppableRef, ref ?? null],
    props: mergeProps<"div">(
      {
        "data-slot": "sortable-list",
        "data-drop-target": state.dropTarget || undefined,
        "data-drop-rejected": state.dropRejected || undefined,
        "data-empty": state.ids.length === 0 || undefined,
        "data-unranked": !state.ranked || undefined,
        className: cn(sortableListVariants(), className),
        children: (
          <LaneContext.Provider value={lane}>
            <SortableListScope list={value}>{children}</SortableListScope>
          </LaneContext.Provider>
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

// A lane's list element: each item drawn by the render function, the dragged one where it would land.
function SortableListContent<T = unknown>({
  render,
  className,
  children,
  ref,
  ...props
}: SortableListContentProps<T>) {
  const lane = React.useContext(LaneContext);
  if (!lane)
    throw new Error(
      "SortableListContent must be used within a <SortableList />",
    );
  const { items } = lane;

  // Keyed by id, so an item moved to another lane remounts there whatever key the block gives.
  const rows = lane.ids.map((id, index) => (
    <React.Fragment key={id}>
      {children(items.get(id) as T, index)}
    </React.Fragment>
  ));

  return useRender({
    defaultTagName: "div",
    render,
    ref: [lane.contentRef, ref ?? null],
    props: mergeProps<"div">(
      {
        role: "list",
        "data-slot": "sortable-list-content",
        "data-orientation": lane.ranked ? lane.orientation : undefined,
        "data-unranked": !lane.ranked || undefined,
        className,
        children: rows,
      } as React.ComponentProps<"div">,
      props,
    ),
  });
}

// What an empty lane shows beside its list, inside its drop area.
function SortableListEmpty({
  className,
  children,
  ...props
}: SortableListEmptyProps) {
  const lane = React.useContext(LaneContext);
  if (!lane)
    throw new Error("SortableListEmpty must be used within a <SortableList />");
  if (lane.ids.length > 0) return null;

  return (
    <div
      data-slot="sortable-list-empty"
      className={cn(
        "px-2 py-6 text-center text-sm text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children ?? lane.empty}
    </div>
  );
}

export { SortableLists, SortableList, SortableListContent, SortableListEmpty };
export type {
  SortableListsProps,
  SortableListProps,
  SortableListContentProps,
  SortableListEmptyProps,
  SortableListsPlace,
  SortableListsMove,
  SortableListsChangeDetails,
};
