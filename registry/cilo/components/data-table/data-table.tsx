"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import type {
  Cell,
  Column,
  Header,
  Row,
  RowData,
  TableFeatures,
  TableState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  getColumnMeta,
  type DataTableCellComponent,
  type DataTableColumn,
  type DataTableFeatures,
  type DataTableHeaderComponent,
  type DataTableInstance,
  type DataTableReactTable,
  type DataTableRowComponent,
  type DataTableTableComponent,
  isRowHeaderCell,
  withoutCellState,
} from "@/components/ui/cilo/data-table/data-table-types";

// The core reads every table, row, cell and header with the widened features and rows.
type CoreTable = DataTableInstance<RowData>;
type CoreRow = Row<DataTableFeatures, RowData>;
type CoreCell = Cell<DataTableFeatures, RowData, unknown>;
type CoreHeader = Header<DataTableFeatures, RowData, unknown>;
type CoreState = TableState<DataTableFeatures>;
// A bare slot takes what ComponentProps of a core part gives: any table's, with its features.
type SlotRow = Row<TableFeatures, RowData>;
type SlotCell = Cell<TableFeatures, RowData, unknown>;
type SlotHeader = Header<TableFeatures, RowData, unknown>;

interface DataTableProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
> extends Omit<React.ComponentProps<"div">, "children"> {
  table: DataTableReactTable<TFeatures, TData>;
  // Rendered inside the table; DataTableHeader, DataTableBody and DataTableFooter by default.
  children?: React.ReactNode;
  // Keeps the header in view while the table scrolls inside a bounded height; a
  // DataTableHeader in custom children reads it too, unless given its own sticky.
  stickyHeader?: boolean;
  // Names the scrolling container and makes it a focusable region, so keys can scroll it.
  scrollLabel?: string;
  // The stock TableCaption, drawn first in the table with default or custom children.
  caption?: React.ReactNode;
  // Attributes for the stock <table> itself, e.g. a grid role and its accessible name.
  tableProps?: DataTableTableProps;
  // The <table> element of the owner's, for its classes (table-fixed, a minimum width).
  tableComponent?: DataTableTableComponent;
  // The rounded border around the table; false for a table inside a card or a pane.
  frame?: boolean;
  // A rule between the columns, the stock border after every column but the last.
  columnLines?: boolean;
  // Heads, rows and cells drawn through the owner's components, typed by this table or bare,
  // e.g. one wrapping DataTableRow with its own classes; define them outside render.
  headerComponent?:
    | DataTableHeaderComponent<NoInfer<TFeatures>, NoInfer<TData>>
    | DataTableHeaderComponent;
  rowComponent?:
    | DataTableRowComponent<NoInfer<TFeatures>, NoInfer<TData>>
    | DataTableRowComponent;
  cellComponent?:
    | DataTableCellComponent<NoInfer<TFeatures>, NoInfer<TData>>
    | DataTableCellComponent;
  // A full-width row under a row: under an expanded one when the table can expand rows.
  renderSubRow?: (
    row: Row<NoInfer<TFeatures>, NoInfer<TData>>,
  ) => React.ReactNode;
  // A pointer shortcut on each row, which takes no focus: a control in the row offers the
  // same action to the keyboard, e.g. the expand button or a link in a cell.
  onRowClick?: (
    row: Row<NoInfer<TFeatures>, NoInfer<TData>>,
    event: React.MouseEvent<HTMLTableRowElement>,
  ) => void;
  // What the body shows when no row is left, shadcn's "No results." by default.
  empty?: React.ReactNode;
}

// No className: classes the CLI must prefix stay literal in JSX, never in data passed down.
type DataTableTableProps = Omit<
  React.ComponentProps<"table">,
  "children" | "ref" | "style" | "className"
> & { [attribute: `data-${string}`]: string | number | boolean | undefined };

// DataTable's slots as its context holds them, for any table's rows.
interface DataTableSlots {
  stickyHeader?: boolean;
  columnLines?: boolean;
  headerComponent?: DataTableHeaderComponent;
  rowComponent?: DataTableRowComponent;
  cellComponent?: DataTableCellComponent;
  renderSubRow?: (row: SlotRow) => React.ReactNode;
  onRowClick?: (
    row: SlotRow,
    event: React.MouseEvent<HTMLTableRowElement>,
  ) => void;
  empty?: React.ReactNode;
}

interface DataTableContextValue {
  table: CoreTable;
  // The stock <table>; its parent, the stock table container, is what scrolls.
  tableRef: React.RefObject<HTMLTableElement | null>;
  // The same <table> as state: null until it mounts, then a re-render, so an effect that
  // lists it runs once the table is there (tableRef is still null in children's first effects).
  tableElement: HTMLTableElement | null;
  slots: DataTableSlots;
  // Scrolls a row the body holds but has not drawn into view, true when it will be drawn: a
  // virtual body sets it, any other body draws every row it holds.
  revealRow: React.RefObject<((rowId: string) => boolean) | null>;
}

const DataTableContext = React.createContext<DataTableContextValue | null>(
  null,
);

function useDataTableContext(): DataTableContextValue {
  const context = React.useContext(DataTableContext);
  if (!context) {
    throw new Error("Data table parts must be rendered inside <DataTable>.");
  }

  return context;
}

type DataTableCoreContextValue = Omit<DataTableContextValue, "tableElement">;

const CoreContext = React.createContext<DataTableCoreContextValue | null>(null);

// The same context without tableElement: the <table> mounting re-renders only the parts that
// read the element. Its table is the one the owner passed this render, options and all.
function useDataTableCoreContext(): DataTableCoreContextValue {
  const context = React.useContext(CoreContext);
  if (!context) {
    throw new Error("Data table parts must be rendered inside <DataTable>.");
  }

  return context;
}

// What a part drawn per head or cell reads besides its table, which it takes off its cell or
// column: the same object across owner renders while the slots and renderer options are.
interface DataTablePartContextValue {
  tableRef: React.RefObject<HTMLTableElement | null>;
  revealRow: React.RefObject<((rowId: string) => boolean) | null>;
  slots: DataTableSlots;
  // A token, new only when an option a renderer may read changes: a part selects it in its
  // subscription to redraw on that change, and reads the options themselves off its table.
  optionsKey: unknown;
}

const PartContext = React.createContext<DataTablePartContextValue | null>(null);

function useDataTablePartContext(): DataTablePartContextValue {
  const context = React.useContext(PartContext);
  if (!context) {
    throw new Error("Data table parts must be rendered inside <DataTable>.");
  }

  return context;
}

// The slots alone, for what is drawn per row: useTable gives a new table object for each new
// options object, which reaches the body but never a memoised row.
const SlotsContext = React.createContext<DataTableSlots | null>(null);

function useSlots(): DataTableSlots {
  const slots = React.useContext(SlotsContext);
  if (!slots) {
    throw new Error("Data table parts must be rendered inside <DataTable>.");
  }

  return slots;
}

// Whether the table draws a rule between its columns.
function useColumnLines(): boolean {
  return React.useContext(SlotsContext)?.columnLines ?? false;
}

// The table a row, cell or column belongs to: the one instance behind each object useTable
// gives, its options current, so a part memoised on its row, cell or header can read it.
function tableOf(part: { table: unknown }): CoreTable {
  return part.table as CoreTable;
}

// The owner's columns: new ones give a row's cells anew (its own row object stays), so a
// memoised row and its sub-row draw again by them and by the owner's options too.
const ColumnsContext = React.createContext<unknown>(null);

// The owner's options a row, head, cell or footer may read (meta as shadcn's updateData,
// enableRowSelection…): their subscriptions carry them, so a memoised one redraws on a change.
const OwnerOptionsContext = React.createContext<object | null>(null);

