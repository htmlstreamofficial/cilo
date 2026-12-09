"use client";

import * as React from "react";
import {
  createPaginatedRowModel,
  rowPaginationFeature,
  type RowData,
  type RowSelectionState,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  type DataTableReactTable,
  asDataTable,
  getCountedSelectedIds,
  type DataTableInstance,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures` to page rows in the browser.
const paginationFeatures = {
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
};

// Spread instead when the server pages: set `manualPagination` and `rowCount` on the table.
const manualPaginationFeatures = { rowPaginationFeature };

const PAGE_SIZES = [10, 20, 25, 30, 40, 50];

interface DataTablePaginationProps<
  TFeatures extends DataTableRequires<"rowPaginationFeature">,
  TData extends RowData,
> extends Omit<React.ComponentProps<"div">, "children"> {
  table: DataTableReactTable<TFeatures, TData>;
  // The rows-per-page choices; the table's current page size is added when missing.
  pageSizes?: number[];
}

// The state slices the counts and the page position read, of any table (each slice typed,
// absent where a feature is not registered); expanded rows count as page rows.
function pagingState(state: TableState<TableFeatures>) {
  const {
    pagination,
    rowSelection,
    columnFilters,
    globalFilter,
    grouping,
    expanded,
  } = state;

  return {
    pagination,
    rowSelection,
    columnFilters,
    globalFilter,
    grouping,
    expanded,
  };
}

// shadcn's "n of m row(s) selected", of the rows the filters keep at any depth (never a
// group's own row); with server paging m is rowCount, left out when the server does not say it.
function selectionLabel<TData extends RowData>(
  table: DataTableInstance<TData>,
  rowSelection: RowSelectionState = {},
) {
  if (!table.options.manualPagination) {
    const selected = table.getFilteredSelectedRowModel().flatRows.length;

    return `${selected} of ${table.getFilteredRowModel().flatRows.length} row(s) selected.`;
  }
  const selected = getCountedSelectedIds(table, rowSelection).length;
  const total = table.options.rowCount ?? -1;

  return total < 0
    ? `${selected} row(s) selected.`
    : `${selected} of ${total} row(s) selected.`;
}

// "Page n of m", an empty table on page 1 of 1; a count of -1 is one the server does not
// know, so the position has no "of".
function pagePosition(pageIndex: number, pageCount: number) {
  if (pageCount < 0) return `Page ${pageIndex + 1}`;
  const pages = Math.max(pageCount, 1);

  return `Page ${Math.min(pageIndex + 1, pages)} of ${pages}`;
}

// shadcn's tasks pagination: the selection count when rows can be selected, rows per
// page, the page position and first/previous/next/last, disabled at the ends.
function DataTablePagination<
  TFeatures extends DataTableRequires<"rowPaginationFeature">,
  TData extends RowData,
>({
  table: owned,
  pageSizes = PAGE_SIZES,
  className,
  ...props
}: DataTablePaginationProps<TFeatures, TData>) {
  const table = asDataTable(owned);
  const labelId = React.useId();

  return (
    <table.Subscribe selector={pagingState}>
      {({ pagination, rowSelection }) => {
        const { pageIndex, pageSize } = pagination;
        const sizes = [...new Set([...pageSizes, pageSize])].sort(
          (a, b) => a - b,
        );
        const items = sizes.map((size) => ({ value: size, label: `${size}` }));

        return (
          <div
            data-slot="data-table-pagination"
            className={cn(
              "flex flex-wrap items-center justify-between gap-4 px-2",
              className,
            )}
            {...props}
          >
            {"getSelectedRowIds" in table ? (
              <p
                aria-live="polite"
                className="text-sm text-muted-foreground tabular-nums"
              >
                {selectionLabel(table, rowSelection)}
              </p>
            ) : null}
            <div className="ms-auto flex flex-wrap items-center gap-6 lg:gap-8">
              <div className="flex items-center gap-2">
                <p id={labelId} className="text-sm font-medium">
                  Rows per page
                </p>
                <Select
                  items={items}
                  value={pageSize}
                  onValueChange={(value) => value && table.setPageSize(value)}
                >
                  <SelectTrigger
                    size="sm"
                    className="w-20"
                    aria-labelledby={labelId}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {items.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
              <p
                aria-live="polite"
                className="text-sm font-medium tabular-nums"
              >
                {pagePosition(pageIndex, table.getPageCount())}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="hidden lg:inline-flex"
                  onClick={() => table.firstPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  <span className="sr-only">Go to first page</span>
                  <IconPlaceholder
                    lucide="ChevronsLeftIcon"
                    hugeicons="ArrowLeftDoubleIcon"
                    phosphor="CaretDoubleLeftIcon"
                    tabler="IconChevronsLeft"
                    remixicon="RiArrowLeftDoubleLine"
                    className="rtl:rotate-180"
                  />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={() => table.previousPage()}
                  disabled={!table.getCanPreviousPage()}
                >
                  <span className="sr-only">Go to previous page</span>
                  <IconPlaceholder
                    lucide="ChevronLeftIcon"
                    hugeicons="ArrowLeft01Icon"
                    phosphor="CaretLeftIcon"
                    tabler="IconChevronLeft"
                    remixicon="RiArrowLeftSLine"
                    className="rtl:rotate-180"
                  />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={() => table.nextPage()}
                  disabled={!table.getCanNextPage()}
                >
                  <span className="sr-only">Go to next page</span>
                  <IconPlaceholder
                    lucide="ChevronRightIcon"
                    hugeicons="ArrowRight01Icon"
                    phosphor="CaretRightIcon"
                    tabler="IconChevronRight"
                    remixicon="RiArrowRightSLine"
                    className="rtl:rotate-180"
                  />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="hidden lg:inline-flex"
                  onClick={() => table.lastPage()}
                  disabled={!table.getCanLastPage()}
                >
                  <span className="sr-only">Go to last page</span>
                  <IconPlaceholder
                    lucide="ChevronsRightIcon"
                    hugeicons="ArrowRightDoubleIcon"
                    phosphor="CaretDoubleRightIcon"
                    tabler="IconChevronsRight"
                    remixicon="RiArrowRightDoubleLine"
                    className="rtl:rotate-180"
                  />
                </Button>
              </div>
            </div>
          </div>
        );
      }}
    </table.Subscribe>
  );
}

export { paginationFeatures, manualPaginationFeatures, DataTablePagination };
export type { DataTablePaginationProps };
