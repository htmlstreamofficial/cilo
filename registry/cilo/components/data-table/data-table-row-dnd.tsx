"use client";

import * as React from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type ScreenReaderInstructions,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type {
  DisplayColumnDef,
  Row,
  RowData,
  StockFeatures,
  TableFeatures,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

import { DataTableRow } from "@/components/ui/cilo/data-table/data-table";
import {
  type DataTableReactTable,
  asDataTable,
  type DataTableInstance,
  type DataTableRowComponent,
} from "@/components/ui/cilo/data-table/data-table-types";

interface DataTableRowDndProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  // Built with getRowId, so a row's id names its record and survives the reorder.
  table: DataTableReactTable<TFeatures, TData>;
  // The owner moves its data, e.g. with arrayMove; `ids` is the shown rows' new order.
  onReorder: (activeId: string, overId: string, ids: string[]) => void;
  // What announcements and drag handles call a row, its id by default.
  getRowLabel?: (row: Row<TFeatures, TData>) => string;
  // Holds every row in place, e.g. while the table is sorted.
  disabled?: boolean;
  // The DataTable, given rowComponent={DataTableDraggableRow}.
  children: React.ReactNode;
}

// A row of any table, as the core's rowComponent gets it: the provider reads only its id
// and hands it to the owner's namer.
type AnyRow = React.ComponentProps<DataTableRowComponent>["row"];

interface RowDndContextValue {
  ids: ReadonlySet<string>;
  disabled: boolean;
  labelOf: (row: AnyRow) => string;
}

const RowDndContext = React.createContext<RowDndContextValue | null>(null);

function useRowDndContext(part: string): RowDndContextValue {
  const context = React.useContext(RowDndContext);
  if (!context) {
    throw new Error(`${part} must be rendered inside <DataTableRowDnd>.`);
  }

  return context;
}

interface DraggableRowContextValue {
  sortable: ReturnType<typeof useSortable>;
  disabled: boolean;
}

const DraggableRowContext =
  React.createContext<DraggableRowContextValue | null>(null);

// Hoisted so the sensors keep their identity between renders.
const KEYBOARD = { coordinateGetter: sortableKeyboardCoordinates };
const MODIFIERS = [restrictToVerticalAxis];

const INSTRUCTIONS: ScreenReaderInstructions = {
  draggable:
    "To pick up a row, press space or enter. Move it with the up and down arrow keys, press space or enter again to drop it, or escape to cancel.",
};

// The slices the shown rows follow; selection, sizing and resizing leave them as they are.
const IDLE_SLICES = new Set(["columnResizing", "columnSizing", "rowSelection"]);

function rowsState(state: object) {
  return Object.fromEntries(
    Object.entries(state).filter(([slice]) => !IDLE_SLICES.has(slice)),
  );
}

// Whether the table registered the feature that adds `api`: v9 sets it on the prototype.
function hasApi(target: object, api: string): boolean {
  return api in target;
}

// The rows that move: the body's own, never the ones pinned above or below it.
function shownRows<TData extends RowData>(
  table: DataTableInstance<TData>,
): AnyRow[] {
  const rows = hasApi(table, "getCenterRows")
    ? table.getCenterRows()
    : table.getRowModel().rows;

  return rows as AnyRow[];
}

// Rows reorder by dragging their DataTableDragHandle, with a mouse, a finger or the
// keyboard; each move is announced by the rows' labels and positions.
function DataTableRowDnd<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({
  table: source,
  onReorder,
  getRowLabel,
  disabled = false,
  children,
}: DataTableRowDndProps<TFeatures, TData>) {
  const table = asDataTable(source);

  return (
    <table.Subscribe selector={rowsState}>
      {() => (
        <RowDndProvider
          rows={shownRows(table)}
          onReorder={onReorder}
          getRowLabel={getRowLabel as RowDndProviderProps["getRowLabel"]}
          disabled={disabled}
        >
          {children}
        </RowDndProvider>
      )}
    </table.Subscribe>
  );
}

// The provider serves rows of any type; the namer is the owner's, typed at the call.
interface RowDndProviderProps {
  rows: AnyRow[];
  onReorder: (activeId: string, overId: string, ids: string[]) => void;
  getRowLabel?: (row: AnyRow) => string;
  disabled: boolean;
  children: React.ReactNode;
}