// Options TanStack alone reads: columns (new ones give new headers and cells), row ids and
// sub-rows (read building rows), and what it keeps from construction (features, atoms…).
const TABLE_ONLY_OPTIONS = new Set([
  "state",
  "initialState",
  "columns",
  "getRowId",
  "getSubRows",
  "features",
  "atoms",
]);

// An option only the table's calls read, a handler too (onCellEdit), never a renderer; data
// counts, as a head or footer may read the rows (a select-all box, a total) on the same header.
function isCallOption(key: string) {
  return TABLE_ONLY_OPTIONS.has(key) || /^on[A-Z]/.test(key);
}

function rendererOptions(options: object) {
  return Object.entries(options).filter(([key]) => !isCallOption(key));
}

function sameRendererOptions(held: object, next: object) {
  const before = rendererOptions(held);
  const after = new Map(rendererOptions(next));

  return (
    before.length === after.size &&
    before.every(
      ([key, value]) => after.has(key) && Object.is(after.get(key), value),
    )
  );
}

// The owner's options, the same object while every option a renderer reads stays the same, so
// an owner render with new but equal options (or a new state) redraws no head, cell or footer.
function useOwnerOptions(options: object): object {
  const [held, setHeld] = React.useState(options);
  if (held === options || sameRendererOptions(held, options)) return held;
  setHeld(options);

  return options;
}

const SORT = { asc: "ascending", desc: "descending" } as const;

// Whether the table registered the feature that adds `api`: v9 sets it on the prototype.
function hasApi(target: object, api: string): boolean {
  return api in target;
}

function leafColumns(table: CoreTable) {
  return hasApi(table, "getVisibleLeafColumns")
    ? table.getVisibleLeafColumns()
    : table.getAllLeafColumns();
}

// Whether the table's pinned columns are released: too wide for their scroll container, they
// keep their place and scroll with the rest (pinsLackRoom).
const PinsReleasedContext = React.createContext(false);

// The width and pinned edge of cells over these leaf columns, for ColumnHead's and ColumnCell's
// CSS variables. The offset needs columnSizingFeature: without it a pinned column scrolls.
function columnLayout(
  columns: DataTableColumn<RowData>[],
  size: number | undefined,
  released: boolean,
  // How many columns a body cell spans from its own, with cell spanning.
  span = 1,
) {
  const sides = columns.map((column) =>
    hasApi(column, "getIsPinned") ? column.getIsPinned() : false,
  );
  // A group over pinned and unpinned leaves scrolls: only one wholly pinned to a side sticks.
  const pinned = sides.every((side) => side === sides[0])
    ? sides[0] || undefined
    : undefined;
  // TanStack offsets leaves only: a group sticks where its first or last leaf does.
  const first = columns[0];
  const last = columns[columns.length - 1];

  // A released cell stays a layer for its backdrop and takes no edge to stick at.
  const edge = (offset: number) => (released ? "auto" : `${offset}px`);
  // Whether the cell ends at the last shown column, which draws no rule after it.
  const leaves = last ? leafColumns(tableOf(last)) : [];
  const index = last ? leaves.findIndex((leaf) => leaf.id === last.id) : -1;

  return {
    pinned,
    released: (pinned && released) || undefined,
    lastColumn: (index >= 0 && index + span >= leaves.length) || undefined,
    size: size === undefined ? undefined : `${size}px`,
    start:
      pinned === "start" && first && hasApi(first, "getStart")
        ? edge(first.getStart("start"))
        : undefined,
    end:
      pinned === "end" && last && hasApi(last, "getAfter")
        ? edge(last.getAfter("end"))
        : undefined,
  };
}

// The leaf columns under a head or footer cell, in its order; a leaf's is its own column.
function headerColumns(header: CoreHeader) {
  return header
    .getLeafHeaders()
    .filter((leaf) => leaf.subHeaders.length === 0)
    .map((leaf) => leaf.column);
}

// With columnLines, a cell that sticks is `ruled`: its backdrop draws the rule, since the
// collapsed table's border stays behind; `lastColumn` drops it after the last shown column.
interface ColumnRule {
  ruled?: boolean;
  lastColumn?: boolean;
}

// A column's head and cells: the core's classes stay literal in className, where shadcn add's
// tw prefix transform reaches them (it skips a class held in a variable).
function ColumnHead({
  ruled,
  lastColumn,
  className,
  ...props
}: ColumnRule & React.ComponentProps<typeof TableHead>) {
  const lines = useColumnLines();

  return (
    <TableHead
      data-last-column={lines && lastColumn ? "" : undefined}
      className={cn(
        "w-(--dt-size) data-pinned:z-10 data-[align=center]:text-center data-[align=end]:text-end data-[align=start]:text-start data-[pinned=end]:sticky data-[pinned=end]:end-(--dt-end) data-[pinned=start]:sticky data-[pinned=start]:start-(--dt-start)",
        lines && "group/data-table-cell",
        lines && !ruled && "border-e data-last-column:border-e-0",
        className,
      )}
      {...props}
    />
  );
}

function ColumnCell({
  ruled,
  lastColumn,
  className,
  ...props
}: ColumnRule & React.ComponentProps<typeof TableCell>) {
  const lines = useColumnLines();

  return (
    <TableCell
      data-last-column={lines && lastColumn ? "" : undefined}
      className={cn(
        "w-(--dt-size) data-pinned:z-10 data-[align=center]:text-center data-[align=end]:text-end data-[align=start]:text-start data-[pinned=end]:sticky data-[pinned=end]:end-(--dt-end) data-[pinned=start]:sticky data-[pinned=start]:start-(--dt-start)",
        lines && "group/data-table-cell",
        lines && !ruled && "border-e data-last-column:border-e-0",
        className,
      )}
      {...props}
    />
  );
}

// A body cell, or in a column that names its rows a row header scoped to its row. Each branch
// is a static element, so @shadcn/lint follows a class given to DataTableCell to the primitive.
function ColumnBodyCell({
  rowHeader,
  className,
  ...props
}: { rowHeader?: boolean } & ColumnRule &
  React.ComponentProps<typeof TableCell>) {
  if (!rowHeader) return <ColumnCell className={className} {...props} />;

  return (
    <ColumnHead
      scope="row"
      className={className}
      {...(props as React.ComponentProps<typeof TableHead>)}
    />
  );
}

// The stock Table, or the owner's tableComponent standing in for it.
function FrameTable({
  component: Component,
  ...props
}: { component?: DataTableTableComponent } & React.ComponentProps<
  typeof Table
>) {
  if (Component) return <Component {...props} />;

  return <Table {...props} />;
}

// A pinned or stuck cell is opaque, the page's or a stock Card's colour, so what scrolls under
// it stays hidden. Children are colour layers over it; `tinted` repeats the stock row's tints.
function Backdrop({
  className,
  tinted,
  ruled,
  children,
}: {
  className?: string;
  tinted?: boolean;
  // A ruled cell's (ColumnRule): it draws the column's rule, which sticks with the cell.
  ruled?: boolean;
  children?: React.ReactNode;
}) {
  const lines = useColumnLines();

  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-0 -z-10 bg-background in-data-[slot=card]:bg-card",
        ruled &&
          lines &&
          "border-e group-data-last-column/data-table-cell:border-e-0",
        className,
      )}
    >
      {children}
      {tinted && (
        <span className="absolute inset-0 transition-colors group-hover/data-table-row:bg-muted/50 group-has-aria-expanded/data-table-row:bg-muted/50 group-data-[state=selected]/data-table-row:bg-muted" />
      )}
    </span>
  );
}

// The slices the table's total width is read from, when columns have sizes.
function sizingState(state: CoreState) {
  const {
    columnSizing,
    columnVisibility,
    columnOrder,
    columnPinning,
    grouping,
    columnResizing,
  } = state;

  return {
    columnSizing,
    columnVisibility,
    columnOrder,
    columnPinning,
    grouping,
    // The column a drag resizes: the pins' release waits for its drop.
    resizing: columnResizing?.isResizingColumn,
  };
}

