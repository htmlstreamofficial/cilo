import type * as React from "react";
import {
  metaHelper,
  type Cell,
  type CellData,
  type Column,
  type ColumnFilter,
  type FilterFn,
  type Header,
  type ReactTable,
  type Row,
  type RowData,
  type RowSelectionState,
  type StockFeatures,
  type TableFeatures,
} from "@tanstack/react-table";

// The stock features a part needs on the table it is given: a part's props constrain its
// table to this, so a table without them fails where the part is called.
type DataTableRequires<K extends keyof StockFeatures> = Pick<StockFeatures, K>;

// The table a part is given, whatever useTable's selector picked: TanStack's own
// useTable(options, () => null) selects null, which a bare ReactTable<F, D> refuses.
type DataTableReactTable<
  TFeatures extends TableFeatures,
  TData extends RowData,
> = ReactTable<TFeatures, TData, NonNullable<unknown> | null | undefined>;

// The features a table is read with whatever it was built with: it claims every stock one, so a
// part checked at its call takes it, and a part looks each API up on the table before calling it.
type DataTableFeatures = TableFeatures & StockFeatures;

// A table whatever features it was built with: what a part reads inside its own body.
type DataTableInstance<TData extends RowData> = DataTableReactTable<
  DataTableFeatures,
  TData
>;

// A column whatever features its table was built with.
type DataTableColumn<TData extends RowData, TValue = unknown> = Column<
  DataTableFeatures,
  TData,
  TValue
>;

// A table's feature set is invariant, so a part checks it at the call and reads it here, once.
function asDataTable<TFeatures extends TableFeatures, TData extends RowData>(
  table: DataTableReactTable<TFeatures, TData>,
): DataTableInstance<TData> {
  return table as unknown as DataTableInstance<TData>;
}

// The same widening for a column a part is given.
function asDataTableColumn<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue,
>(column: Column<TFeatures, TData, TValue>): DataTableColumn<TData, TValue> {
  return column as unknown as DataTableColumn<TData, TValue>;
}

interface DataTableFilterProps<TData extends RowData> {
  column: DataTableColumn<TData>;
  table: DataTableInstance<TData>;
}

// A column's filter control, which a toolbar renders for every column that declares one.
interface DataTableFilter {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- TanStack's Column is invariant in its rows and meta names none: a control typed for its own rows fits only so
  Component: React.ComponentType<DataTableFilterProps<any>>;
  // The filter's name, as each filter helper sets it beside meta.label; no part reads it, a
  // control names itself from its own options, so it is for an owner's own filter list.
  label?: string;
}

// The kind of value a column holds, which picks a filter's operators and value editor.
type DataTableColumnVariant = "text" | "number" | "date" | "option" | "boolean";

