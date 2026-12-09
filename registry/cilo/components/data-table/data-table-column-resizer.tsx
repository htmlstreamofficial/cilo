"use client";

import * as React from "react";
import {
  columnResizingFeature,
  columnSizingFeature,
  flexRender,
  type ColumnDef,
  type ColumnDefTemplate,
  type Header,
  type HeaderContext,
  type RowData,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";

import { useDataTablePartContext } from "@/components/ui/cilo/data-table/data-table";
import {
  getColumnLabel,
  type DataTableReactTable,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: column widths and the drag that changes them.
const resizingFeatures = { columnSizingFeature, columnResizingFeature };

// Spread into `useTable`: columns follow the pointer. v9's default, "onEnd", commits the
// width on release while the handle alone follows the pointer.
const resizingOptions = { columnResizeMode: "onChange" } as const;

type ResizingFeatures = DataTableRequires<
  "columnSizingFeature" | "columnResizingFeature"
>;

// A header as the handle reads it, whatever other features its table was built with.
type ResizingHeader<TData extends RowData> = Header<
  ResizingFeatures,
  TData,
  unknown
>;

interface DataTableColumnResizerProps<
  TFeatures extends ResizingFeatures,
  TData extends RowData,
  TValue,
> extends Omit<React.ComponentProps<"div">, "children" | "ref"> {
  header: Header<TFeatures, TData, TValue>;
  // Pixels an arrow key adds or takes away, 10 by default.
  step?: number;
  // The handle's whole accessible name, "Resize <column label>" by default.
  "aria-label"?: string;
}

// TanStack's defaults for a column that sets no minSize or maxSize.
const MIN_SIZE = 20;
const MAX_SIZE = Number.MAX_SAFE_INTEGER;

// What the handle reads off the table its column belongs to: the one instance behind every
// table object useTable gives, which carries its Subscribe and its current options.
type ResizerTable = Pick<
  DataTableReactTable<ResizingFeatures, RowData>,
  "Subscribe" | "setColumnSizing" | "options"
>;

function tableOf<TData extends RowData>(
  header: ResizingHeader<TData>,
): ResizerTable {
  return header.column.table as unknown as ResizerTable;
}

// What the handle shows: the committed widths and, while a drag runs, how far it went.
function resizerState(state: object) {
  const { columnSizing, columnResizing } =
    state as TableState<ResizingFeatures>;

  return {
    columnSizing,
    resizing: columnResizing.isResizingColumn,
    offset: columnResizing.deltaOffset,
  };
}

// The leaf columns under a header; TanStack's list also holds the header and its groups.
function leafHeaders<TData extends RowData>(header: ResizingHeader<TData>) {
  return header.getLeafHeaders().filter((leaf) => leaf.subHeaders.length === 0);
}

// A leaf column's own bounds, TanStack's defaults where it sets none.
function leafBounds<TData extends RowData>(leaf: ResizingHeader<TData>) {
  const { minSize = MIN_SIZE, maxSize = MAX_SIZE } = leaf.column.columnDef;

  return { min: minSize, max: maxSize };
}

// The widths a header may take: the sums of its leaf columns' bounds, and no maximum
// (undefined) when one of them sets none, so the widest width is TanStack's sentinel.
function sizeBounds<TData extends RowData>(header: ResizingHeader<TData>) {
  let min = 0;
  let max = 0;
  for (const leaf of leafHeaders(header)) {
    min += leafBounds(leaf).min;
    max += leafBounds(leaf).max;
  }

  return { min, max: max < MAX_SIZE ? max : undefined };
}

// Leaf widths that add up to `size`: each scaled with the others, a leaf that would cross
// its own bound held there and what it cannot take shared among the leaves with room.
function leafSizes<TData extends RowData>(
  header: ResizingHeader<TData>,
  size: number,
) {
  const sizes = new Map<string, number>();
  let free = leafHeaders(header);
  let rest = size;
  while (free.length > 0) {
    const total = free.reduce((sum, leaf) => sum + leaf.column.getSize(), 0);
    const shares = free.map((leaf) => {
      const { min, max } = leafBounds(leaf);
      const share =
        total > 0 ? (leaf.column.getSize() * rest) / total : rest / free.length;

      return {
        leaf,
        min,
        max,
        share,
        next: Math.min(Math.max(share, min), max),
      };
    });
    const held = shares.filter(({ share, next }) => share !== next);
    const settled = held.length > 0 ? held : shares;
    settled.forEach(({ leaf, min, max, next }, index) => {
      // The last column takes what the others' rounding left, so the widths add up to `size`.
      const last = held.length === 0 && index === settled.length - 1;
      const value = last ? Math.min(Math.max(rest, min), max) : next;
      const rounded = Math.round(value * 100) / 100;
      sizes.set(leaf.column.id, rounded);
      rest -= rounded;
    });
    free = free.filter((leaf) => !sizes.has(leaf.column.id));
  }

  return sizes;
}

// How far a drag of `offset` moves the header's edge on release: TanStack scales each leaf
// column by the drag's share of the header, and each stops at its own bounds.
function edgeShift<TData extends RowData>(
  header: ResizingHeader<TData>,
  offset: number,
) {
  const size = header.getSize();
  // TanStack's own floor: no drag takes a column's whole width.
  const share = size > 0 ? Math.max(offset / size, -0.999999) : 0;
  let next = 0;
  for (const leaf of leafHeaders(header)) {
    const { min, max } = leafBounds(leaf);
    next += Math.min(Math.max(leaf.column.getSize() * (1 + share), min), max);
  }

  return Math.round((next - size) * 100) / 100;
}

// The handle sits on the end edge, which its reading direction puts on the left or right.
function isRtl(element: Element) {
  return getComputedStyle(element).direction === "rtl";
}

// What TanStack reads of a mouse or touch event, React's or the document's.
interface PointerLike {
  type: string;
  clientX?: number;
  touches?: ArrayLike<{ clientX: number }>;
  cancelable: boolean;
  preventDefault: () => void;
  stopPropagation: () => void;
}

// A pointer event as TanStack reads it, its x coordinates mirrored.
function mirrored(event: PointerLike) {
  return {
    type: event.type,
    clientX: -(event.clientX ?? Number.NaN),
    touches: Array.from(event.touches ?? [], (touch) => ({
      clientX: -touch.clientX,
    })),
    cancelable: event.cancelable,
    preventDefault: () => event.preventDefault(),
    stopPropagation: () => event.stopPropagation(),
  };
}

// The document TanStack follows a drag on, handing its listeners mirrored events.
function mirroredDocument(document: Document) {
  const listeners = new Map<unknown, EventListener>();

  return {
    addEventListener(
      type: string,
      listener: (event: unknown) => void,
      options?: AddEventListenerOptions | boolean,
    ) {
      const mirror = (event: Event) => listener(mirrored(event));
      listeners.set(listener, mirror);
      document.addEventListener(type, mirror, options);
    },
    removeEventListener(type: string, listener: unknown) {
      const mirror = listeners.get(listener);
      if (mirror) document.removeEventListener(type, mirror);
    },
  } as unknown as Document;
}

// A drag handle on a header cell's end edge: a pointer drag through TanStack's resize
// handler, a double click back to the initial width, and a focusable separator the arrows size.
function DataTableColumnResizer<
  TFeatures extends ResizingFeatures,
  TData extends RowData,
  TValue,
>({
  header: headerProp,
  step = 10,
  "aria-label": ariaLabel,
  onKeyDown: onKeyDownProp,
  ...props
}: DataTableColumnResizerProps<TFeatures, TData, TValue>) {
  // Throws outside a DataTable. The key is new only when an option a renderer reads changes:
  // selected below, it redraws a memoised handle on that change.
  const { optionsKey } = useDataTablePartContext();
  // The table's features are checked at the call; the header is read for any of them.
  const header = headerProp as unknown as ResizingHeader<TData>;
  const { column } = header;
  const table = tableOf(header);
  if (!column.getCanResize()) return null;

  const { min, max } = sizeBounds(header);

  // Sizes the leaf columns under the header so together they take the new width.
  const setSize = (next: number) => {
    const size = Math.min(Math.max(next, min), max ?? MAX_SIZE);
    if (size === header.getSize()) return;
    const sizes = leafSizes(header, size);

    table.setColumnSizing((old) => ({ ...old, ...Object.fromEntries(sizes) }));
  };

  const reset = () => {
    for (const leaf of leafHeaders(header)) leaf.column.resetSize();
  };

  // The arrow toward the edge's outside widens: right, or left right to left. End, optional in
  // the WAI-ARIA splitter pattern, needs a maximum: without one it is left to the page.
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDownProp?.(event);
    if (event.defaultPrevented) return;
    const rtl = isRtl(event.currentTarget);
    const grow = rtl ? "ArrowLeft" : "ArrowRight";
    const shrink = rtl ? "ArrowRight" : "ArrowLeft";
    const size = header.getSize();
    if (event.key === grow) setSize(size + step);
    else if (event.key === shrink) setSize(size - step);
    else if (event.key === "Home") setSize(min);
    else if (event.key === "End" && max !== undefined) setSize(max);
    else if (event.key === "Enter") reset();
    else return;
    event.preventDefault();
  };

  // TanStack's handler takes mouse and touch starts, any button; only the main one drags.
  // The element's own document keeps a drag inside an iframe working.
  const startDrag = (event: React.MouseEvent | React.TouchEvent) => {
    if ("button" in event && event.button !== 0) return;
    const element = event.currentTarget;
    // TanStack reads a drag in the direction its option names; where the handle's own
    // reading direction differs, it gets the pointer mirrored, so outward always widens.
    const flip =
      isRtl(element) !== (column.table.options.columnResizeDirection === "rtl");
    if (!flip) {
      header.getResizeHandler(element.ownerDocument)(event);
      return;
    }

    header.getResizeHandler(mirroredDocument(element.ownerDocument))(
      mirrored(event),
    );
  };

  // The header's own content is the floor: the column widens back by what stuck out of it.
  const fit = (overflow: number) => setSize(header.getSize() + overflow);

  return (
    <table.Subscribe
      selector={(state) => ({ ...resizerState(state), optionsKey })}
    >
      {({ resizing, offset }) => {
        const active = resizing === column.id;
        // Outside "onChange" mode (TanStack's default is "onEnd") the width waits for the
        // release, so the handle runs ahead to where the edge will land: the rtl class turns it.
        const ahead =
          active && table.options.columnResizeMode !== "onChange"
            ? edgeShift(header, offset ?? 0)
            : 0;

        return (
          <ResizeHandle
            label={ariaLabel ?? `Resize ${getColumnLabel(column)}`}
            size={header.getSize()}
            min={min}
            max={max}
            active={active}
            ahead={ahead}
            onFit={fit}
            onStart={startDrag}
            onRestore={reset}
            onKeyDown={onKeyDown}
            {...props}
          />
        );
      }}
    </table.Subscribe>
  );
}

// The width a header cell's inline content needs, the cell's padding included. Nothing when
// a block child fills the cell (its own need cannot be read) or the cell is not laid out.
function headContent(head: HTMLElement) {
  if (head.clientWidth === 0) return undefined;
  const range = head.ownerDocument.createRange();
  let start = Infinity;
  let end = -Infinity;
  for (const node of Array.from(head.childNodes)) {
    if (node instanceof Element && fillsLine(node)) return undefined;
    const [left, right] =
      node instanceof Element ? marginEdges(node) : textEdges(range, node);
    if (right <= left) continue;
    start = Math.min(start, left);
    end = Math.max(end, right);
  }
  const style = getComputedStyle(head);
  const padding =
    parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);

  return end > start ? end - start + padding : undefined;
}

