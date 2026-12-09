"use client";

import type * as React from "react";
import {
  aggregationFn_count,
  aggregationFn_extent,
  aggregationFn_first,
  aggregationFn_last,
  aggregationFn_max,
  aggregationFn_mean,
  aggregationFn_median,
  aggregationFn_min,
  aggregationFn_sum,
  aggregationFn_unique,
  aggregationFn_uniqueCount,
  columnGroupingFeature,
  createExpandedRowModel,
  createGroupedRowModel,
  rowAggregationFeature,
  rowExpandingFeature,
  type CellContext,
  type ExpandedState,
  type GroupingState,
  type RowData,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  type DataTableReactTable,
  asDataTable,
  getColumnLabel,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: grouping, the rows each group expands to, and every stock
// aggregation, so a column's `aggregationFn` may name any of them ("auto" picks sum or extent).
const groupingFeatures = {
  columnGroupingFeature,
  rowAggregationFeature,
  rowExpandingFeature,
  groupedRowModel: createGroupedRowModel(),
  expandedRowModel: createExpandedRowModel(),
  aggregationFns: {
    sum: aggregationFn_sum,
    min: aggregationFn_min,
    max: aggregationFn_max,
    extent: aggregationFn_extent,
    mean: aggregationFn_mean,
    median: aggregationFn_median,
    unique: aggregationFn_unique,
    uniqueCount: aggregationFn_uniqueCount,
    count: aggregationFn_count,
    first: aggregationFn_first,
    last: aggregationFn_last,
  },
};

type GroupingRequires = DataTableRequires<
  "columnGroupingFeature" | "rowExpandingFeature"
>;

interface DataTableGroupingMenuProps<
  TFeatures extends GroupingRequires,
  TData extends RowData,
> extends Omit<
  React.ComponentProps<typeof DropdownMenuTrigger>,
  "render" | "children" | "className"
> {
  table: DataTableReactTable<TFeatures, TData>;
  // Nested groups, one level per checked column in the order checked; one column at a time
  // from radio items when false.
  multiple?: boolean;
  className?: string;
}

// The grouping, and the expanded rows the expand and collapse items follow.
function groupingState(state: {
  grouping?: GroupingState;
  expanded?: ExpandedState;
}) {
  const { grouping = [], expanded } = state;

  return { grouping, expanded };
}

// A Group by button whose menu groups rows by any column that can group, ungroups them and
// expands or collapses every group.
function DataTableGroupingMenu<
  TFeatures extends GroupingRequires,
  TData extends RowData,
>({
  table: owner,
  multiple = true,
  className,
  ...props
}: DataTableGroupingMenuProps<TFeatures, TData>) {
  const table = asDataTable(owner);

  return (
    <table.Subscribe selector={groupingState}>
      {({ grouping }) => {
        // In declared order: the table's own draws grouped columns first or drops them, and
        // an item of the open menu would change places under the focus and the pointer.
        const columns = table
          .getAllFlatColumns()
          .filter(
            (column) => column.columns.length === 0 && column.getCanGroup(),
          );
        const grouped = grouping
          .map((id) => table.getColumn(id))
          .filter((column) => column !== undefined)
          .map((column) => getColumnLabel(column));

        return (
          <DropdownMenu>
            <DropdownMenuTrigger
              data-slot="data-table-grouping-menu"
              render={
                <Button variant="outline" size="sm" className={className} />
              }
              {...props}
            >
              <IconPlaceholder
                lucide="LayersIcon"
                hugeicons="Layers01Icon"
                phosphor="StackIcon"
                tabler="IconStack2"
                remixicon="RiStackLine"
                data-icon="inline-start"
              />
              Group by
              {grouped.length > 0 && (
                <span className="text-muted-foreground">
                  <span className="sr-only">:</span> {grouped.join(", ")}
                </span>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuLabel>Group rows by</DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              {multiple ? (
                <DropdownMenuGroup>
                  {columns.map((column) => (
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      checked={column.getIsGrouped()}
                      onCheckedChange={() => column.toggleGrouping()}
                    >
                      {getColumnLabel(column)}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuGroup>
              ) : (
                <DropdownMenuRadioGroup
                  value={grouping[0] ?? ""}
                  onValueChange={(id: string) => table.setGrouping([id])}
                >
                  {columns.map((column) => (
                    <DropdownMenuRadioItem key={column.id} value={column.id}>
                      {getColumnLabel(column)}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  disabled={
                    grouping.length === 0 || table.getIsAllRowsExpanded()
                  }
                  onClick={() => table.toggleAllRowsExpanded(true)}
                >
                  Expand all
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={!table.getIsSomeRowsExpanded()}
                  onClick={() => table.toggleAllRowsExpanded(false)}
                >
                  Collapse all
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={grouping.length === 0}
                  onClick={() => table.setGrouping([])}
                >
                  Ungroup
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      }}
    </table.Subscribe>
  );
}

// How a cell shows its value when no renderer is given, as the stock default cell does.
function plainValue(value: unknown): React.ReactNode {
  return value === null || value === undefined ? null : String(value);
}

// A click on the toggle expands its group; it never reaches a row's own onRowClick.
function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
}

interface DataTableGroupedCellOptions {
  // The unit read after a group's row count, visually hidden: "rows" by default, "row" for one.
  countLabel?: (count: number) => string;
}

function defaultCountLabel(count: number) {
  return count === 1 ? "row" : "rows";
}

// A grouping table's `cell`: the group's own row gets an expand toggle with the value and the
// rows it holds at every depth, other columns stay empty there, and ordinary rows render as given.
function groupedCell<
  TFeatures extends GroupingRequires,
  TData extends RowData,
  TValue,
>(
  render?: (context: CellContext<TFeatures, TData, TValue>) => React.ReactNode,
  { countLabel = defaultCountLabel }: DataTableGroupedCellOptions = {},
): (context: CellContext<TFeatures, TData, TValue>) => React.ReactNode {
  return function GroupedCell(context) {
    // The table's feature set is invariant: checked at the call, read here as the one it needs.
    const { cell, row } = context as unknown as CellContext<
      GroupingRequires,
      TData,
      TValue
    >;
    if (row.getIsGrouped() && !cell.getIsGrouped()) return null;
    const content = render ? render(context) : plainValue(context.getValue());
    if (!row.getIsGrouped()) return content;
    const expanded = row.getIsExpanded();
    // Leaf rows at every depth, so a region over two reps still counts its sales.
    const count = row
      .getLeafRows()
      .filter((leaf) => !leaf.getIsGrouped()).length;

    return (
      <div
        style={
          { "--dt-indent": `${row.depth * 1.5}rem` } as React.CSSProperties
        }
        className="ps-(--dt-indent)"
      >
        <Button
          variant="ghost"
          size="sm"
          aria-expanded={expanded}
          className="-ms-2.5"
          onClick={(event) => {
            stopRowClick(event);
            row.toggleExpanded();
          }}
        >
          {expanded ? (
            <IconPlaceholder
              lucide="ChevronDownIcon"
              hugeicons="ArrowDown01Icon"
              phosphor="CaretDownIcon"
              tabler="IconChevronDown"
              remixicon="RiArrowDownSLine"
              data-icon="inline-start"
            />
          ) : (
            <IconPlaceholder
              lucide="ChevronRightIcon"
              hugeicons="ArrowRight01Icon"
              phosphor="CaretRightIcon"
              tabler="IconChevronRight"
              remixicon="RiArrowRightSLine"
              data-icon="inline-start"
              className="rtl:rotate-180"
            />
          )}
          {content}{" "}
          <span aria-hidden className="text-muted-foreground">
            ({count})
          </span>
          <span className="sr-only">{`(${count} ${countLabel(count)})`}</span>
        </Button>
      </div>
    );
  };
}

export { groupingFeatures, DataTableGroupingMenu, groupedCell };
export type { DataTableGroupingMenuProps, DataTableGroupedCellOptions };
