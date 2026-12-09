"use client";

import * as React from "react";
import {
  cellSelectionFeature,
  type Cell,
  type CellSelectionDirection,
  type Row,
  type RowData,
  type TableFeatures,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";

import {
  DataTableCell,
  useDataTablePartContext,
} from "@/components/ui/cilo/data-table/data-table";
import {
  type DataTableReactTable,
  isRowHeaderCell,
  toSpreadsheetText,
  type DataTableCellComponent,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// The cell the core's cellComponent gets, from a table of any features.
type AnyCell = React.ComponentProps<DataTableCellComponent>["cell"];

// What a selectable cell passes on to the core's cell, beside the cell it draws.
type CellProps = Omit<
  React.ComponentProps<typeof DataTableCell>,
  "cell" | "overlay" | "ref"
>;

// The table, its rows and cells as this part reads them: every feature's API typed, each one
// checked with hasApi before use, as a table registers only some.
type GridTable = DataTableReactTable<TableFeatures, RowData>;
type GridRow = Row<TableFeatures, RowData>;
type GridCell = Cell<TableFeatures, RowData, unknown>;

// A table or a cell of any features, widened once where it reaches the part.
function gridTable(table: object): GridTable {
  return table as GridTable;
}

// What a cell reads off the table it belongs to: the one instance behind every table object
// useTable gives, with its Subscribe; it carries no state, which a cell reads through it.
type CellTable = Omit<GridTable, "state">;

function tableOf(cell: GridCell): CellTable {
  return cell.table as unknown as CellTable;
}

function gridCell(cell: object): GridCell {
  return cell as GridCell;
}

// Spread into `tableFeatures` to select rectangles of cells as in a spreadsheet; a column
// opts out with `enableCellSelection: false`, e.g. a select or drag-handle column.
const cellSelectionFeatures = { cellSelectionFeature };

// The DataTable's tableProps that make its table a grid of selectable cells; add an
// aria-label or aria-labelledby that names it.
const cellSelectionTableProps = {
  role: "grid",
  "aria-multiselectable": true,
} as const;

interface DataTableCellSelectionProps<
  TFeatures extends DataTableRequires<"cellSelectionFeature"> =
    DataTableRequires<"cellSelectionFeature">,
  TData extends RowData = RowData,
> {
  // Optional, checked for cellSelectionFeature when given: the cells read the table off the
  // DataTable they are drawn in.
  table?: DataTableReactTable<TFeatures, TData>;
  // Called with the tab-separated text Ctrl or Cmd+C put on the clipboard, once the write
  // resolves; called at once on a page without a clipboard, which wrote nothing.
  onCopy?: (text: string) => void;
  // Called instead of onCopy when the clipboard refuses the write (a denied permission).
  onCopyError?: (error: unknown, text: string) => void;
  // The DataTable, given cellComponent={DataTableSelectableCell} and cellSelectionTableProps.
  children: React.ReactNode;
}

interface CellSelectionContextValue {
  // Set by a key that moves the active cell to a drawn one, so that cell takes focus; taken
  // (read and cleared) by the cell that becomes active.
  setFollowFocus: (follow: boolean) => void;
  takeFollowFocus: () => boolean;
  // The cell that last took focus itself: the tab stop while no active cell is drawn.
  rest: React.RefObject<GridCell | null>;
  setRest: (cell: GridCell) => void;
  copy: (table: CellTable) => void;
}

const CellSelectionContext =
  React.createContext<CellSelectionContextValue | null>(null);

function useCellSelectionContext(part: string): CellSelectionContextValue {
  const context = React.useContext(CellSelectionContext);
  if (!context) {
    throw new Error(
      `${part} must be rendered inside <DataTableCellSelection>.`,
    );
  }

  return context;
}

// Whether the table registered the feature that adds `api`: v9 sets it on the prototype.
function hasApi(target: object, api: string): boolean {
  return api in target;
}

// One pasted field, guarded as the export guards it: formula-like text gets a leading
// apostrophe (numbers keep their sign), and a tab, line break or quote is quoted.
function field(value: unknown) {
  const safe = toSpreadsheetText(value);

  return /[\t\r\n"]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

// The selected cells' values as tab-separated rows, each selected region after the last; the
// table must register cellSelectionFeature.
function getSelectedCellsText<
  TFeatures extends DataTableRequires<"cellSelectionFeature">,
  TData extends RowData,
>(table: DataTableReactTable<TFeatures, TData>): string {
  return selectedText(gridTable(table));
}

function selectedText(table: CellTable): string {
  return table
    .getSelectedCellRangesData()
    .map((region) =>
      region.map((values) => values.map(field).join("\t")).join("\n"),
    )
    .join("\n\n");
}

// Makes the table a grid of selectable cells: a click selects one, a drag or Shift+click
// a rectangle, Ctrl or Cmd+click adds or removes one, and the keys move as in a spreadsheet.
function DataTableCellSelection<
  TFeatures extends DataTableRequires<"cellSelectionFeature">,
  TData extends RowData,
>({
  onCopy,
  onCopyError,
  children,
}: DataTableCellSelectionProps<TFeatures, TData>) {
  const followFocus = React.useRef(false);
  const rest = React.useRef<GridCell | null>(null);
  const onCopyRef = React.useRef(onCopy);
  const onCopyErrorRef = React.useRef(onCopyError);
  React.useLayoutEffect(() => {
    onCopyRef.current = onCopy;
    onCopyErrorRef.current = onCopyError;
  });

  // Written only from the cells' handlers and effects, through these, never as they render.
  const context = React.useMemo<CellSelectionContextValue>(
    () => ({
      setFollowFocus: (follow) => {
        followFocus.current = follow;
      },
      takeFollowFocus: () => {
        const follow = followFocus.current;
        followFocus.current = false;

        return follow;
      },
      rest,
      setRest: (cell) => {
        rest.current = cell;
      },
      copy: (source) => {
        const text = selectedText(source);
        if (!text) return;
        // An insecure origin has no clipboard: the text is handed on, for the page to say so.
        const clipboard = navigator.clipboard as Clipboard | undefined;
        if (!clipboard) {
          onCopyRef.current?.(text);
          return;
        }
        // Success is said only once the write resolves; a denied one may also throw at once.
        void new Promise<void>((resolve) =>
          resolve(clipboard.writeText(text)),
        ).then(
          () => onCopyRef.current?.(text),
          (error: unknown) => onCopyErrorRef.current?.(error, text),
        );
      },
    }),
    [],
  );

  return (
    <CellSelectionContext.Provider value={context}>
      {children}
    </CellSelectionContext.Provider>
  );
}

// The core's left and right step to a row's start and end, as in a left-to-right row.
const DIRECTIONS: Record<string, CellSelectionDirection> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
};

// A right-to-left row starts on the right, so the horizontal arrows swap.
const MIRRORED_DIRECTIONS: Record<string, CellSelectionDirection> = {
  ...DIRECTIONS,
  ArrowLeft: "right",
  ArrowRight: "left",
};

// Content that takes its own clicks and keys, so a press there starts no selection.
const INTERACTIVE =
  "a, button, input, select, textarea, [contenteditable], [role=checkbox], [role=switch]";

function insideControl(event: React.SyntheticEvent<HTMLElement>) {
  const target = event.target as Element;
  // A popup portalled out of the cell (an open editor's Select) still bubbles here in React.
  if (!event.currentTarget.contains(target)) return true;

  return target !== event.currentTarget && Boolean(target.closest(INTERACTIVE));
}

// The cell APIs of the editable cell part, there when the table registers its feature.
interface EditingCell {
  getCanEdit: () => boolean;
  startEditing: () => void;
}

// The cell as one to edit, when its table edits cells and it can be edited.
function editingOf(cell: GridCell): EditingCell | undefined {
  if (!hasApi(cell, "startEditing")) return undefined;
  const editing = cell as unknown as EditingCell;

  return editing.getCanEdit() ? editing : undefined;
}

// The cells of a row in the header's order, as the core renders them.
function rowCells(row: GridRow): GridCell[] {
  if (hasApi(row, "getVisibleCells")) return row.getVisibleCells();
  if (hasApi(row, "getStartVisibleCells")) {
    return [
      ...row.getStartVisibleCells(),
      ...row.getCenterVisibleCells(),
      ...row.getEndVisibleCells(),
    ];
  }

  return row.getAllCells();
}

function isPinnedRow(row: GridRow) {
  return hasApi(row, "getIsPinned") && Boolean(row.getIsPinned());
}

// The rows the body draws, in its order: pinned to the top, the page, pinned to the bottom.
function drawnRows(table: CellTable): GridRow[] {
  if (!hasApi(table, "getTopRows")) return table.getRowModel().rows;

  return [
    ...table.getTopRows(),
    ...table.getCenterRows(),
    ...table.getBottomRows(),
  ];
}

// The cell as the body draws it now, found by its ids; none while it is not drawn.
function drawnCell(table: CellTable, cell: GridCell): GridCell | undefined {
  const row = drawnRows(table).find((drawn) => drawn.id === cell.row.id);

  return row && rowCells(row).find((other) => other.id === cell.id);
}

// The first or last selectable cell of the first or last row that has one.
function edgeCell(rows: GridRow[], end: boolean) {
  for (const row of end ? [...rows].reverse() : rows) {
    const cells = rowCells(row).filter((cell) => cell.getCanSelect());
    const found = end ? cells[cells.length - 1] : cells[0];
    if (found) return found;
  }

  return undefined;
}

// Whether a press grows the active range (Shift by default), which keeps its anchor; read
// off the cell's own table, whose options carry the feature's defaults.
function growsRange(cell: GridCell, event: React.MouseEvent) {
  const { table } = cell;
  if (table.options.enableCellRangeSelection === false) return false;
  const active = table.getFocusedCell();

  return Boolean(active && table.options.isCellRangeSelectionEvent?.(event));
}

// The active cell's element in the grid holding `from`, while the body draws it.
function activeCellElement(from: HTMLElement) {
  const grid = from.closest("table");
  const cells = grid?.querySelectorAll<HTMLElement>("[data-focused]") ?? [];

  return Array.from(cells).find((cell) => cell.closest("table") === grid);
}

// Whether the cell is the first selectable one of the first row the body draws.
function isFirstCell(table: CellTable, cell: GridCell) {
  const { row } = cell;
  if (rowCells(row).find((other) => other.getCanSelect())?.id !== cell.id) {
    return false;
  }
  const first = hasApi(table, "getTopRows")
    ? (table.getTopRows()[0] ??
      table.getRowModel().rows.find((other) => !isPinnedRow(other)))
    : table.getRowModel().rows[0];

  return first?.id === row.id;
}

// The cell Tab enters the grid on: the active cell; while none is drawn (nothing selected,
// another page) the cell that last took focus, else the first selectable cell drawn.
function isTabStop(
  table: CellTable,
  cell: GridCell,
  focused: boolean,
  rest: GridCell | null,
) {
  if (focused) return true;
  const resting = rest?.id === cell.id;
  if (!resting && !isFirstCell(table, cell)) return false;
  const active = table.getFocusedCell();
  if (active && drawnCell(table, active)) return false;

  return resting || !rest || !drawnCell(table, rest)?.getCanSelect();
}

// What a cell shows of the selection, as values compared shallowly: read again on every
// state change, so the tab stop follows the page, the sorting and the selection.
function cellView(
  table: CellTable,
  cell: GridCell,
  rest: CellSelectionContextValue["rest"],
) {
  const selected = cell.getIsSelected();
  const focused = cell.getIsFocused();
  const edges = cell.getSelectionEdges();

  return {
    // Read with the rest: an enableCellSelection predicate may read the state.
    selectable: cell.getCanSelect(),
    selected,
    focused,
    tabStop: isTabStop(table, cell, focused, rest.current),
    pinned:
      hasApi(cell.column, "getIsPinned") && Boolean(cell.column.getIsPinned()),
    top: edges.top,
    right: edges.right,
    bottom: edges.bottom,
    left: edges.left,
  };
}

type CellView = ReturnType<typeof cellView>;

// The core's cellComponent: a cell that takes part in the cell selection, in any row
// component, a draggable one too.
function DataTableSelectableCell({
  cell,
  ...props
}: { cell: AnyCell } & CellProps) {
  // New only when an option a renderer reads changes (enableCellSelection): selected, it
  // redraws a memoised cell on that change and not on an equal render.
  const { optionsKey } = useDataTablePartContext();
  const table = tableOf(gridCell(cell));
  // A ref read in the selector: focus reaches a cell before the state change (a clear,
  // Ctrl+A) that makes it the tab stop, and every state change runs the selector again.
  const { rest } = useCellSelectionContext("DataTableSelectableCell");

  return (
    <table.Subscribe
      selector={() => ({
        ...cellView(table, gridCell(cell), rest),
        optionsKey,
      })}
    >
      {(view) => <SelectableCellView cell={cell} view={view} {...props} />}
    </table.Subscribe>
  );
}

function SelectableCellView({
  cell: source,
  view,
  className,
  ...props
}: {
  cell: AnyCell;
  view: CellView;
} & CellProps) {
  const { revealRow } = useDataTablePartContext();
  const cell = gridCell(source);
  const table = tableOf(cell);
  const selection = useCellSelectionContext("DataTableSelectableCell");
  const ref = React.useRef<HTMLTableCellElement>(null);
  // A row-header column's cells name their row in the grid.
  const role = isRowHeaderCell(source) ? "rowheader" : "gridcell";

  // A key moved the active cell here: focus follows it, scrolling it into view, unless it
  // went out of the grid meanwhile (a pager pressed while a virtual body scrolled).
  React.useLayoutEffect(() => {
    if (!view.focused || !selection.takeFollowFocus()) return;
    const element = ref.current;
    const focused = document.activeElement;
    const left =
      focused !== null &&
      focused !== document.body &&
      !element?.closest("table")?.contains(focused);
    if (!left) element?.focus();
  }, [view.focused, selection]);

  if (!view.selectable) {
    return (
      <DataTableCell
        cell={source}
        role={role}
        className={className}
        {...props}
      />
    );
  }

  // Entered with no active cell drawn, this cell becomes it, so the keys move from here.
  const activate = () => {
    if (!view.focused && view.tabStop) {
      table.setFocusedCell(cell.row.id, cell.column.id);
    }
  };

  // Focus follows a move to another drawn cell; at an edge, or to a cell on another page
  // (Ctrl+A on a later one), it stays put.
  const moveFocus = (move: () => void) => {
    const before = table.getFocusedCell()?.id;
    move();
    const after = table.getFocusedCell();
    const follow = after && after.id !== before && drawnCell(table, after);
    selection.setFollowFocus(Boolean(follow));
    // A virtual body scrolls a row it has not drawn into its window, where focus meets it.
    if (follow) revealRow.current?.(follow.row.id);
  };

  // Home and End go to a row's first or last selectable cell, with Ctrl or Cmd the grid's;
  // with Shift the range's far corner goes there, from its own row.
  const toEdge = (end: boolean, grid: boolean, extend: boolean) => {
    const rows = drawnRows(table);
    const range = table.store.state.cellSelection?.at(-1);
    const rowId = extend ? range?.focusRowId : range?.anchorRowId;
    const target = edgeCell(
      grid ? rows : rows.filter((row) => row.id === rowId),
      end,
    );
    if (!target) return;
    if (!extend) {
      moveFocus(() => table.setFocusedCell(target.row.id, target.column.id));
      return;
    }
    table.setCellSelection((ranges) => {
      const last = ranges[ranges.length - 1];
      if (!last) return ranges;

      return [
        ...ranges.slice(0, -1),
        { ...last, focusRowId: target.row.id, focusColumnId: target.column.id },
      ];
    });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTableCellElement>) => {
    if (event.target !== event.currentTarget) return;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const direction = (rtl ? MIRRORED_DIRECTIONS : DIRECTIONS)[event.key];
    const command = event.ctrlKey || event.metaKey;

    if (direction) {
      event.preventDefault();
      activate();
      if (event.shiftKey) {
        table.extendCellSelection(direction);
      } else {
        moveFocus(() => table.moveCellSelection(direction));
      }
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      activate();
      toEdge(event.key === "End", command, event.shiftKey);
    } else if (command && event.key.toLowerCase() === "a") {
      event.preventDefault();
      moveFocus(() => table.selectAllCells());
    } else if (command && event.key.toLowerCase() === "c") {
      event.preventDefault();
      selection.copy(table);
    } else if (event.key === "Enter" || event.key === "F2") {
      // An editable cell's editor opens from its gridcell, as in a spreadsheet.
      const editing = editingOf(cell);
      if (!editing) return;
      event.preventDefault();
      activate();
      editing.startEditing();
    } else if (event.key === "Escape") {
      // A range collapses to its active cell first, then the selection clears.
      const focused = table.getFocusedCell();
      if (focused && table.getSelectedCellCount() > 1) {
        table.setFocusedCell(focused.row.id, focused.column.id);
      } else {
        table.resetCellSelection(true);
      }
    }
  };

  const onMouseDown = (event: React.MouseEvent<HTMLTableCellElement>) => {
    if (event.button !== 0 || insideControl(event)) return;
    // Keeps a drag from selecting text; the cell is focused by hand instead, or the active
    // one when the press grows its range, as Shift+arrows leave focus on the anchor.
    event.preventDefault();
    const anchor = growsRange(cell, event)
      ? activeCellElement(event.currentTarget)
      : undefined;
    (anchor ?? event.currentTarget).focus();
    cell.getSelectionStartHandler()(event);
  };

  return (
    <DataTableCell
      cell={source}
      ref={ref}
      role={role}
      aria-selected={view.selected}
      data-selected={view.selected || undefined}
      data-focused={view.focused || undefined}
      tabIndex={view.tabStop ? 0 : -1}
      onKeyDown={onKeyDown}
      onMouseDown={onMouseDown}
      onMouseEnter={cell.getSelectionExtendHandler()}
      onFocus={(event) => {
        if (event.target !== event.currentTarget) return;
        selection.setRest(cell);
        activate();
      }}
      className={cn(!view.pinned && "relative", className)}
      {...props}
      overlay={
        view.selected ? (
          <span
            aria-hidden="true"
            data-slot="data-table-cell-selection"
            className={cn(
              "pointer-events-none absolute inset-0 border-primary bg-primary/10",
              view.top && "border-t-2",
              view.right && "border-e-2",
              view.bottom && "border-b-2",
              view.left && "border-s-2",
            )}
          />
        ) : null
      }
    />
  );
}

export {
  cellSelectionFeatures,
  cellSelectionTableProps,
  getSelectedCellsText,
  DataTableCellSelection,
  DataTableSelectableCell,
};

export type { DataTableCellSelectionProps };