function RowDndProvider({
  rows,
  onReorder,
  getRowLabel,
  disabled,
  children,
}: RowDndProviderProps) {
  const id = React.useId();
  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, KEYBOARD),
  );
  // The row list is rebuilt on every render; its ids keep the contexts stable.
  const key = JSON.stringify(rows.map((row) => row.id));
  const items = React.useMemo(() => JSON.parse(key) as string[], [key]);
  const labelOf = React.useCallback(
    (row: AnyRow) => getRowLabel?.(row) ?? row.id,
    [getRowLabel],
  );
  const rowsRef = React.useRef(rows);
  // A pick-up lands over its own row; only a change of row is announced.
  const overRef = React.useRef<UniqueIdentifier | undefined>(undefined);
  React.useLayoutEffect(() => {
    rowsRef.current = rows;
  });

  const context = React.useMemo<RowDndContextValue>(
    () => ({ ids: new Set(items), disabled, labelOf }),
    [items, disabled, labelOf],
  );
  const announcements = React.useMemo<Announcements>(() => {
    const name = (rowId: UniqueIdentifier) => {
      const row = rowsRef.current.find((each) => each.id === rowId);

      return row ? labelOf(row) : String(rowId);
    };
    const place = (rowId: UniqueIdentifier) =>
      `row ${items.indexOf(String(rowId)) + 1} of ${items.length}`;

    return {
      onDragStart: ({ active }) => {
        overRef.current = active.id;

        return `Picked up ${name(active.id)}, ${place(active.id)}.`;
      },
      onDragOver: ({ active, over }) => {
        if (over?.id === overRef.current) return undefined;
        overRef.current = over?.id;

        return over
          ? `${name(active.id)} moved to ${place(over.id)}.`
          : `${name(active.id)} is no longer over a row.`;
      },
      onDragEnd: ({ active, over }) =>
        over
          ? `${name(active.id)} dropped at ${place(over.id)}.`
          : `${name(active.id)} dropped.`,
      onDragCancel: ({ active }) =>
        `Reordering cancelled. ${name(active.id)} returned to ${place(active.id)}.`,
    };
  }, [items, labelOf]);

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = items.indexOf(String(active.id));
    const to = items.indexOf(String(over.id));
    if (from < 0 || to < 0) return;

    onReorder(String(active.id), String(over.id), arrayMove(items, from, to));
  };

  return (
    <RowDndContext.Provider value={context}>
      <DndContext
        id={id}
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={MODIFIERS}
        accessibility={{
          announcements,
          screenReaderInstructions: INSTRUCTIONS,
        }}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          {children}
        </SortableContext>
      </DndContext>
    </RowDndContext.Provider>
  );
}

// dnd-kit's default slide, the one shadcn's dashboard-01 rows make way with.
const SLIDE = { duration: 200, easing: "ease" };

// The duration of a dnd-kit transition string; 0 where it snaps, e.g. a dropped row.
function slideDuration(transition: string | undefined) {
  const match = /(\d+)ms/.exec(transition ?? "");

  return match ? Number(match[1]) : 0;
}

// Rows slide to their new place through the Web Animations API, since the stock row owns
// its CSS transitions; reduced motion and a snapping transition move them at once.
function useSlide(
  node: React.RefObject<HTMLElement | null>,
  transform: string | undefined,
  transition: string | undefined,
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
    if (duration === 0 || typeof element.animate !== "function") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    running.current = element.animate(
      [{ transform: from ?? "none" }, { transform: transform ?? "none" }],
      { duration, easing: SLIDE.easing },
    );
  }, [node, transform, transition]);
}

