"use client";

import * as React from "react";
import type { RowData } from "@tanstack/react-table";

import { Skeleton } from "@/components/ui/skeleton";
import { TableBody, TableRow } from "@/components/ui/table";

import {
  DataTableColumnCell,
  useDataTableCoreContext,
} from "@/components/ui/cilo/data-table/data-table";
import {
  getColumnMeta,
  type DataTableInstance,
} from "@/components/ui/cilo/data-table/data-table-types";

interface DataTableSkeletonProps extends Omit<
  React.ComponentProps<typeof TableBody>,
  "children"
> {
  // How many placeholder rows stand in for the page being fetched.
  rows?: number;
  // What a screen reader finds in place of the placeholder rows, which are hidden from it.
  label?: string;
}

// The slices that decide which columns show and in what order.
function columnState(state: object) {
  const { columnVisibility, columnOrder, columnPinning, grouping } = state as {
    columnVisibility?: unknown;
    columnOrder?: unknown;
    columnPinning?: unknown;
    grouping?: unknown;
  };

  return { columnVisibility, columnOrder, columnPinning, grouping };
}

// The header's leaf row, so cells follow it: visible, ordered, grouped and pinned as drawn.
function leafColumns<TData extends RowData>(table: DataTableInstance<TData>) {
  const leaves = table.getHeaderGroups().at(-1)?.headers ?? [];

  return leaves.map((header) => header.column);
}

// A body of placeholder rows under the real header while a manual table fetches its page:
// each visible column draws its meta.skeleton, or a stock Skeleton line, laid out as its cells.
function DataTableSkeleton({
  rows = 5,
  label = "Loading…",
  className,
  ...props
}: DataTableSkeletonProps) {
  const { table } = useDataTableCoreContext();

  return (
    <table.Subscribe selector={columnState}>
      {() => {
        const columns = leafColumns(table);

        return (
          <TableBody aria-busy="true" className={className} {...props}>
            {Array.from({ length: rows }, (_, index) => (
              // The group whose tints the core's pinned cells repeat, as on its own rows.
              <TableRow
                key={index}
                data-skeleton=""
                aria-hidden={index > 0 || undefined}
                className="group/data-table-row"
              >
                {columns.map((column, position) => {
                  const meta = getColumnMeta(column);
                  const said = index === 0 && position === 0;

                  return (
                    <DataTableColumnCell key={column.id} column={column}>
                      {said && <span className="sr-only">{label}</span>}
                      <div aria-hidden>
                        {meta.skeleton ?? <Skeleton className="h-4 w-full" />}
                      </div>
                    </DataTableColumnCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        );
      }}
    </table.Subscribe>
  );
}

export { DataTableSkeleton };
export type { DataTableSkeletonProps };
