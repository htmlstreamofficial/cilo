"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import {
  columnFilteringFeature,
  createFilteredRowModel,
  filterFn_includesString,
  type ColumnFiltersState,
  type RowData,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  type DataTableReactTable,
  asDataTable,
  getColumnLabel,
  getColumnMeta,
  isFilterSet,
  type DataTableFilterProps,
  type DataTableInstance,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: filtering on the client, with the function a text column's
// "auto" filter resolves to, so the search box works on a string column as it is.
const filteringFeatures = {
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
};

// Filtering on the server: the block sets `manualFiltering` and fetches the filtered rows;
// includesString only names the "auto" filter of a text column, nothing filters here.
const manualFilteringFeatures = {
  columnFilteringFeature,
  filterFns: { includesString: filterFn_includesString },
};

interface DataTableToolbarProps<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
> extends Omit<React.ComponentProps<"div">, "children"> {
  table: DataTableReactTable<TFeatures, TData>;
  // A text box filtering one column, placeholder "Filter <label>..." by default.
  search?: { columnId: string; placeholder?: string };
  // Filters placed by hand, after the ones columns declare in `meta.filter`.
  children?: React.ReactNode;
  // The end of the toolbar, e.g. view options or an add button.
  actions?: React.ReactNode;
  // The wording of the result count read out once the filters settle.
  formatResults?: (count: number) => string;
  // A server table's own fetch state: the count waits for it to turn false.
  loading?: boolean;
}

function columnFilters(state: TableState<TableFeatures>): ColumnFiltersState {
  return (state as { columnFilters?: ColumnFiltersState }).columnFilters ?? [];
}

// Equal as data, a Date by its time: the filters a link or a reset sets are new objects.
function sameValue(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (a instanceof Date || b instanceof Date) {
    return (
      a instanceof Date && b instanceof Date && a.getTime() === b.getTime()
    );
  }
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const one = a as Record<string, unknown>;
  const other = b as Record<string, unknown>;
  const keys = Object.keys(one);

  return (
    keys.length === Object.keys(other).length &&
    keys.every((key) => key in other && sameValue(one[key], other[key]))
  );
}

// The same filters in any order, each value equal as data.
function sameFilters(a: ColumnFiltersState, b: ColumnFiltersState): boolean {
  return (
    a.length === b.length &&
    a.every((filter) =>
      b.some(
        (other) =>
          other.id === filter.id && sameValue(other.value, filter.value),
      ),
    )
  );
}

// The filters set differ from the initial ones: Reset, which restores those, changes something.
function differsFromInitial<TData extends RowData>(
  table: DataTableInstance<TData>,
  filters: ColumnFiltersState,
): boolean {
  const set = filters.filter((filter) => isFilterSet(table, filter));
  const initial = columnFilters(table.initialState).filter((filter) =>
    isFilterSet(table, filter),
  );

  return !sameFilters(set, initial);
}

// A control focus can move to: enabled, and not one taken out of the tab order.
const CONTROL =
  'input:not(:disabled):not([type="hidden"]):not([tabindex="-1"]), button:not(:disabled):not([tabindex="-1"])';

// Focus moves to the toolbar's first control left that is not Reset, else to its data table
// (searched up to a container holding another one, whose table is not this toolbar's).
function focusAfterReset(toolbar: Element | null, reset: HTMLElement) {
  const controls = toolbar?.querySelectorAll<HTMLElement>(CONTROL) ?? [];
  const control = [...controls].find((element) => element !== reset);
  if (control) {
    control.focus();
    return;
  }
  let scope = toolbar?.parentElement;
  while (scope) {
    const frames = scope.querySelectorAll('[data-slot="data-table"]');
    if (frames.length > 1) return;
    const table = frames[0]?.querySelector("table");
    if (table) {
      table.tabIndex = -1;
      table.focus();
      return;
    }
    scope = scope.parentElement;
  }
}

function defaultResults(count: number) {
  if (count === 0) return "No results";

  return count === 1 ? "1 result" : `${count} results`;
}

// What a result count follows: the filters, and the rows a server sends for them.
function queryOf(state: TableState<TableFeatures>) {
  const { columnFilters, globalFilter } = state as {
    columnFilters?: ColumnFiltersState;
    globalFilter?: unknown;
  };

  return { columnFilters, globalFilter };
}

// The rows the filters keep: the total a server reports as rowCount, else the filtered
// rows the table holds (under server filtering, the rows it was given).
function resultCount<TData extends RowData>(
  table: DataTableInstance<TData>,
): number {
  const { rowCount } = table.options as { rowCount?: number };

  return rowCount ?? table.getFilteredRowModel().rows.length;
}

