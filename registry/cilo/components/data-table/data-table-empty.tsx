"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import type { ColumnFilter, RowData } from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { useDataTableCoreContext } from "@/components/ui/cilo/data-table/data-table";
import {
  type DataTableReactTable,
  asDataTable,
  isFilterSet,
  type DataTableInstance,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

interface DataTableEmptyStateProps extends Omit<
  React.ComponentProps<typeof Empty>,
  "title"
> {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  // Next steps under the text, e.g. a button that adds the first row.
  children?: React.ReactNode;
}

// shadcn's empty state on the stock Empty, for the core's empty row: `<DataTable empty>`.
function DataTableEmptyState({
  icon,
  title,
  description,
  children,
  ...props
}: DataTableEmptyStateProps) {
  return (
    <Empty {...props}>
      <EmptyHeader>
        {icon && <EmptyMedia variant="icon">{icon}</EmptyMedia>}
        <EmptyTitle>{title}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
      {children && <EmptyContent>{children}</EmptyContent>}
    </Empty>
  );
}

// The filters a table narrows its rows by.
function queryOf(state: object) {
  const { columnFilters, globalFilter } = state as {
    columnFilters?: ColumnFilter[];
    globalFilter?: unknown;
  };

  return { columnFilters, globalFilter };
}

// Whether any column filter or the global filter (when registered) narrows the rows.
function isFiltered<TData extends RowData>(
  table: DataTableInstance<TData>,
  { columnFilters, globalFilter }: ReturnType<typeof queryOf>,
): boolean {
  return (
    (columnFilters ?? []).some((filter) => isFilterSet(table, filter)) ||
    (globalFilter !== undefined && globalFilter !== null && globalFilter !== "")
  );
}

// The nearest toolbar around this data table takes focus, else the table itself; the search
// stops at a container that also holds another data table, whose toolbar is not this one's.
function focusAfterClear(table: HTMLTableElement | null) {
  if (!table) return;
  let scope = table.closest('[data-slot="data-table"]')?.parentElement;
  while (
    scope &&
    scope.querySelectorAll('[data-slot="data-table"]').length === 1
  ) {
    const toolbar = scope.querySelector('[data-slot="data-table-toolbar"]');
    // Reset restores the initial filters just cleared, so focus never lands on it.
    const control = toolbar?.querySelector<HTMLElement>(
      "input:not(:disabled), button:not(:disabled):not([data-reset])",
    );
    if (control) {
      control.focus();
      return;
    }
    scope = scope.parentElement;
  }
  table.tabIndex = -1;
  table.focus();
}

interface DataTableNoResultsProps<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
> extends Omit<DataTableEmptyStateProps, "title" | "children"> {
  table: DataTableReactTable<TFeatures, TData>;
  title?: React.ReactNode;
}

// A filtered table that kept no row says so and offers to clear the filters; an unfiltered
// one shows shadcn's "No results.". Render it inside <DataTable>, e.g. as its `empty`.
function DataTableNoResults<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
>({
  table: source,
  title = "No matching rows",
  description = "No rows match the current filters.",
  ...props
}: DataTableNoResultsProps<TFeatures, TData>) {
  const table = asDataTable(source);
  const { tableRef } = useDataTableCoreContext();

  // Clears to nothing, not to the initial filters; the button leaves with them, as does the
  // toolbar's Reset, so the rows are drawn back before focus moves on.
  function clear() {
    flushSync(() => {
      table.resetColumnFilters(true);
      if ("setGlobalFilter" in table) table.setGlobalFilter("");
    });
    focusAfterClear(tableRef.current);
  }

  return (
    <table.Subscribe selector={queryOf}>
      {(query) =>
        isFiltered(table, query) ? (
          <DataTableEmptyState
            icon={
              <IconPlaceholder
                lucide="SearchXIcon"
                tabler="IconSearchOff"
                hugeicons="SearchRemoveIcon"
                phosphor="MagnifyingGlassMinusIcon"
                remixicon="RiSearchLine"
              />
            }
            title={title}
            description={description}
            {...props}
          >
            <Button variant="outline" size="sm" onClick={clear}>
              Clear filters
            </Button>
          </DataTableEmptyState>
        ) : (
          "No results."
        )
      }
    </table.Subscribe>
  );
}

export { DataTableEmptyState, DataTableNoResults };
export type { DataTableEmptyStateProps, DataTableNoResultsProps };