// One value an "option" column holds, as a filter lists it.
interface DataTableColumnOption {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

// What the parts read off `columnDef.meta`; a table opts in with `...dataTableMeta`.
interface DataTableColumnMeta {
  label?: string;
  // The column names its rows: its cells are row headers (th scope="row"), not data cells.
  rowHeader?: boolean;
  align?: "start" | "center" | "end";
  skeleton?: React.ReactNode;
  filter?: DataTableFilter;
  // Inferred from the column's values by a part that needs it, when absent.
  variant?: DataTableColumnVariant;
  // The values an "option" column picks from.
  options?: DataTableColumnOption[];
}

// What a filter helper returns as meta: the caller's `meta` beneath the helper's own keys. TMeta
// stays bare, so TypeScript reads it off the column the helper is spread into (a table's own meta).
type DataTableFilterColumnMeta<
  TMeta extends DataTableColumnMeta | undefined,
  TOwn extends keyof DataTableColumnMeta,
> = NonNullable<TMeta> & Pick<DataTableColumnMeta, TOwn>;

// Spread into `tableFeatures` to type every column's meta; a table wanting more meta
// declares its own `metaHelper<Mine & DataTableColumnMeta>()` instead.
const dataTableMeta = {
  columnMeta: metaHelper<DataTableColumnMeta>(),
};

// Both read any column, whatever features its table was built with.
function getColumnMeta<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue,
>(column: Column<TFeatures, TData, TValue>): DataTableColumnMeta {
  return (column.columnDef.meta ?? {}) as DataTableColumnMeta;
}

// The name a column goes by outside its header: meta.label, a string header, then its id.
function getColumnLabel<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue,
>(column: Column<TFeatures, TData, TValue>): string {
  const { header } = column.columnDef as { header?: unknown };

  return (
    getColumnMeta(column).label ??
    (typeof header === "string" ? header : column.id)
  );
}

// State only cells read (the stock cell selection, the editable cell part's editing cell):
// header and body selectors leave it out, so a click or an edit redraws the cells alone.
const CELL_STATE = ["cellSelection", "editingCell"];

function withoutCellState<TState extends object>(
  state: TState,
): Partial<TState> {
  const slices = { ...state } as Record<string, unknown>;
  for (const key of CELL_STATE) delete slices[key];

  return slices as Partial<TState>;
}

// Whether a cell is drawn as its row's header: a meta.rowHeader column's value. In a group row
// only the group's own cell is one; a placeholder or an aggregate names no row.
function isRowHeaderCell<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue extends CellData,
>(cell: Cell<TFeatures, TData, TValue>): boolean {
  const flags = cell as {
    getIsGrouped?: () => boolean;
    getIsPlaceholder?: () => boolean;
    getIsAggregated?: () => boolean;
  };
  const row = cell.row as { getIsGrouped?: () => boolean };
  if (!getColumnMeta(cell.column).rowHeader) return false;
  if (row.getIsGrouped?.()) return Boolean(flags.getIsGrouped?.());

  return !flags.getIsPlaceholder?.() && !flags.getIsAggregated?.();
}

// The selected rows the filters keep, as shadcn's footer counts them (never a group's own row);
// with server paging also each selected id held neither as a record nor a group: another page's.
function getCountedSelectedIds<TData extends RowData>(
  table: DataTableInstance<TData>,
  rowSelection: RowSelectionState = {},
): string[] {
  const kept = table
    .getFilteredSelectedRowModel()
    .flatRows.map((row) => row.id);
  if (!table.options.manualPagination) return kept;
  const records = table.getCoreRowModel().rowsById;
  const groups = table.getGroupedRowModel().rowsById;
  const elsewhere = Object.keys(rowSelection).filter(
    (id) =>
      rowSelection[id] &&
      !Object.hasOwn(records, id) &&
      !Object.hasOwn(groups, id),
  );

  return [...kept, ...elsewhere];
}

// TanStack resolves a value only to filter rows, so one a server or an empty table holds (a
// stale link) may not resolve; it then counts as stored.
function resolvedOf<TData extends RowData>(
  filterFn: FilterFn<DataTableFeatures, TData> | undefined,
  value: unknown,
) {
  try {
    return filterFn?.resolveFilterValue?.(value) ?? value;
  } catch {
    return value;
  }
}

// Whether a filter narrows the rows: TanStack's autoRemove test (undefined, else the filter
// function's autoRemove, else an empty string) keeps its value as stored and as resolved.
function isFilterSet<TData extends RowData>(
  table: DataTableInstance<TData>,
  filter: ColumnFilter,
): boolean {
  const column = table.getAllFlatColumnsById()[filter.id];
  // A server may filter by a parameter no column shows; in the browser such a filter does nothing.
  if (!column) return Boolean(table.options.manualFiltering);
  // Only a function given on the column: an "auto" one is picked from rows a server table may
  // not hold yet, with a warning. An advanced filter rule still being written resolves to none.
  const given = column.columnDef.filterFn;
  const filterFn = typeof given === "function" ? given : undefined;
  const resolved = resolvedOf(filterFn, filter.value);

  return [filter.value, resolved].every((value) => {
    if (value === undefined) return false;
    if (filterFn?.autoRemove) return !filterFn.autoRemove(value, column);

    return value !== "";
  });
}

// The values a facet filter (several picked, or one chip) holds, as text, so a number or
// boolean column matches its string options; a value that is no list holds none.
function getChosenFacets(value: unknown): Set<string> {
  return new Set(Array.isArray(value) ? value.map(String) : []);
}

// A row passes when its value, as text, is one of the chosen ones; a value that is no list, or
// an empty one (a hand-typed link), filters nothing. Inline on the column: no `filterFns` key.
function filterFn_facets<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>, columnId: string, value: unknown): boolean {
  const chosen = getChosenFacets(value);

  return chosen.size === 0 || chosen.has(String(row.getValue(columnId)));
}