// How long the filters and rows stay unchanged before the count is read out.
const RESULT_DELAY = 500;

// The filters that narrow the rows, each by the value its filter function resolves (as
// TanStack filters by it): an advanced rule still being written adds nothing.
function appliedFilters<TData extends RowData>(
  table: DataTableInstance<TData>,
  filters: ColumnFiltersState,
): ColumnFiltersState {
  const columns = table.getAllFlatColumnsById();

  return filters
    .filter((filter) => isFilterSet(table, filter))
    .map((filter) => {
      const filterFn = columns[filter.id]?.columnDef.filterFn;
      if (typeof filterFn !== "function" || !filterFn.resolveFilterValue) {
        return filter;
      }
      try {
        return {
          id: filter.id,
          value: filterFn.resolveFilterValue(filter.value),
        };
      } catch {
        return filter;
      }
    });
}

// What a reader was last told, or saw settle unannounced: the filters applied and the count.
interface ResultHeard {
  filters: ColumnFiltersState;
  globalFilter: unknown;
  count: number;
}

function heardOf<TData extends RowData>(
  table: DataTableInstance<TData>,
  filters: ColumnFiltersState | undefined,
  globalFilter: unknown,
  count: number,
): ResultHeard {
  return {
    filters: appliedFilters(table, filters ?? []),
    globalFilter: globalFilter === "" ? undefined : globalFilter,
    count,
  };
}

function sameHeard(a: ResultHeard, b: ResultHeard): boolean {
  return (
    a.count === b.count &&
    sameValue(a.globalFilter, b.globalFilter) &&
    sameFilters(a.filters, b.filters)
  );
}

interface DataTableResultStatusProps<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
> extends Omit<React.ComponentProps<"div">, "children"> {
  table: DataTableReactTable<TFeatures, TData>;
  formatResults?: (count: number) => string;
  // While true nothing new is read out; turning false reads out the settled count once, unless
  // the load followed a filter change that left the filters applied and the count as they were.
  loading?: boolean;
}

// A polite, visually hidden status that reads out the result count once a filter change
// settles. DataTableToolbar renders one; place it only beside a table without the toolbar.
function DataTableResultStatus<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
>({
  table: source,
  formatResults = defaultResults,
  loading,
  ...props
}: DataTableResultStatusProps<TFeatures, TData>) {
  const table = asDataTable(source);

  return (
    <table.Subscribe selector={queryOf}>
      {({ columnFilters, globalFilter }) => (
        <ResultAnnouncer
          table={table}
          filters={columnFilters}
          globalFilter={globalFilter}
          rows={table.options.data}
          manual={Boolean(table.options.manualFiltering)}
          loading={loading}
          count={resultCount(table)}
          format={formatResults}
          {...props}
        />
      )}
    </table.Subscribe>
  );
}

interface ResultAnnouncerProps<TData extends RowData> extends Omit<
  React.ComponentProps<"div">,
  "children"
> {
  table: DataTableInstance<TData>;
  filters: ColumnFiltersState | undefined;
  globalFilter: unknown;
  rows: unknown;
  manual: boolean;
  loading: boolean | undefined;
  count: number;
  format: (count: number) => string;
}

// "rows": a server is still to send the filtered rows; "settle": counting down to read out;
// "loaded": the same after a load no filter change started, which reads out even the same count.
type ResultPhase = "rows" | "settle" | "loaded" | null;