// The core's rowComponent: the stock row, moved by a CSS variable while the others slide.
function DataTableDraggableRow({
  row,
  className,
  style,
  ...props
}: { row: AnyRow } & React.ComponentProps<"tr">) {
  const dnd = useRowDndContext("DataTableDraggableRow");
  // A pinned row, outside the sortable body, stays where it is.
  const disabled = dnd.disabled || !dnd.ids.has(row.id);
  const sortable = useSortable({ id: row.id, disabled, transition: SLIDE });
  const { setNodeRef, node, transform, transition, isDragging } = sortable;
  const moved = CSS.Transform.toString(transform);
  const handle = { sortable, disabled };

  // The dragged row follows the pointer or the keys without easing.
  useSlide(node, moved, isDragging ? undefined : transition);

  return (
    <DraggableRowContext.Provider value={handle}>
      <DataTableRow
        row={row}
        style={
          {
            "--dt-drag-transform": moved,
            ...style,
          } as React.CSSProperties
        }
        // The stock row moved by a CSS variable; the core raises the dragged one (data-dragging)
        // above the rows it passes and fills its cells opaquely.
        className={cn("transform-(--dt-drag-transform)", className)}
        {...props}
        ref={setNodeRef}
        data-dragging={isDragging || undefined}
      />
    </DraggableRowContext.Provider>
  );
}

interface DataTableDragHandleProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
> extends Omit<
  React.ComponentProps<typeof Button>,
  "children" | "aria-label" | "ref"
> {
  row: Row<TFeatures, TData>;
  // The handle's whole name, its sr-only text as in shadcn's; "Drag to reorder <row>" by
  // default, the row named by DataTableRowDnd's getRowLabel.
  "aria-label"?: string;
}

// A press on the handle drags; its click never reaches onRowClick.
function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
}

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

// shadcn's drag handle: a ghost icon button carrying its row's sortable listeners, so a
// drop hands keyboard focus back to it.
function DataTableDragHandle<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({
  row,
  "aria-label": ariaLabel,
  className,
  disabled,
  onClick,
  ...props
}: DataTableDragHandleProps<TFeatures, TData>) {
  const dnd = useRowDndContext("DataTableDragHandle");
  const context = React.useContext(DraggableRowContext);
  if (!context) {
    throw new Error(
      "DataTableDragHandle must be rendered in a DataTableDraggableRow.",
    );
  }
  const { attributes, listeners, setActivatorNodeRef } = context.sortable;

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      data-slot="data-table-drag-handle"
      data-drag-handle=""
      className={cn("text-muted-foreground", className)}
      disabled={context.disabled || disabled}
      {...props}
      ref={setActivatorNodeRef}
      {...attributes}
      {...listeners}
      onClick={(event) => {
        stopRowClick(event);
        onClick?.(event);
      }}
    >
      <Grip />
      <span className="sr-only">
        {ariaLabel ??
          `Drag to reorder ${dnd.labelOf(row as unknown as AnyRow)}`}
      </span>
    </Button>
  );
}

// The handle and the stock cell's padding in the widest shadcn style: a sized cell clips more.
const DRAG_COLUMN_SIZE = 60;

interface DataTableDragHandleColumnOptions<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  // The column's id, "drag" by default.
  id?: string;
  // What each row's handle is named for, e.g. its title; DataTableRowDnd's getRowLabel without it.
  getRowLabel?: (row: Row<TFeatures, TData>) => string;
}

// A display column of drag handles that neither sorts nor hides. Called with the table's
// types, createDragHandleColumn<typeof features, Row>().
function createDragHandleColumn<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({
  id = "drag",
  getRowLabel,
}: DataTableDragHandleColumnOptions<TFeatures, TData> = {}): DisplayColumnDef<
  TFeatures,
  TData
> {
  // Built over every stock feature, since sorting and hiding are options only those add.
  const column: DisplayColumnDef<StockFeatures, TData> = {
    id,
    // Read only by a table with sized columns, where TanStack's default would be 150.
    size: DRAG_COLUMN_SIZE,
    enableSorting: false,
    enableHiding: false,
    header: () => <span className="sr-only">Reorder</span>,
    cell: ({ row: cellRow }) => {
      const row = cellRow as unknown as Row<TFeatures, TData>;

      return (
        <DataTableDragHandle
          row={row}
          aria-label={getRowLabel && `Drag to reorder ${getRowLabel(row)}`}
        />
      );
    },
  };

  return column as unknown as DisplayColumnDef<TFeatures, TData>;
}

export {
  DataTableRowDnd,
  DataTableDraggableRow,
  DataTableDragHandle,
  createDragHandleColumn,
};
export type {
  DataTableRowDndProps,
  DataTableDragHandleProps,
  DataTableDragHandleColumnOptions,
};
