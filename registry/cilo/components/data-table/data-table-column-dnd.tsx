"use client";

import * as React from "react";
import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useDndContext,
  useSensor,
  useSensors,
  type Announcements,
  type DragCancelEvent,
  type DragEndEvent,
  type DragMoveEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { restrictToHorizontalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  horizontalListSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable";
import {
  columnOrderingFeature,
  flexRender,
  type ColumnDef,
  type ColumnDefTemplate,
  type Header,
  type HeaderContext,
  type RowData,
  type TableFeatures,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

import {
  type DataTableReactTable,
  asDataTable,
  asDataTableColumn,
  getColumnLabel,
  getColumnMeta,
  type DataTableColumn,
  type DataTableInstance,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures` to let columns be reordered.
const columnOrderFeatures = { columnOrderingFeature };

type OrderingFeatures = DataTableRequires<"columnOrderingFeature">;

type ColumnSortable = ReturnType<typeof useSortable>;

// Each movable column's sortable state by its id, for the grip in its header to read.
interface SortableStore {
  get: (id: string) => ColumnSortable | undefined;
  set: (id: string, sortable: ColumnSortable | undefined) => void;
  subscribe: (id: string, listener: () => void) => () => void;
}

function createSortableStore(): SortableStore {
  const sortables = new Map<string, ColumnSortable>();
  const listeners = new Map<string, Set<() => void>>();

  return {
    get: (id) => sortables.get(id),
    set: (id, sortable) => {
      if (sortable) sortables.set(id, sortable);
      else sortables.delete(id);
      listeners.get(id)?.forEach((listener) => listener());
    },
    subscribe: (id, listener) => {
      const own = listeners.get(id) ?? new Set();
      listeners.set(id, own.add(listener));

      return () => own.delete(listener);
    },
  };
}

interface ColumnDndContextValue {
  // A handle's button, so focus can follow its column when the header redraws.
  register: (id: string, button: HTMLButtonElement | null) => void;
  sortables: SortableStore;
}

const ColumnDndContext = React.createContext<ColumnDndContextValue | null>(
  null,
);

const INSTRUCTIONS = {
  draggable:
    "To move a column, press space or enter. Use the left and right arrow keys to move it, space or enter to drop it, or escape to put it back.",
};

function hasApi(target: object, api: string): boolean {
  return api in target;
}

// A column moves while it is shown and neither pinned nor grouped: pinned columns stay
// in their edge and grouped ones lead the row whatever the order.
function canMove<TData extends RowData, TValue>(
  column: DataTableColumn<TData, TValue>,
) {
  if (hasApi(column, "getIsVisible") && !column.getIsVisible()) return false;
  if (hasApi(column, "getIsPinned") && column.getIsPinned()) return false;

  return !(hasApi(column, "getIsGrouped") && column.getIsGrouped());
}

// The header group a leaf column sits in: a column moves only among its siblings, so a
// group header never splits.
function groupOf<TData extends RowData>(column: DataTableColumn<TData>) {
  return column.parent?.id ?? "";
}

// The columns that take part, in the order the header draws them.
function movableColumns<TData extends RowData>(
  table: DataTableInstance<TData>,
) {
  return table.getAllLeafColumns().filter((column) => canMove(column));
}

// Every leaf column in the state's order, before grouping draws its columns first: a drag
// saves this order, so ungrouping puts a grouped column back in its own place.
function leafOrder<TData extends RowData>(table: DataTableInstance<TData>) {
  const leaves = table
    .getAllFlatColumns()
    .filter((column) => column.columns.length === 0)
    .map((column) => column.id);
  const saved = (table.store.state.columnOrder ?? []).filter((id) =>
    leaves.includes(id),
  );

  return [...saved, ...leaves.filter((id) => !saved.includes(id))];
}

// The slices that change which columns move and where they are.
function orderState(state: {
  columnOrder?: unknown;
  columnPinning?: unknown;
  columnVisibility?: unknown;
  grouping?: unknown;
}) {
  const { columnOrder, columnPinning, columnVisibility, grouping } = state;

  return { columnOrder, columnPinning, columnVisibility, grouping };
}

function isKeyboard(event: Event | null) {
  return Boolean(event && "key" in event);
}

function centerOf(rect: { left: number; width: number }) {
  return rect.left + rect.width / 2;
}

function prefersReducedMotion() {
  return Boolean(
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  );
}

interface DataTableColumnDndProps<
  TFeatures extends OrderingFeatures,
  TData extends RowData,
> {
  table: DataTableReactTable<TFeatures, TData>;
  // The DataTable whose headers hold the handles.
  children: React.ReactNode;
}

// Lets the header's drag handles reorder the table's columns: the order follows the drag,
// so headers and cells move together, Escape puts it back and a drop keeps it.
function DataTableColumnDnd<
  TFeatures extends OrderingFeatures,
  TData extends RowData,
>({ table: source, children }: DataTableColumnDndProps<TFeatures, TData>) {
  const table = asDataTable(source);
  const id = React.useId();
  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    // A step in a table that scrolls sideways scrolls at once: the header's redraw cuts a
    // smooth scroll short, and the column would stop beside its place and move back.
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      scrollBehavior: "instant",
    }),
  );
  const [active, setActive] = React.useState<string | null>(null);
  // With reduced motion a drop lands at once, without the overlay's slide into place.
  const [still, setStill] = React.useState(false);
  const buttons = React.useRef(new Map<string, HTMLButtonElement>());
  const [sortables] = React.useState(createSortableStore);
  // The column order state a cancel restores, and every leaf column as the drag began.
  const saved = React.useRef<string[]>([]);
  const start = React.useRef<string[]>([]);
  // Every leaf column in the order the drag has made so far: a table with controlled
  // state draws a move a render later than the next step reads it.
  const order = React.useRef<string[]>([]);
  // What the screen reader hears next; the handlers set it before dnd-kit announces.
  const message = React.useRef<string | undefined>(undefined);

  const context = React.useMemo<ColumnDndContextValue>(
    () => ({
      register: (columnId, button) => {
        if (button) buttons.current.set(columnId, button);
        else buttons.current.delete(columnId);
      },
      sortables,
    }),
    [sortables],
  );

  const label = (columnId: UniqueIdentifier) => {
    const column = table.getColumn(String(columnId));

    return column ? getColumnLabel(column) : String(columnId);
  };
  // Where a column stands among those with a grip, the ones a person can move.
  const position = (ids: string[], columnId: UniqueIdentifier) => {
    const gripped = ids.filter((item) => buttons.current.has(item));

    return `position ${gripped.indexOf(String(columnId)) + 1} of ${gripped.length}`;
  };

  // Moves the column to the one it is over within the full order, so hidden and pinned
  // columns keep their places; says where it landed.
  const move = (from: UniqueIdentifier, to: UniqueIdentifier) => {
    const ids = order.current;
    const fromIndex = ids.indexOf(String(from));
    const toIndex = ids.indexOf(String(to));
    if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return false;
    order.current = arrayMove(ids, fromIndex, toIndex);
    table.setColumnOrder(order.current);
    message.current = `Column ${label(from)} was moved to ${position(
      order.current,
      from,
    )}.`;

    return true;
  };

  // React may move the focused handle's header while it redraws the row.
  const refocus = (columnId: string) => {
    requestAnimationFrame(() => {
      const button = buttons.current.get(columnId);
      if (button && document.activeElement !== button) button.focus();
    });
  };

  // A keyboard step always moves; a pointer waits until the dragged column's middle passes
  // the middle of the one it is over, so columns of unequal width never flicker.
  const passed = ({ active: dragged, over, activatorEvent }: DragMoveEvent) => {
    if (!over || over.id === dragged.id) return false;
    if (isKeyboard(activatorEvent)) return true;
    const rect = dragged.rect.current.translated;
    const slot = buttons.current
      .get(String(dragged.id))
      ?.closest("th")
      ?.getBoundingClientRect();
    if (!rect || !slot) return true;
    const middle = centerOf(rect);
    const target = centerOf(over.rect);

    return target > centerOf(slot) ? middle >= target : middle <= target;
  };

  const follow = (event: DragMoveEvent) => {
    if (!passed(event) || !event.over) return;
    if (
      move(event.active.id, event.over.id) &&
      isKeyboard(event.activatorEvent)
    ) {
      refocus(String(event.active.id));
    }
  };

  const onDragStart = ({ active: dragged }: DragStartEvent) => {
    saved.current = [...(table.store.state.columnOrder ?? [])];
    order.current = leafOrder(table);
    start.current = order.current;
    setStill(prefersReducedMotion());
    setActive(String(dragged.id));
    message.current = `Picked up column ${label(dragged.id)}, in ${position(
      order.current,
      dragged.id,
    )}.`;
  };

  // A drop keeps the order the drag showed, taking a last step the pointer has passed.
  const onDragEnd = (event: DragEndEvent) => {
    setActive(null);
    if (passed(event) && event.over) move(event.active.id, event.over.id);
    message.current = `Column ${label(event.active.id)} was dropped in ${position(
      order.current,
      event.active.id,
    )}.`;
  };

  const onDragCancel = ({ active: dragged }: DragCancelEvent) => {
    setActive(null);
    table.setColumnOrder(saved.current);
    message.current = `Moving column ${label(dragged.id)} was cancelled; it is back in ${position(
      start.current,
      dragged.id,
    )}.`;
  };

  // Each event's text, then cleared, so a step that moved nothing says nothing.
  const said = () => {
    const text = message.current;
    message.current = undefined;

    return text;
  };
  const announcements: Announcements = {
    onDragStart: said,
    onDragMove: said,
    onDragOver: said,
    onDragEnd: said,
    onDragCancel: said,
  };

  // The DndContext holds the columns' sortables and wraps no part of the table, so a row
  // DnD around or inside this one keeps its rows' handles; each grip reads its column's.
  return (
    <ColumnDndContext.Provider value={context}>
      <DndContext
        id={id}
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToHorizontalAxis]}
        accessibility={{
          announcements,
          screenReaderInstructions: INSTRUCTIONS,
        }}
        onDragStart={onDragStart}
        onDragMove={follow}
        onDragOver={follow}
        onDragEnd={onDragEnd}
        onDragCancel={onDragCancel}
      >
        <table.Subscribe selector={orderState}>
          {() => {
            const columns = movableColumns(table);

            return (
              <SortableContext
                items={columns.map((column) => column.id)}
                strategy={horizontalListSortingStrategy}
              >
                {columns.map((column) => (
                  <SortableColumn
                    key={column.id}
                    columnId={column.id}
                    group={groupOf(column)}
                    store={sortables}
                  />
                ))}
              </SortableContext>
            );
          }}
        </table.Subscribe>
        <DragOverlay
          modifiers={[restrictToHorizontalAxis]}
          dropAnimation={still ? null : undefined}
        >
          {active ? (
            <div
              data-slot="data-table-column-drag-overlay"
              className="flex size-full items-center rounded-md border bg-background px-2 text-sm font-medium text-foreground shadow-md"
            >
              {label(active)}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
      {children}
    </ColumnDndContext.Provider>
  );
}

// One column's useSortable, inside the columns' DndContext; it draws nothing and hands its
// state to the column's grip.
function SortableColumn({
  columnId,
  group,
  store,
}: {
  columnId: string;
  group: string;
  store: SortableStore;
}) {
  const { active } = useDndContext();
  // While a column from another header group is dragged this one is no drop target.
  const foreign = Boolean(active) && active?.data.current?.group !== group;
  const sortable = useSortable({
    id: columnId,
    data: { group },
    disabled: { draggable: false, droppable: foreign },
  });

  React.useLayoutEffect(() => store.set(columnId, sortable));
  React.useLayoutEffect(
    () => () => store.set(columnId, undefined),
    [columnId, store],
  );

  return null;
}

interface DataTableColumnDragHandleProps<
  TFeatures extends OrderingFeatures,
  TData extends RowData,
  TValue,
> extends Omit<
  React.ComponentProps<typeof Button>,
  "children" | "aria-label" | "ref"
> {
  header: Header<TFeatures, TData, TValue>;
  // The handle's whole accessible name, "Reorder <column label>" by default.
  "aria-label"?: string;
}

// A grip button for a leaf header inside DataTableColumnDnd; none for a group header, a
// pinned or grouped column, or outside it.
function DataTableColumnDragHandle<
  TFeatures extends OrderingFeatures,
  TData extends RowData,
  TValue,
>({
  header,
  "aria-label": ariaLabel,
  ...props
}: DataTableColumnDragHandleProps<TFeatures, TData, TValue>) {
  const context = React.useContext(ColumnDndContext);
  // The table's features are checked at the call; the column is read for any of them.
  const column = asDataTableColumn(header.column);
  if (!context || header.isPlaceholder || header.subHeaders.length > 0) {
    return null;
  }
  if (!canMove(column)) return null;

  return (
    <DragHandle
      columnId={column.id}
      label={ariaLabel ?? `Reorder ${getColumnLabel(column)}`}
      context={context}
      {...props}
    />
  );
}

function DragHandle({
  columnId,
  label,
  context: { register, sortables },
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children"> & {
  columnId: string;
  label: string;
  context: ColumnDndContextValue;
}) {
  const subscribe = React.useCallback(
    (listener: () => void) => sortables.subscribe(columnId, listener),
    [columnId, sortables],
  );
  const sortable = React.useSyncExternalStore(
    subscribe,
    () => sortables.get(columnId),
    () => undefined,
  );
  const setActivatorNodeRef = sortable?.setActivatorNodeRef;
  const setNodeRef = sortable?.setNodeRef;

  // The header cell is what moves and what other columns are measured against.
  const ref = React.useCallback(
    (button: HTMLButtonElement | null) => {
      setActivatorNodeRef?.(button);
      setNodeRef?.(button?.closest("th") ?? null);
      register(columnId, button);
    },
    [columnId, register, setActivatorNodeRef, setNodeRef],
  );

  return (
    <Button
      variant="ghost"
      size="icon-xs"
      data-slot="data-table-column-drag-handle"
      data-dragging={sortable?.isDragging || undefined}
      className={cn(
        "cursor-grab touch-none text-muted-foreground data-dragging:cursor-grabbing",
        className,
      )}
      {...props}
      ref={ref}
      {...sortable?.attributes}
      {...sortable?.listeners}
      aria-label={label}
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

type HeaderTemplate<
  TFeatures extends TableFeatures,
  TData extends RowData,
> = ColumnDefTemplate<HeaderContext<TFeatures, TData, unknown>>;

// A column's value type is invariant, so TanStack's columnHelper.columns hands any.
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- no other type takes every column
type AnyValue = any;

// A column of any value type.
type AnyValueColumnDef<
  TFeatures extends TableFeatures,
  TData extends RowData,
> = ColumnDef<TFeatures, TData, AnyValue>;

// The handle before the column's own header, as FlexRender would draw it; a column
// without one keeps the table's default header (its accessor key).
function draggableHeader<
  TFeatures extends OrderingFeatures,
  TData extends RowData,
>(original: HeaderTemplate<TFeatures, TData> | undefined) {
  return function DraggableHeader(
    context: HeaderContext<TFeatures, TData, unknown>,
  ) {
    const template =
      original ??
      (context.table.getDefaultColumnDef().header as
        HeaderTemplate<TFeatures, TData> | undefined);
    const { align } = getColumnMeta(context.column);

    return (
      <div
        className={cn(
          "flex items-center gap-1",
          align === "end" && "justify-end",
          align === "center" && "justify-center",
        )}
      >
        <DataTableColumnDragHandle header={context.header} />
        {flexRender(template, context)}
      </div>
    );
  };
}

// Gives every data column (one with an accessor) a drag handle before its header; display
// columns such as select keep their place. A string header stays the column's meta.label.
function withColumnDragHandle<
  TFeatures extends OrderingFeatures,
  TData extends RowData,
>(
  columns: ReadonlyArray<AnyValueColumnDef<TFeatures, TData>>,
): Array<AnyValueColumnDef<TFeatures, TData>> {
  return columns.map((column) => {
    const def = column as {
      id?: string;
      accessorKey?: unknown;
      accessorFn?: unknown;
      header?: HeaderTemplate<TFeatures, TData>;
      meta?: { label?: string };
      columns?: ReadonlyArray<AnyValueColumnDef<TFeatures, TData>>;
    };
    if (def.columns) {
      return {
        ...column,
        columns: withColumnDragHandle(def.columns),
      } as AnyValueColumnDef<TFeatures, TData>;
    }
    if (def.accessorKey === undefined && def.accessorFn === undefined) {
      return column;
    }
    const label = typeof def.header === "string" ? def.header : undefined;
    // TanStack takes an accessorFn column's id from its string header, which the grip replaces.
    const keyless = def.id === undefined && def.accessorKey === undefined;

    return {
      ...column,
      header: draggableHeader(def.header),
      ...(label && keyless && { id: label }),
      ...(label && { meta: { label, ...def.meta } }),
    } as AnyValueColumnDef<TFeatures, TData>;
  });
}

export {
  columnOrderFeatures,
  DataTableColumnDnd,
  DataTableColumnDragHandle,
  withColumnDragHandle,
};
export type { DataTableColumnDndProps, DataTableColumnDragHandleProps };