function ResultAnnouncer<TData extends RowData>({
  table,
  filters,
  globalFilter,
  rows,
  manual,
  loading,
  count,
  format,
  className,
  ...props
}: ResultAnnouncerProps<TData>) {
  const [seen, setSeen] = React.useState({
    filters,
    globalFilter,
    rows,
    loading,
  });
  const [phase, setPhase] = React.useState<ResultPhase>(null);
  // Each message is a new node, so the same count twice is still read out.
  const [message, setMessage] = React.useState<{
    text: string;
    id: number;
  } | null>(null);
  const formatRef = React.useRef(format);
  const heardRef = React.useRef<ResultHeard | null>(null);

  React.useLayoutEffect(() => {
    formatRef.current = format;
  });

  // A filter change clears the last count: on the client its rows are already here, under
  // server filtering they arrive in a later render (rows given with the change are stale).
  const queried =
    seen.filters !== filters || seen.globalFilter !== globalFilter;
  if (queried || seen.rows !== rows || seen.loading !== loading) {
    setSeen({ filters, globalFilter, rows, loading });
    if (queried) {
      // A given loading says when the rows are in, so the count only waits for it.
      setPhase(manual && loading === undefined ? "rows" : "settle");
      setMessage(null);
    } else if (seen.loading === true && loading === false) {
      // A load a filter change started settles as that change does; any other reads out.
      setPhase(phase === "settle" || phase === "rows" ? "settle" : "loaded");
    } else if (phase === "rows" && seen.rows !== rows) {
      setPhase("settle");
    }
  }

  // With no change pending, what the table shows is what a reader knows; a filter change that
  // settles on the same filters applied and the same count tells them nothing new.
  React.useEffect(() => {
    if (phase === null) {
      heardRef.current = heardOf(table, filters, globalFilter, count);
      return;
    }
    if ((phase !== "settle" && phase !== "loaded") || loading) return;
    const timer = setTimeout(() => {
      const now = heardOf(table, filters, globalFilter, count);
      const heard = heardRef.current;
      setPhase(null);
      if (phase === "settle" && heard && sameHeard(heard, now)) return;
      setMessage((last) => ({
        text: formatRef.current(count),
        id: (last?.id ?? 0) + 1,
      }));
    }, RESULT_DELAY);

    return () => clearTimeout(timer);
  }, [table, phase, loading, count, filters, globalFilter, rows]);

  return (
    <div
      role="status"
      data-slot="data-table-result-status"
      className={cn("sr-only", className)}
      {...props}
    >
      {message && <span key={message.id}>{message.text}</span>}
    </div>
  );
}

// shadcn's tasks toolbar: a search box, the declared filter of every column that can filter,
// the filters given as children, Reset while filters differ from the initial ones, a count status.
function DataTableToolbar<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
>({
  table: source,
  search,
  children,
  actions,
  formatResults,
  loading,
  className,
  ...props
}: DataTableToolbarProps<TFeatures, TData>) {
  const table = asDataTable(source);

  // Reset leaves with the filters, as may a control shown only while filtering, so the
  // reset is drawn before focus moves on.
  function reset(event: React.MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget;
    const toolbar = button.closest('[data-slot="data-table-toolbar"]');
    flushSync(() => table.resetColumnFilters());
    focusAfterReset(toolbar, button);
  }

  return (
    <table.Subscribe selector={columnFilters}>
      {(filters) => {
        const searched = search ? table.getColumn(search.columnId) : undefined;
        const placeholder =
          search?.placeholder ??
          (searched
            ? `Filter ${getColumnLabel(searched).toLowerCase()}...`
            : "");
        const declared = table.getAllLeafColumns().flatMap((column) => {
          const filter = getColumnMeta(column).filter;

          return filter && column.getCanFilter() ? [{ column, filter }] : [];
        });

        return (
          <div
            data-slot="data-table-toolbar"
            className={cn("flex items-center justify-between gap-2", className)}
            {...props}
          >
            <div className="flex flex-1 flex-wrap items-center gap-2">
              {searched && (
                <Input
                  aria-label={placeholder}
                  placeholder={placeholder}
                  value={(searched.getFilterValue() as string) ?? ""}
                  onChange={(event) =>
                    searched.setFilterValue(event.target.value)
                  }
                  className="h-8 w-40 lg:w-64"
                />
              )}
              {declared.map(({ column, filter }) => {
                // A helper makes its control without the row type: it takes this table's rows.
                const Control = filter.Component as React.ComponentType<
                  DataTableFilterProps<TData>
                >;

                return (
                  <Control key={column.id} column={column} table={table} />
                );
              })}
              {children}
              {differsFromInitial(table, filters) && (
                <Button variant="ghost" size="sm" data-reset="" onClick={reset}>
                  Reset
                  <IconPlaceholder
                    lucide="XIcon"
                    hugeicons="Cancel01Icon"
                    phosphor="XIcon"
                    tabler="IconX"
                    remixicon="RiCloseLine"
                    data-icon="inline-end"
                  />
                </Button>
              )}
            </div>
            {actions && (
              <div className="flex items-center gap-2">{actions}</div>
            )}
            <DataTableResultStatus
              table={table}
              formatResults={formatResults}
              loading={loading}
            />
          </div>
        );
      }}
    </table.Subscribe>
  );
}

export {
  filteringFeatures,
  manualFilteringFeatures,
  DataTableResultStatus,
  DataTableToolbar,
};
export type { DataTableToolbarProps, DataTableResultStatusProps };