// The leaf header of each drawn column, in order: a fixed layout reads widths off the first
// row, where a group header would split its width evenly, so a colgroup sizes each column.
function leafHeaders(table: CoreTable) {
  const groups = table.getHeaderGroups();

  return groups[groups.length - 1]?.headers ?? [];
}

// Whether the pinned columns leave their scroll container less than the narrowest unpinned
// data column needs (with none unpinned: are wider than it): the rest could never be seen.
function pinsLackRoom(table: CoreTable, width: number) {
  // While a column is dragged its width as the drag began counts: a release would move the
  // pinned column from under the pointer, so it waits for the drop.
  const resizing = table.store.state.columnResizing;
  const starts = new Map(
    resizing?.isResizingColumn ? resizing.columnSizingStart : [],
  );
  let pinned = 0;
  let data: number | undefined;
  let control: number | undefined;
  for (const header of leafHeaders(table)) {
    const { column } = header;
    const size = starts.get(column.id) ?? header.getSize();
    if (hasApi(column, "getIsPinned") && column.getIsPinned()) pinned += size;
    // A column of controls alone (select, actions) is no room for the data to be read in.
    else if (column.accessorFn) data = Math.min(data ?? size, size);
    else control = Math.min(control ?? size, size);
  }
  const needed = data ?? control ?? 0;

  // A container not laid out (a server render, a hidden tab) has no width to judge by.
  return pinned > 0 && width > 0 && width - pinned < needed;
}

