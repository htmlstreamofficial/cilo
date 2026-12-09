"use client";

import * as React from "react";
import { columnVisibilityFeature, type RowData } from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IconPlaceholder } from "@/lib/icon-placeholder";

import {
  type DataTableReactTable,
  asDataTable,
  getColumnLabel,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures` for a table that shows DataTableViewOptions.
const visibilityFeatures = { columnVisibilityFeature };

interface DataTableViewOptionsProps<
  TFeatures extends DataTableRequires<"columnVisibilityFeature">,
  TData extends RowData,
> extends Omit<React.ComponentProps<typeof Button>, "children"> {
  table: DataTableReactTable<TFeatures, TData>;
}

// shadcn's tasks example: every hideable data column, named as its header outside the table;
// leaf columns, so the columns under a header group are offered too.
function DataTableViewOptions<
  TFeatures extends DataTableRequires<"columnVisibilityFeature">,
  TData extends RowData,
>({
  table: owner,
  className,
  ...props
}: DataTableViewOptionsProps<TFeatures, TData>) {
  const table = asDataTable(owner);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            data-slot="data-table-view-options"
            variant="outline"
            size="sm"
            className={cn("ms-auto", className)}
            {...props}
          />
        }
      >
        <IconPlaceholder
          lucide="Settings2Icon"
          hugeicons="Settings05Icon"
          phosphor="SlidersHorizontalIcon"
          tabler="IconAdjustmentsHorizontal"
          remixicon="RiEqualizerLine"
          data-icon="inline-start"
        />
        View
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <table.Subscribe selector={(state) => state.columnVisibility}>
          {() => (
            <DropdownMenuGroup>
              {table
                .getAllLeafColumns()
                .filter(
                  (column) =>
                    typeof column.accessorFn !== "undefined" &&
                    column.getCanHide(),
                )
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(value)}
                  >
                    {getColumnLabel(column)}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuGroup>
          )}
        </table.Subscribe>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { visibilityFeatures, DataTableViewOptions };
export type { DataTableViewOptionsProps };