// How far a header cell's content sticks out of it. Inline content is measured itself, so
// the cell keeps its end padding; a block child's own overflow shows in the scroll width.
function headOverflow(head: HTMLElement) {
  const content = headContent(head) ?? 0;

  return Math.ceil(Math.max(content, head.scrollWidth) - head.clientWidth);
}

// A block-level child in the flow takes the cell's whole line, whatever it holds.
function fillsLine(element: Element) {
  const { display, position } = getComputedStyle(element);
  if (position === "absolute" || position === "fixed") return false;

  return !display.startsWith("inline") && display !== "contents";
}

// An element's margin box, so a negative margin takes back the room it gives. Nothing for what
// is out of the flow: the handle, a pinned cell's backdrop, a checkbox's hidden input.
function marginEdges(element: Element): [number, number] {
  const style = getComputedStyle(element);
  if (style.position === "absolute" || style.position === "fixed")
    return [0, 0];
  const rect = element.getBoundingClientRect();

  return [
    rect.left - parseFloat(style.marginLeft),
    rect.right + parseFloat(style.marginRight),
  ];
}

function textEdges(range: Range, node: Node): [number, number] {
  range.selectNode(node);
  const rect = range.getBoundingClientRect();

  return [rect.left, rect.right];
}

// The separator itself. After each new width it measures its header cell: a column never
// stays narrower than its own header, whatever minSize it was given.
function ResizeHandle({
  label,
  size,
  min,
  max,
  active,
  ahead,
  onFit,
  onStart,
  onRestore,
  onKeyDown,
  className,
  style,
  onMouseDown,
  onTouchStart,
  onDoubleClick,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "ref" | "onKeyDown"> & {
  label: string;
  size: number;
  min: number;
  max: number | undefined;
  active: boolean;
  ahead: number;
  onFit: (overflow: number) => void;
  onStart: (event: React.MouseEvent | React.TouchEvent) => void;
  onRestore: () => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  // The width the last fit asked for: content still sticking out at it overflows at any
  // width (a negative margin), so it is left alone rather than widened for ever.
  const fitted = React.useRef(0);
  const fit = React.useRef(onFit);
  // What the header needs, read as a drag starts: the handle running ahead stops there.
  const [floor, setFloor] = React.useState<number>();
  const start = (
    event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
  ) => {
    if ("touches" in event) onTouchStart?.(event);
    else onMouseDown?.(event);
    if (event.defaultPrevented) return;
    const head = event.currentTarget.closest("th");
    setFloor(head ? headContent(head) : undefined);
    onStart(event);
  };
  const room = floor === undefined ? -Infinity : Math.min(0, floor - size);
  const shift = Math.max(ahead, Math.ceil(room));

  React.useLayoutEffect(() => {
    fit.current = onFit;
  });
  React.useLayoutEffect(() => {
    const head = ref.current?.closest("th");
    // A handle running ahead of its column counts as the cell's overflow: wait for the drop.
    if (!head || ahead !== 0) return;
    const overflow = headOverflow(head);
    if (overflow <= 0 || (fitted.current > 0 && size >= fitted.current)) return;
    fitted.current = size + overflow;
    fit.current(overflow);
  }, [size, ahead]);

  return (
    <div
      ref={ref}
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={Math.round(size * 100) / 100}
      aria-valuemin={min}
      // Omitted for a column with no maxSize rather than TanStack's 2^53 - 1 sentinel.
      aria-valuemax={max}
      aria-valuetext={`${Math.round(size)} pixels`}
      data-slot="data-table-column-resizer"
      data-resizing={active || undefined}
      onMouseDown={start}
      onTouchStart={start}
      onDoubleClick={(event) => {
        onDoubleClick?.(event);
        if (!event.defaultPrevented) onRestore();
      }}
      onKeyDown={onKeyDown}
      style={
        { "--dt-resize-offset": `${shift}px`, ...style } as React.CSSProperties
      }
      // A short tick shows where a column can be dragged, the whole edge while it is. Its
      // z-index keeps the next header's content off it and stays under pinned cells.
      className={cn(
        "absolute inset-y-0 end-0 z-1 w-2 translate-x-(--dt-resize-offset) cursor-col-resize rtl:-translate-x-(--dt-resize-offset) touch-none outline-none select-none after:absolute after:inset-y-2.5 after:end-0 after:w-0.5 after:rounded-full after:bg-border after:transition-colors hover:after:bg-muted-foreground focus-visible:after:bg-ring data-resizing:after:inset-y-0 data-resizing:after:bg-primary",
        className,
      )}
      {...props}
    />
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

// A header rendering the column's own header as FlexRender would, then the handle; a
// column without one keeps the table's default header (its accessor key).
function resizableHeader<
  TFeatures extends ResizingFeatures,
  TData extends RowData,
>(original: HeaderTemplate<TFeatures, TData> | undefined) {
  return function ResizableHeader(
    context: HeaderContext<TFeatures, TData, unknown>,
  ) {
    const template =
      original ??
      (context.table.getDefaultColumnDef().header as
        HeaderTemplate<TFeatures, TData> | undefined);

    return (
      <>
        {flexRender(template, context)}
        <DataTableColumnResizer header={context.header} />
      </>
    );
  };
}

// Gives every column, group columns' children too, a resize handle after its own header;
// a string header stays the column's label (meta.label) and, without an id or key, its id.
function withColumnResizer<
  TFeatures extends ResizingFeatures,
  TData extends RowData,
>(
  columns: ReadonlyArray<AnyValueColumnDef<TFeatures, TData>>,
): Array<AnyValueColumnDef<TFeatures, TData>> {
  return columns.map((column) => {
    const def = column as {
      id?: string;
      accessorKey?: unknown;
      header?: HeaderTemplate<TFeatures, TData>;
      meta?: { label?: string };
      columns?: ReadonlyArray<AnyValueColumnDef<TFeatures, TData>>;
    };
    const label = typeof def.header === "string" ? def.header : undefined;
    const keyless = def.id === undefined && def.accessorKey === undefined;

    return {
      ...column,
      header: resizableHeader(def.header),
      ...(label && keyless && { id: label }),
      ...(label && { meta: { label, ...def.meta } }),
      ...(def.columns && { columns: withColumnResizer(def.columns) }),
    } as AnyValueColumnDef<TFeatures, TData>;
  });
}

export {
  resizingFeatures,
  resizingOptions,
  DataTableColumnResizer,
  withColumnResizer,
};

export type { DataTableColumnResizerProps };