// Hands the cells whether the pinned columns are released. As that changes the focused
// control moves with its column: it is brought back into view.
function PinsReleased({
  table,
  released,
  children,
}: {
  table: HTMLTableElement | null;
  released: boolean;
  children: React.ReactNode;
}) {
  const drawn = React.useRef(released);

  React.useLayoutEffect(() => {
    if (drawn.current === released) return;
    drawn.current = released;
    const focused = table?.ownerDocument.activeElement;
    if (!focused || !table.contains(focused)) return;
    // Missing where nothing is laid out.
    focused.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [table, released]);

  return (
    <PinsReleasedContext.Provider value={released}>
      {children}
    </PinsReleasedContext.Provider>
  );
}

// The scroll container's width, read before the first paint and again as it resizes; 0 while
// it is not laid out, and for a table that asks for none.
function useScrollerWidth(table: HTMLTableElement | null) {
  const [width, setWidth] = React.useState(0);

  React.useLayoutEffect(() => {
    const scroller = table?.parentElement;
    if (!scroller) return;
    const measure = () => setWidth(scroller.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    // Drawn at once, as the stuck header's size is: no frame with the pins over the columns.
    const resize = new ResizeObserver(() => flushSync(measure));
    resize.observe(scroller);

    return () => resize.disconnect();
  }, [table]);

  return width;
}

// With sized columns the table is laid out fixed at their total width, so a resized column
// keeps exactly its size; the stock container scrolls what overflows.
function DataTableFrame({
  tableRef,
  tableProps,
  component,
  caption,
  frame,
  children,
}: {
  tableRef: React.Ref<HTMLTableElement>;
  tableProps?: DataTableTableProps;
  component?: DataTableTableComponent;
  caption?: React.ReactNode;
  frame?: boolean;
  children: React.ReactNode;
}) {
  const { table, tableElement } = useDataTableContext();
  // Only pinned columns that stick, sized ones, are measured against their container.
  const pins =
    hasApi(table, "getTotalSize") && hasApi(table, "getIsSomeColumnsPinned");
  const width = useScrollerWidth(pins ? tableElement : null);
  // Inside the frame's border the caption keeps the stock gap below it too.
  const tableCaption = caption != null && caption !== false && (
    <TableCaption className={cn(frame && "mb-4")}>{caption}</TableCaption>
  );
  if (!hasApi(table, "getTotalSize")) {
    return (
      <FrameTable component={component} {...tableProps} ref={tableRef}>
        {tableCaption}
        {/* Its own answer, not that of a released table it may be nested in. */}
        <PinsReleasedContext.Provider value={false}>
          {children}
        </PinsReleasedContext.Provider>
      </FrameTable>
    );
  }

  return (
    <table.Subscribe selector={sizingState}>
      {() => (
        <FrameTable
          component={component}
          ref={tableRef}
          data-sized=""
          style={
            {
              "--dt-table-size": `${table.getTotalSize()}px`,
            } as React.CSSProperties
          }
          className="w-(--dt-table-size) table-fixed"
          {...tableProps}
        >
          {tableCaption}
          <colgroup>
            {leafHeaders(table).map((header) => (
              <col
                key={header.id}
                style={
                  {
                    "--dt-size": `${header.getSize()}px`,
                  } as React.CSSProperties
                }
                className="w-(--dt-size)"
              />
            ))}
          </colgroup>
          <PinsReleased
            table={tableElement}
            released={pinsLackRoom(table, width)}
          >
            {children}
          </PinsReleased>
        </FrameTable>
      )}
    </table.Subscribe>
  );
}

// The stock Table gives its scrolling container no props, so a label makes that div a
// focusable named region here, without forking the primitive; unmount takes it back.
function useScrollRegion(table: HTMLTableElement | null, label?: string) {
  React.useLayoutEffect(() => {
    const scroller = table?.parentElement;
    if (!scroller || !label) return;
    scroller.setAttribute("tabindex", "0");
    scroller.setAttribute("role", "region");
    scroller.setAttribute("aria-label", label);

    return () => {
      scroller.removeAttribute("tabindex");
      scroller.removeAttribute("role");
      scroller.removeAttribute("aria-label");
    };
  }, [table, label]);
}

// The stock focus ring's width: a control is brought clear with its ring.
const FOCUS_RING = 3;

// How far to scroll so a box from `start` to `end` clears what is stuck up to `from` and from
// `to` on; its top or left edge wins where the room between them is too small for both.
function clearance(start: number, end: number, from: number, to: number) {
  const first = start - FOCUS_RING;
  const last = end + FOCUS_RING;
  if (first < from) return first - from;

  return last > to ? Math.min(last - to, first - from) : 0;
}

// The row of this table a node is in: a row of a table nested in a cell is passed over.
function ownRow(table: HTMLTableElement, node: Element) {
  let row = node.closest("tr");
  while (row && row.closest("table") !== table) {
    row = row.parentElement?.closest("tr") ?? null;
  }

  return row;
}

// The edge a pinned body or cell is stuck to: none while it is released and scrolls.
function stuckTo(element: Element) {
  return element.hasAttribute("data-released")
    ? null
    : element.getAttribute("data-pinned");
}

// The scroll that brings a box in a scrolling body clear of the sticky header and the pinned
// rows; a box in the header, the footer or a stuck pinned body is never under them.
function blockClearance(
  table: HTMLTableElement,
  row: HTMLTableRowElement,
  box: DOMRect,
) {
  const section = row.parentElement;
  const head = table.tHead;
  if (!section || section === head || section === table.tFoot) return 0;
  if (stuckTo(section)) return 0;
  let from = head?.hasAttribute("data-sticky")
    ? head.getBoundingClientRect().bottom
    : -Infinity;
  let to = Infinity;
  for (const body of Array.from(table.tBodies)) {
    const pinned = stuckTo(body);
    const edges = pinned ? body.getBoundingClientRect() : null;
    if (edges && pinned === "top") from = Math.max(from, edges.bottom);
    if (edges && pinned === "bottom") to = Math.min(to, edges.top);
  }

  return clearance(box.top, box.bottom, from, to);
}

// The same across: clear of the stuck pinned cells of the box's own row, which a box in one of
// them, or in a row with none (a detail row), is never under.
function inlineClearance(
  row: HTMLTableRowElement,
  node: Element,
  box: DOMRect,
) {
  const cells = Array.from(row.cells);
  const own = cells.find((cell) => cell.contains(node));
  if (!own || stuckTo(own)) return 0;
  // Start-pinned cells sit on the left edge, or on the right one in a right-to-left table.
  const rtl = getComputedStyle(row).direction === "rtl";
  let from = -Infinity;
  let to = Infinity;
  for (const cell of cells) {
    const pinned = stuckTo(cell);
    if (!pinned) continue;
    const edges = cell.getBoundingClientRect();
    if ((pinned === "start") !== rtl) from = Math.max(from, edges.right);
    else to = Math.min(to, edges.left);
  }

  return clearance(box.left, box.right, from, to);
}

// The browser scrolls a focused control into the container's box, where the sticky header, the
// pinned rows and the pinned columns still cover it: keyboard focus is brought clear of them.
function useFocusClearance(table: HTMLTableElement | null) {
  React.useEffect(() => {
    const scroller = table?.parentElement;
    if (!table || !scroller) return;
    const page = scroller.ownerDocument;
    // Focus a press gives stays put until a key is used: a control moved from under the
    // pointer would lose its click.
    let pressed = false;
    const press = () => {
      pressed = true;
    };
    const key = () => {
      pressed = false;
    };
    const reveal = (event: FocusEvent) => {
      const target = event.target as Element;
      const row = pressed ? null : ownRow(table, target);
      if (!row) return;
      const box = target.getBoundingClientRect();
      const down = blockClearance(table, row, box);
      const across = inlineClearance(row, target, box);
      if (down !== 0) scroller.scrollTop += down;
      if (across !== 0) scroller.scrollLeft += across;
    };
    scroller.addEventListener("mousedown", press, true);
    page.addEventListener("keydown", key, true);
    scroller.addEventListener("focusin", reveal);

    return () => {
      scroller.removeEventListener("mousedown", press, true);
      page.removeEventListener("keydown", key, true);
      scroller.removeEventListener("focusin", reveal);
    };
  }, [table]);
}

// The pages a known count gives, or null: a server table that says neither pageCount nor a
// rowCount of 0 or more has no last page to fall back to.
function knownPageCount(table: CoreTable): number | null {
  const { manualPagination, pageCount, rowCount } = table.options;
  if (
    manualPagination &&
    pageCount == null &&
    (rowCount == null || rowCount < 0)
  )
    return null;
  const count = table.getPageCount();

  return count > 0 ? count : null;
}

// Moves a page past the end (rows deleted from the last page, a stale ?page= link) to the
// last page, once the count is known; the URL state hears it through onPaginationChange.
function ClampPage({
  table,
  pageIndex,
}: {
  table: CoreTable;
  pageIndex: number;
}) {
  const count = knownPageCount(table);

  React.useLayoutEffect(() => {
    if (count !== null && pageIndex > count - 1) table.setPageIndex(count - 1);
  }, [table, count, pageIndex]);

  return null;
}

// Re-read on every render too, since the rows (the owner's data) are not table state.
function PageClamp() {
  const { table } = useDataTableCoreContext();
  if (!hasApi(table, "getPageCount")) return null;

  return (
    <table.Subscribe selector={bodyState}>
      {(state) => (
        <ClampPage table={table} pageIndex={state.pagination?.pageIndex ?? 0} />
      )}
    </table.Subscribe>
  );
}

// Whether a resized column keeps its width until the release (TanStack's default mode), its
// handle running ahead of it meanwhile: the frame then leaves it the container's width to run in.
function resizesOnRelease(table: CoreTable) {
  return (
    hasApi(table, "setColumnResizing") &&
    table.options.columnResizeMode !== "onChange"
  );
}

// Renders whatever the table was built with: a feature's API is looked up on the row or
// column itself, so selection, sorting, sizing and pinning need no flag here.
function DataTable<TFeatures extends TableFeatures, TData extends RowData>({
  table: source,
  children,
  stickyHeader,
  scrollLabel,
  caption,
  tableProps,
  tableComponent,
  frame = true,
  columnLines,
  headerComponent,
  rowComponent,
  cellComponent,
  renderSubRow,
  onRowClick,
  empty,
  className,
  ...props
}: DataTableProps<TFeatures, TData>) {
  const tableRef = React.useRef<HTMLTableElement>(null);
  const [tableElement, setTableElement] =
    React.useState<HTMLTableElement | null>(null);
  const setTable = React.useCallback((element: HTMLTableElement | null) => {
    tableRef.current = element;
    setTableElement(element);
  }, []);
  const revealRow = React.useRef<((rowId: string) => boolean) | null>(null);
  useScrollRegion(tableElement, scrollLabel);
  useFocusClearance(tableElement);
  // The context serves parts of any row type, so the row type is widened with the features.
  const table = source as unknown as CoreTable;
  const owner = useOwnerOptions(source.options);
  // Kept while the slots are the same, so a memoised row is drawn again only by what it reads:
  // its slices of the state and the owner's options.
  const slots = React.useMemo(
    () =>
      ({
        stickyHeader,
        columnLines,
        headerComponent,
        rowComponent,
        cellComponent,
        renderSubRow,
        onRowClick,
        empty,
      }) as unknown as DataTableSlots,
    [
      stickyHeader,
      columnLines,
      headerComponent,
      rowComponent,
      cellComponent,
      renderSubRow,
      onRowClick,
      empty,
    ],
  );
  const core = React.useMemo<DataTableCoreContextValue>(
    () => ({ table, tableRef, revealRow, slots }),
    [table, slots],
  );
  const context = React.useMemo<DataTableContextValue>(
    () => ({ ...core, tableElement }),
    [core, tableElement],
  );
  const part = React.useMemo<DataTablePartContextValue>(
    () => ({ tableRef, revealRow, slots, optionsKey: owner }),
    [slots, owner],
  );
  // Kept too, so the <table> mounting (tableElement) does not draw the header and body again.
  const content = React.useMemo(
    () => (
      <DataTableFrame
        tableRef={setTable}
        tableProps={tableProps}
        component={tableComponent}
        caption={caption}
        frame={frame}
      >
        {children ?? (
          <>
            <DataTableHeader />
            <DataTableBody />
            <DataTableFooter />
          </>
        )}
      </DataTableFrame>
    ),
    [setTable, tableProps, tableComponent, caption, frame, children],
  );

  return (
    <div
      data-slot="data-table"
      // With sized columns the table has its own width, and the frame is drawn around that. The
      // focused scroll region shows the stock ring on it, as its own outline lies under pinned cells.
      className={cn(
        "flex flex-col overflow-hidden",
        frame && "rounded-md border",
        hasApi(table, "getTotalSize") &&
          !resizesOnRelease(table) &&
          "w-fit max-w-full",
        scrollLabel &&
          "has-[>[data-slot=table-container]:focus-visible]:border-ring has-[>[data-slot=table-container]:focus-visible]:ring-3 has-[>[data-slot=table-container]:focus-visible]:ring-ring/50 *:data-[slot=table-container]:outline-none",
        className,
      )}
      {...props}
    >
      <CoreContext.Provider value={core}>
        <DataTableContext.Provider value={context}>
          <PageClamp />
          <PartContext.Provider value={part}>
            <SlotsContext.Provider value={slots}>
              <ColumnsContext.Provider value={source.options.columns}>
                <OwnerOptionsContext.Provider value={owner}>
                  {content}
                </OwnerOptionsContext.Provider>
              </ColumnsContext.Provider>
            </SlotsContext.Provider>
          </PartContext.Provider>
        </DataTableContext.Provider>
      </CoreContext.Provider>
    </div>
  );
}

// The slices a header reads: of the column-resizing drag only which column it moves, so
// a drag's every step reaches the resizer alone.
function headerState(state: CoreState) {
  const { columnResizing, ...slices } = withoutCellState(state);

  return { ...slices, resizing: columnResizing?.isResizingColumn };
}

// The slices the row model is built from; a row subscribes to its own selection, a cell to
// its column's size, so a resize step redraws the cells alone.
function bodyState(state: CoreState) {
  const slices = withoutCellState(state);
  delete slices.columnResizing;
  delete slices.columnSizing;
  delete slices.rowSelection;

  return slices;
}

// Whether the header around a head is stuck, for a headerComponent that passes only `header`.
const HeaderStickyContext = React.createContext(false);

function DataTableHeader({
  sticky: own,
  className,
  ...props
}: {
  // Overrides DataTable's stickyHeader when set.
  sticky?: boolean;
} & Omit<React.ComponentProps<typeof TableHeader>, "children">) {
  const { table, slots } = useDataTableCoreContext();
  const sticky = own ?? slots.stickyHeader ?? false;
  const HeadComponent = slots.headerComponent ?? MemoHead;

  return (
    <HeaderStickyContext.Provider value={sticky}>
      <table.Subscribe selector={headerState}>
        {() => (
          <TableHeader
            data-sticky={sticky || undefined}
            className={cn(sticky && "sticky top-0 z-30", className)}
            {...props}
          >
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="group/data-table-row">
                {headerGroup.headers.map((header) => (
                  <HeadComponent
                    key={header.id}
                    header={header as unknown as SlotHeader}
                    sticky={sticky}
                  />
                ))}
              </TableRow>
            ))}
          </TableHeader>
        )}
      </table.Subscribe>
    </HeaderStickyContext.Provider>
  );
}