filterFn_facets.autoRemove = (value: unknown) =>
  getChosenFacets(value).size === 0;

// Rows per value as text from the faceted unique values, which follow every filter but the
// column's own; none when the table registers no faceted unique values.
function getFacetCounts<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue,
>(column: Column<TFeatures, TData, TValue>): Map<string, number> | undefined {
  const facetColumn = asDataTableColumn(column);
  const facets = facetColumn.table.options.features.facetedUniqueValues
    ? facetColumn.getFacetedUniqueValues?.()
    : undefined;
  if (!facets) return undefined;
  const counts = new Map<string, number>();
  for (const [value, count] of facets)
    counts.set(String(value), (counts.get(String(value)) ?? 0) + count);

  return counts;
}

// An object as JSON, a bigint inside as a string of its digits; one JSON cannot write (a
// cycle) as String() gives it, so one value never fails a whole export or copy.
function spreadsheetJson(value: object): string {
  try {
    return (
      JSON.stringify(value, (_, item: unknown) =>
        typeof item === "bigint" ? item.toString() : item,
      ) ?? ""
    );
  } catch {
    return String(value);
  }
}

// A value as spreadsheet text: a Date as an ISO string (an invalid one empty), a list joined
// with "; ", any other object as JSON.
function spreadsheetValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? "" : value.toISOString();
  }
  if (Array.isArray(value)) return value.map(spreadsheetValue).join("; ");
  if (typeof value === "object") return spreadsheetJson(value);

  return String(value);
}

// What OWASP lists as starting a formula: = + - @, a tab, a carriage return, a line feed,
// and the full-width ＝ ＋ － ＠ some locales read as the same.
const FORMULA_START = /^[=+\-@\t\r\n\uFF1D\uFF0B\uFF0D\uFF20]/;

// OWASP's guard for the export and the copy: formula-like text gets a leading apostrophe, a
// number keeps its sign; each part then quotes the result for its own delimiters.
function toSpreadsheetText(value: unknown): string {
  const text = spreadsheetValue(value);
  const numeric = typeof value === "number" || typeof value === "bigint";

  return !numeric && FORMULA_START.test(text) ? `'${text}` : text;
}

// The <table> standing in for the stock Table, e.g. one adding table-fixed or a minimum
// width as a literal class; it renders the stock Table with the props it is given.
type DataTableTableComponent = React.ComponentType<
  React.ComponentProps<"table">
>;

// A header cell standing in for DataTableHead, e.g. one wrapping it with a width class. Typed by
// the owner's table, or bare for any table's, as ComponentProps<typeof DataTableHead> gives it.
type DataTableHeaderComponent<
  TFeatures extends TableFeatures = TableFeatures,
  TData extends RowData = RowData,
> = React.ComponentType<{
  header: Header<TFeatures, TData, unknown>;
  sticky: boolean;
}>;

// A row renderer standing in for DataTableRow, e.g. a draggable row wrapping it.
type DataTableRowComponent<
  TFeatures extends TableFeatures = TableFeatures,
  TData extends RowData = RowData,
> = React.ComponentType<
  { row: Row<TFeatures, TData> } & React.ComponentProps<"tr">
>;

// A cell renderer standing in for DataTableCell in every row, e.g. a selectable cell; it
// composes with any rowComponent that leaves the row's cells to the core.
type DataTableCellComponent<
  TFeatures extends TableFeatures = TableFeatures,
  TData extends RowData = RowData,
> = React.ComponentType<{
  cell: Cell<TFeatures, TData, unknown>;
}>;

export {
  asDataTable,
  asDataTableColumn,
  dataTableMeta,
  getColumnMeta,
  getColumnLabel,
  withoutCellState,
  isRowHeaderCell,
  getCountedSelectedIds,
  isFilterSet,
  getChosenFacets,
  filterFn_facets,
  getFacetCounts,
  toSpreadsheetText,
};

export type {
  DataTableRequires,
  DataTableReactTable,
  DataTableFeatures,
  DataTableInstance,
  DataTableColumn,
  DataTableFilterProps,
  DataTableFilter,
  DataTableColumnVariant,
  DataTableColumnOption,
  DataTableColumnMeta,
  DataTableFilterColumnMeta,
  DataTableTableComponent,
  DataTableHeaderComponent,
  DataTableRowComponent,
  DataTableCellComponent,
};