// ARIA names one sorted header at a time: the head of the first sort key, never a group's
// placeholder above it.
function primarySort(header: CoreHeader): boolean {
  const { column } = header;
  if (header.isPlaceholder) return false;

  return !hasApi(column, "getSortIndex") || column.getSortIndex() === 0;
}

// Each head, cell and sub-row subscribes to what it reads itself, so it stays current when
// memoised (the React Compiler) while the row or header around it does not render.
function DataTableHead<TFeatures extends TableFeatures, TData extends RowData>({
  header: given,
  sticky: own,
  className,
  style,
  children,
  ...props
}: {
  header: Header<TFeatures, TData, unknown>;
  // A stuck head paints a backdrop and a bottom border; the header around it says by default.
  sticky?: boolean;
} & React.ComponentProps<typeof TableHead>) {
  // Throws outside a DataTable, as every part does.
  useSlots();
  const owner = React.useContext(OwnerOptionsContext);
  const stuck = React.useContext(HeaderStickyContext);
  const released = React.useContext(PinsReleasedContext);
  const sticky = own ?? stuck;
  // The given header's type is widened like the table's, once.
  const header = given as unknown as CoreHeader;
  const { column } = header;
  const table = tableOf(column);

  return (
    <table.Subscribe selector={(state) => ({ ...headerState(state), owner })}>
      {() => {
        const meta = getColumnMeta(column);
        const sorted = hasApi(column, "getIsSorted")
          ? column.getIsSorted()
          : false;
        const resizable = hasApi(column, "getIsResizing");
        const layout = columnLayout(
          headerColumns(header),
          hasApi(header, "getSize") ? header.getSize() : undefined,
          released,
        );

        return (
          <ColumnHead
            colSpan={header.colSpan}
            // The label names the column alone, not the controls drawn in its head.
            aria-label={header.isPlaceholder ? undefined : meta.label}
            aria-sort={sorted && primarySort(header) ? SORT[sorted] : undefined}
            data-align={meta.align}
            data-pinned={layout.pinned}
            data-released={layout.released && ""}
            data-resizing={(resizable && column.getIsResizing()) || undefined}
            ruled={Boolean(layout.pinned) || sticky}
            lastColumn={layout.lastColumn}
            style={
              {
                "--dt-size": layout.size,
                "--dt-start": layout.start,
                "--dt-end": layout.end,
                ...style,
              } as React.CSSProperties
            }
            className={cn((sticky || resizable) && "relative", className)}
            {...props}
          >
            {(sticky || layout.pinned) && (
              <Backdrop
                className={cn(sticky && "border-b")}
                tinted={Boolean(layout.pinned)}
                ruled
              />
            )}
            {children ??
              (header.isPlaceholder ? null : (
                <table.FlexRender header={header} />
              ))}
          </ColumnHead>
        );
      }}
    </table.Subscribe>
  );
}

// The default head, memoised: the header drawn again for a new table object skips it, while
// its own subscription keeps it current.
const MemoHead = React.memo(DataTableHead);

function rowCells(row: CoreRow) {
  if (hasApi(row, "getVisibleCells")) return row.getVisibleCells();
  // Pinning without visibility: its start, center and end cells keep the header's order.
  if (hasApi(row, "getStartVisibleCells")) {
    return [
      ...row.getStartVisibleCells(),
      ...row.getCenterVisibleCells(),
      ...row.getEndVisibleCells(),
    ];
  }

  return row.getAllCells();
}

// What renderSubRow draws under a row now: nothing under a collapsed row of a table whose
// rows expand.
function subRowContent(row: CoreRow, slots: DataTableSlots) {
  if (!slots.renderSubRow) return null;
  if (hasApi(row, "getIsExpanded") && !row.getIsExpanded()) return null;
  const content = slots.renderSubRow(row as unknown as SlotRow);

  return content === false || content === undefined ? null : content;
}

// Whether renderSubRow draws a row under this one now, for a virtual body that counts them.
function hasSubRowContent<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>, slots: DataTableSlots) {
  return subRowContent(row as unknown as CoreRow, slots) !== null;
}

// Row spans a body changes from the table's own: keyed by row and column id.
type RowSpans = Map<string, number> | null;

const RowSpansContext = React.createContext<RowSpans>(null);

function spanKey(rowId: string, columnId: string) {
  return `${rowId}\u0000${columnId}`;
}

// Every cell of the spanning columns one row high, so none is covered and none reaches into
// a row its run does not hold.
function oneRowSpans(rows: CoreRow[], columns: string[]): RowSpans {
  const spans = new Map<string, number>();
  for (const row of rows) {
    for (const columnId of columns) spans.set(spanKey(row.id, columnId), 1);
  }

  return spans;
}

// The table's row spans cut where the drawn rows end (a virtual window) and after a row
// with a sub-row: the cell starting a part takes the rest of the run within it.
function cutRowSpans(
  table: CoreTable,
  rows: CoreRow[],
  slots: DataTableSlots,
): RowSpans {
  if (rows.length === 0 || !hasApi(table, "getCellSpanIndex")) return null;
  const index = table.getCellSpanIndex();
  const columns = Object.keys(index.rowSpans);
  if (columns.length === 0) return null;
  const first = index.rows.indexOf(rows[0]!);
  // Rows that are not one unbroken stretch of the index, in its order, span one row each.
  if (
    first === -1 ||
    rows.some((row, offset) => index.rows[first + offset] !== row)
  ) {
    return oneRowSpans(rows, columns);
  }
  const ends: number[] = [];
  rows.forEach((row, offset) => {
    const last = offset === rows.length - 1;
    if (last || subRowContent(row, slots) !== null) {
      ends.push(first + offset + 1);
    }
  });
  const cut = new Map<string, number>();
  for (const columnId of columns) {
    const spans = index.rowSpans[columnId]!;
    let start = first;
    for (const end of ends) {
      let position = start;
      while (position < end) {
        let anchor = position;
        while (spans[anchor] === 0 && anchor > 0) anchor -= 1;
        const runEnd = anchor + Math.max(spans[anchor]!, 1);
        const span = Math.min(runEnd, end) - position;
        if (span !== spans[position]) {
          cut.set(spanKey(index.rows[position]!.id, columnId), span);
        }
        position += Math.max(span, 1);
      }
      start = end;
    }
  }

  return cut.size > 0 ? cut : null;
}

// Each row through the rowComponent slot, followed by its sub-row. The cut is read in a
// subscription: a shown column or an opened detail row moves it while the rows stay the same.
function BodyRows({ rows }: { rows: CoreRow[] }) {
  const { table, slots } = useDataTableCoreContext();
  const RowComponent = slots.rowComponent ?? MemoRow;
  const drawn = rows.map((row) => (
    <React.Fragment key={row.id}>
      <RowComponent row={row as unknown as SlotRow} />
      <MemoSubRow row={row} />
    </React.Fragment>
  ));

  return (
    <table.Subscribe selector={bodyState}>
      {() => (
        <RowSpansContext.Provider value={cutRowSpans(table, rows, slots)}>
          {drawn}
        </RowSpansContext.Provider>
      )}
    </table.Subscribe>
  );
}

// How a dragged row tells the body around it that it is dragged, and when it no longer is.
const RowDragReportContext = React.createContext<React.Dispatch<
  React.SetStateAction<number>
> | null>(null);

// The rows' body, marked data-row-dragging while a row in it is dragged, so its other rows
// become layers meanwhile; the rows are children it is given, so marking it redraws none.
function RowsBody({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TableBody>) {
  const [dragged, setDragged] = React.useState(0);

  return (
    <RowDragReportContext.Provider value={setDragged}>
      <TableBody
        data-row-dragging={dragged > 0 || undefined}
        className={cn("group/data-table-body", className)}
        {...props}
      >
        {children}
      </TableBody>
    </RowDragReportContext.Provider>
  );
}

// Rows in the table's row model, or the ones given (a virtual body passes its window).
// With row pinning and no rows given, pinned rows go in bodies of their own around it.
function DataTableBody<TFeatures extends TableFeatures, TData extends RowData>({
  rows: given,
  className,
  ...props
}: {
  rows?: Row<TFeatures, TData>[];
  // The body's id, for a control elsewhere that names it (an expand button's aria-controls).
  id?: string;
} & Omit<React.ComponentProps<typeof TableBody>, "children">) {
  const { table } = useDataTableCoreContext();
  // The given rows' type is widened like the table's, once.
  const rows = given as unknown as CoreRow[] | undefined;

  return (
    <table.Subscribe selector={bodyState}>
      {() => {
        const pinning = hasApi(table, "getTopRows");
        const top = pinning ? table.getTopRows() : [];
        const bottom = pinning ? table.getBottomRows() : [];
        const list =
          rows ?? (pinning ? table.getCenterRows() : table.getRowModel().rows);
        // Beside given rows DataTablePinnedRows draws the pinned ones, so they count too.
        const none = list.length + top.length + bottom.length === 0;

        return (
          <>
            {!rows && top.length > 0 && (
              <PinnedRows position="top" rows={top} />
            )}
            <RowsBody className={className} {...props}>
              {none ? <DataTableEmpty /> : <BodyRows rows={list} />}
            </RowsBody>
            {!rows && bottom.length > 0 && (
              <PinnedRows position="bottom" rows={bottom} />
            )}
          </>
        );
      }}
    </table.Subscribe>
  );
}

// The body of rows pinned to one edge, for a body that draws the centre rows itself (a
// virtual one draws getCenterRows); nothing without row pinning or a row pinned there.
function DataTablePinnedRows({
  position,
  className,
  ...props
}: {
  position: "top" | "bottom";
} & Omit<React.ComponentProps<typeof TableBody>, "children" | "ref">) {
  const { table } = useDataTableCoreContext();
  if (!hasApi(table, "getTopRows")) return null;

  return (
    <table.Subscribe selector={bodyState}>
      {() => {
        const rows =
          position === "top" ? table.getTopRows() : table.getBottomRows();

        return rows.length > 0 ? (
          <PinnedRows
            position={position}
            rows={rows}
            className={className}
            {...props}
          />
        ) : null;
      }}
    </table.Subscribe>
  );
}

// The header's height while it is sticky, read off its table.
function stuckHeaderSize(table: HTMLTableElement) {
  const head = table.tHead;

  return head?.hasAttribute("data-sticky") ? head.offsetHeight : 0;
}

// This table's bodies of pinned rows, the top one first.
function pinnedBodies(table: HTMLTableElement) {
  return Array.from(table.tBodies).filter((body) =>
    body.hasAttribute("data-pinned"),
  );
}

// Whether the stuck header and the pinned bodies leave the scroll area less than one row, a
// pinned one's height: the rows between them could then never be scrolled into view.
function rowsLackRoom(table: HTMLTableElement) {
  const area = table.parentElement?.clientHeight ?? 0;
  const bodies = pinnedBodies(table);
  const stuck = bodies.reduce(
    (size, body) => size + body.offsetHeight,
    stuckHeaderSize(table),
  );

  // An area not laid out (a server render, a hidden tab) has no height to judge by.
  return area > 0 && area - stuck < (bodies[0]?.rows[0]?.offsetHeight ?? 0);
}

// What a pinned body reads off its table: how far the top rows stick below the header, and
// whether the stuck parts leave the other rows room. Measured again as any of them changes.
function usePinnedRowsLayout(
  bodyRef: React.RefObject<HTMLTableSectionElement | null>,
  count: number,
) {
  const [headerSize, setHeaderSize] = React.useState(0);
  const [released, setReleased] = React.useState(false);

  // A pin grows its body in the commit that draws it. Measured there, before the observer
  // reports, the pin button's focus scrolls into a body that is already released.
  React.useLayoutEffect(() => {
    const table = bodyRef.current?.parentElement as HTMLTableElement | null;
    if (table) setReleased(rowsLackRoom(table));
  }, [bodyRef, count]);

  React.useLayoutEffect(() => {
    const table = bodyRef.current?.parentElement as HTMLTableElement | null;
    if (!table) return;
    const measure = () => {
      setHeaderSize(stuckHeaderSize(table));
      setReleased(rowsLackRoom(table));
    };
    // An observer reports after the commit that moved the header, so its measure is drawn at
    // once: the rows never sit a frame at the old offset.
    const remeasure = () => flushSync(measure);
    const resize =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(remeasure);
    const sticks = new MutationObserver(remeasure);
    // The header, the pinned bodies and the scroll area are followed, never the other rows: a
    // body's every change would measure again. None changes size when the bodies are released.
    const watch = () => {
      measure();
      resize?.disconnect();
      sticks.disconnect();
      if (table.parentElement) resize?.observe(table.parentElement);
      for (const pinned of pinnedBodies(table)) resize?.observe(pinned);
      const head = table.tHead;
      if (!head) return;
      resize?.observe(head);
      sticks.observe(head, { attributeFilter: ["data-sticky"] });
    };
    const sections = new MutationObserver(() => flushSync(watch));
    sections.observe(table, { childList: true });
    watch();

    return () => {
      sections.disconnect();
      sticks.disconnect();
      resize?.disconnect();
    };
  }, [bodyRef]);

  return { headerSize, released };
}

// Pinned rows stick together as one body, the top ones under a sticky header. Released (they
// leave the rows between them no room), the body keeps its layer and scrolls with the rows.
function PinnedRows({
  position,
  rows,
  className,
  style,
  ...props
}: {
  position: "top" | "bottom";
  rows: CoreRow[];
} & Omit<React.ComponentProps<typeof TableBody>, "children" | "ref">) {
  const bodyRef = React.useRef<HTMLTableSectionElement>(null);
  const { headerSize, released } = usePinnedRowsLayout(bodyRef, rows.length);

  return (
    <TableBody
      ref={bodyRef}
      data-pinned={position}
      data-released={released ? "" : undefined}
      style={
        {
          "--dt-pinned-top": `${headerSize}px`,
          ...style,
        } as React.CSSProperties
      }
      // Each edge is its own argument, a string shadcn add's prefix transform reaches.
      className={cn(
        "sticky z-20",
        !released && position === "top" && "top-(--dt-pinned-top)",
        !released && position === "bottom" && "bottom-0",
        className,
      )}
      {...props}
    >
      <BodyRows rows={rows} />
    </TableBody>
  );
}

// A row's selection, or every row's when its own state depends on its sub-rows.
function selectionOf(state: CoreState, row: CoreRow) {
  const selection = (state as { rowSelection?: Record<string, boolean> })
    .rowSelection;

  return row.subRows.length > 0 ? selection : selection?.[row.id];
}

// What a row reads: its selection and the body's slices (its cells, their order, a sort or a
// filter a cell's renderer may read), so a memoised row redraws on them and not on a resize.
function rowSlices(state: CoreState, row: CoreRow) {
  return { ...bodyState(state), selected: selectionOf(state, row) };
}

// Whether the row around a cell is being dragged, so its cells cover what it passes over.
const RowDraggingContext = React.createContext(false);

function DataTableRow<TFeatures extends TableFeatures, TData extends RowData>({
  row: given,
  className,
  onClick,
  children,
  "data-dragging": dragging,
  ...props
}: {
  row: Row<TFeatures, TData>;
  // Passed by a drag-and-drop rowComponent while its row is dragged: it rises over the rest.
  // Only this prop marks the body; the attribute set on the element outside React is not seen.
  "data-dragging"?: boolean;
} & React.ComponentProps<typeof TableRow>) {
  const slots = useSlots();
  const columns = React.useContext(ColumnsContext);
  const owner = React.useContext(OwnerOptionsContext);
  const reportDrag = React.useContext(RowDragReportContext);
  // The given row's type is widened like the table's, once.
  const row = given as unknown as CoreRow;
  const table = tableOf(row);
  const CellComponent = slots.cellComponent ?? DataTableCell;

  // A dragged row marks its body until it is dropped, before the frame that shows it lifted.
  React.useLayoutEffect(() => {
    if (!dragging || !reportDrag) return;
    reportDrag((count) => count + 1);

    return () => reportDrag((count) => count - 1);
  }, [dragging, reportDrag]);

  return (
    <table.Subscribe
      selector={(state) => ({ ...rowSlices(state, row), columns, owner })}
    >
      {() => {
        // A parent whose sub-rows are all selected reads as selected, as its checkbox does.
        const selected =
          hasApi(row, "getIsSelected") &&
          (row.getIsSelected() ||
            (row.getCanSelectSubRows() && row.getIsAllSubRowsSelected()));
        const pinned = hasApi(row, "getIsPinned") ? row.getIsPinned() : false;

        return (
          <TableRow
            data-state={selected ? "selected" : undefined}
            data-row-id={row.id}
            data-depth={row.depth}
            data-pinned={pinned || undefined}
            data-dragging={dragging || undefined}
            // A dragged row (data-dragging) rises over the others, layers holding their pinned cells while
            // their body is marked; its cells fill it opaquely. Pinned cells read the row's tints off its group.
            className={cn(
              "group/data-table-row group-data-row-dragging/data-table-body:relative group-data-row-dragging/data-table-body:z-0 data-dragging:relative data-dragging:z-10",
              slots.onRowClick && "cursor-pointer",
              className,
            )}
            {...props}
            // A row with nothing to do on click gets no handler, so it never reads as clickable.
            onClick={
              onClick || slots.onRowClick
                ? (event) => {
                    onClick?.(event);
                    slots.onRowClick?.(row as unknown as SlotRow, event);
                  }
                : undefined
            }
          >
            <RowDraggingContext.Provider value={Boolean(dragging)}>
              {children ??
                rowCells(row).map((cell) => (
                  <CellComponent
                    key={cell.id}
                    cell={cell as unknown as SlotCell}
                  />
                ))}
            </RowDraggingContext.Provider>
          </TableRow>
        );
      }}
    </table.Subscribe>
  );
}

// The default row, memoised: a row the body draws again unchanged (a virtual body's scroll
// step, a new table object) is skipped, while its own subscription keeps it current.
const MemoRow = React.memo(DataTableRow);

// A grouping state of the cell as a present-or-absent data attribute.
function cellState(
  cell: CoreCell,
  api: "getIsGrouped" | "getIsAggregated" | "getIsPlaceholder",
) {
  return (hasApi(cell, api) && cell[api]()) || undefined;
}

// How many rows or columns a cell spans with cell spanning, 0 when another covers it.
function spanOf(cell: CoreCell, api: "getRowSpan" | "getColSpan"): number {
  return hasApi(cell, api) ? cell[api]() : 1;
}

// What a cell reads: its column's layout, its row's pinning, grouping, selection and
// expansion (a select or expand column's content reads the last two), its spans and the options.
function cellSlices(state: CoreState, cell: CoreCell, owner: object | null) {
  const { row } = cell;
  const {
    columnSizing,
    columnVisibility,
    columnOrder,
    columnPinning,
    grouping,
    rowPinning,
    expanded,
  } = state;

  return {
    columnSizing,
    columnVisibility,
    columnOrder,
    columnPinning,
    grouping,
    rowPinning,
    expanded: expandedOf(expanded, row),
    selected: selectionOf(state, row),
    rowSpan: spanOf(cell, "getRowSpan"),
    colSpan: spanOf(cell, "getColSpan"),
    owner,
  };
}

// A row's expansion: every row's when all are expanded.
function expandedOf(expanded: unknown, row: CoreRow) {
  return expanded && typeof expanded === "object"
    ? (expanded as Record<string, boolean>)[row.id]
    : expanded;
}

function DataTableCell<TFeatures extends TableFeatures, TData extends RowData>({
  cell: given,
  overlay,
  className,
  style,
  children,
  ...props
}: {
  cell: Cell<TFeatures, TData, unknown>;
  // Drawn in the cell before its content, e.g. a selection frame; the content stays the
  // core's own, so it follows the table's state when the cell is memoised.
  overlay?: React.ReactNode;
} & React.ComponentProps<typeof TableCell>) {
  // Throws outside a DataTable, as every part does.
  useSlots();
  const owner = React.useContext(OwnerOptionsContext);
  const dragging = React.useContext(RowDraggingContext);
  const cutSpans = React.useContext(RowSpansContext);
  const released = React.useContext(PinsReleasedContext);
  // The given cell's type is widened like the table's, once.
  const cell = given as unknown as CoreCell;
  const { column, row } = cell;
  const table = tableOf(cell);

  return (
    <table.Subscribe selector={(state) => cellSlices(state, cell, owner)}>
      {() => {
        const rowSpan =
          cutSpans?.get(spanKey(row.id, column.id)) ??
          spanOf(cell, "getRowSpan");
        const colSpan = spanOf(cell, "getColSpan");
        // A cell another one's span covers is not drawn: that one holds its place.
        if (rowSpan === 0 || colSpan === 0) return null;
        const meta = getColumnMeta(column);
        const layout = columnLayout(
          [column],
          hasApi(column, "getSize") ? column.getSize() : undefined,
          released,
          colSpan,
        );
        const rowPinned = hasApi(row, "getIsPinned") && row.getIsPinned();
        // A cell that sticks, by its column or by its row, has its rule drawn by its backdrop.
        const ruled = Boolean(layout.pinned || rowPinned);

        return (
          <ColumnBodyCell
            rowHeader={isRowHeaderCell(cell)}
            rowSpan={rowSpan > 1 ? rowSpan : undefined}
            colSpan={colSpan > 1 ? colSpan : undefined}
            data-align={meta.align}
            data-pinned={layout.pinned}
            data-released={layout.released && ""}
            data-grouped={cellState(cell, "getIsGrouped")}
            data-aggregated={cellState(cell, "getIsAggregated")}
            data-placeholder={cellState(cell, "getIsPlaceholder")}
            ruled={ruled}
            lastColumn={layout.lastColumn}
            style={
              {
                "--dt-size": layout.size,
                "--dt-start": layout.start,
                "--dt-end": layout.end,
                ...style,
              } as React.CSSProperties
            }
            // A sized column clips what is longer than it, never painting over the next one.
            className={cn(
              (rowPinned || dragging) && !layout.pinned && "relative",
              layout.size !== undefined && "overflow-x-clip",
              className,
            )}
            {...props}
          >
            {(layout.pinned || rowPinned || dragging) && (
              <Backdrop
                // Read off the row's group, which outranks the card's colour whatever the order.
                className="group-data-[state=selected]/data-table-row:bg-muted"
                // A dragged row's cells all cover its background, so none repeats its tints.
                tinted={Boolean(layout.pinned) && !dragging}
                ruled={ruled}
              />
            )}
            {overlay}
            {children ?? <table.FlexRender cell={cell} />}
          </ColumnBodyCell>
        );
      }}
    </table.Subscribe>
  );
}

// A body cell laid out as its column's cells are, for a row with no record behind it such as a
// loading placeholder: its width, alignment and pinned edge, opaque while pinned.
function DataTableColumnCell<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue,
>({
  column: given,
  className,
  style,
  children,
  ...props
}: {
  column: Column<TFeatures, TData, TValue>;
} & React.ComponentProps<typeof TableCell>) {
  const { table } = useDataTableCoreContext();
  const released = React.useContext(PinsReleasedContext);
  // The given column's type is widened like the table's, once.
  const column = given as unknown as DataTableColumn<RowData>;

  return (
    <table.Subscribe selector={headerState}>
      {() => {
        const meta = getColumnMeta(column);
        const layout = columnLayout(
          [column],
          hasApi(column, "getSize") ? column.getSize() : undefined,
          released,
        );

        return (
          <ColumnCell
            data-align={meta.align}
            data-pinned={layout.pinned}
            data-released={layout.released && ""}
            ruled={Boolean(layout.pinned)}
            lastColumn={layout.lastColumn}
            style={
              {
                "--dt-size": layout.size,
                "--dt-start": layout.start,
                "--dt-end": layout.end,
                ...style,
              } as React.CSSProperties
            }
            className={cn(
              layout.size !== undefined && "overflow-x-clip",
              className,
            )}
            {...props}
          >
            {layout.pinned && <Backdrop tinted ruled />}
            {children}
          </ColumnCell>
        );
      }}
    </table.Subscribe>
  );
}

// The detail row renderSubRow draws under a row, only while it is expanded if rows expand.
// Under a pinned row it sticks in the same body, opaque over the rows scrolling beneath.
function DataTableSubRow({ row }: { row: CoreRow }) {
  const slots = useSlots();
  const columns = React.useContext(ColumnsContext);
  const owner = React.useContext(OwnerOptionsContext);
  const table = tableOf(row);
  if (!slots.renderSubRow) return null;

  return (
    <table.Subscribe
      selector={(state) => ({
        ...bodyState(state),
        columns,
        owner,
        expanded: expandedOf(state.expanded, row),
      })}
    >
      {() => {
        const content = subRowContent(row, slots);
        if (content === null) return null;
        const pinned = hasApi(row, "getIsPinned") && Boolean(row.getIsPinned());

        return (
          <TableRow data-sub-row="" data-row-id={row.id}>
            <TableCell
              colSpan={Math.max(1, leafColumns(table).length)}
              // A detail wraps within the columns' width, never setting the table's own.
              className={cn("whitespace-normal", pinned && "relative")}
            >
              {pinned && <Backdrop />}
              {content}
            </TableCell>
          </TableRow>
        );
      }}
    </table.Subscribe>
  );
}

// Memoised for the same reason as the row.
const MemoSubRow = React.memo(DataTableSubRow);

// The footer rows to draw: those where a column, a leaf or a group, defines a footer.
function footerGroups(table: CoreTable) {
  return table
    .getFooterGroups()
    .filter((group) =>
      group.headers.some(
        (header) =>
          !header.isPlaceholder && header.column.columnDef.footer !== undefined,
      ),
    );
}

// The stock TableFooter with each column's footer (columnDef.footer), laid out as the column's
// head and cells are: its width, alignment and pinned edge. Nothing when no column has one.
function DataTableFooter({
  className,
  ...props
}: Omit<React.ComponentProps<typeof TableFooter>, "children">) {
  const { table } = useDataTableCoreContext();

  return (
    <table.Subscribe selector={headerState}>
      {() => {
        const groups = footerGroups(table);
        if (groups.length === 0) return null;

        return (
          <TableFooter className={cn(className)} {...props}>
            {groups.map((group) => (
              <TableRow key={group.id} className="group/data-table-row">
                {group.headers.map((header) => (
                  <MemoFooterCell key={header.id} header={header} />
                ))}
              </TableRow>
            ))}
          </TableFooter>
        );
      }}
    </table.Subscribe>
  );
}

// Subscribes to what it reads itself, so a memoised footer still follows the rows and sizes.
function DataTableFooterCell({ header }: { header: CoreHeader }) {
  const owner = React.useContext(OwnerOptionsContext);
  const released = React.useContext(PinsReleasedContext);
  const { column } = header;
  const table = tableOf(column);

  return (
    <table.Subscribe selector={(state) => ({ ...headerState(state), owner })}>
      {() => {
        const meta = getColumnMeta(column);
        const layout = columnLayout(
          headerColumns(header),
          hasApi(header, "getSize") ? header.getSize() : undefined,
          released,
        );

        // A pinned cell gets the footer's tint over an opaque backdrop, hiding what scrolls under it.
        return (
          <ColumnCell
            colSpan={header.colSpan > 1 ? header.colSpan : undefined}
            data-align={meta.align}
            data-pinned={layout.pinned}
            data-released={layout.released && ""}
            ruled={Boolean(layout.pinned)}
            lastColumn={layout.lastColumn}
            style={
              {
                "--dt-size": layout.size,
                "--dt-start": layout.start,
                "--dt-end": layout.end,
              } as React.CSSProperties
            }
            className={cn(layout.size !== undefined && "overflow-x-clip")}
          >
            {layout.pinned && (
              <Backdrop tinted ruled>
                <span className="absolute inset-0 bg-muted/50" />
              </Backdrop>
            )}
            {header.isPlaceholder ? null : <table.FlexRender footer={header} />}
          </ColumnCell>
        );
      }}
    </table.Subscribe>
  );
}

// Memoised for the same reason as the head.
const MemoFooterCell = React.memo(DataTableFooterCell);

// One row across every visible column, saying the table has nothing to show.
function DataTableEmpty({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TableRow>) {
  const { table, slots } = useDataTableCoreContext();

  return (
    <TableRow className={cn(className)} {...props}>
      <TableCell
        colSpan={Math.max(1, leafColumns(table).length)}
        className="h-24 text-center"
      >
        {children ?? slots.empty ?? "No results."}
      </TableCell>
    </TableRow>
  );
}

export {
  useDataTableContext,
  useDataTableCoreContext,
  useDataTablePartContext,
  DataTable,
  DataTableHeader,
  DataTableHead,
  hasSubRowContent,
  DataTableBody,
  DataTablePinnedRows,
  DataTableRow,
  DataTableCell,
  DataTableColumnCell,
  DataTableFooter,
  DataTableEmpty,
};
export type {
  DataTableProps,
  DataTableTableProps,
  DataTableSlots,
  DataTableContextValue,
  DataTableCoreContextValue,
  DataTablePartContextValue,
};
