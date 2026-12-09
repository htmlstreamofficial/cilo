"use client";

import type * as React from "react";
import {
  createExpandedRowModel,
  rowExpandingFeature,
  Subscribe,
  type DisplayColumnDef,
  type Row,
  type ExpandedState,
  type RowData,
  type StockFeatures,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import type { DataTableRequires } from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures` to let rows expand: into their sub-rows (`getSubRows`) or
// into the detail row DataTable's renderSubRow draws (`getRowCanExpand`).
const expandingFeatures = {
  rowExpandingFeature,
  expandedRowModel: createExpandedRowModel(),
};

// A click on a toggle expands; it never reaches a row's own onRowClick.
function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
}

// Points to the inline end while closed (flipped in RTL) and down while open.
function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <IconPlaceholder
      lucide="ChevronRightIcon"
      hugeicons="ArrowRight01Icon"
      phosphor="CaretRightIcon"
      tabler="IconChevronRight"
      remixicon="RiArrowRightSLine"
      className={cn(
        "transition-transform motion-reduce:transition-none rtl:rotate-180",
        expanded && "rotate-90 rtl:rotate-90",
      )}
    />
  );
}

// A row's expansion: every row's while all are expanded.
function expandedOf(state: { expanded?: ExpandedState }, rowId: string) {
  const { expanded } = state;

  return expanded === true || Boolean(expanded?.[rowId]);
}

type ExpandRequires = DataTableRequires<"rowExpandingFeature">;

interface DataTableExpandButtonProps<
  TFeatures extends ExpandRequires,
  TData extends RowData,
> extends Omit<React.ComponentProps<typeof Button>, "children"> {
  row: Row<TFeatures, TData>;
  // Names the button "Expand <label>"; "Expand row" without it.
  label?: string;
  // The id of the element holding what the button opens, such as its DataTableBody.
  "aria-controls"?: string;
}

// A chevron that expands or collapses its row, for any cell; nothing on a row that
// cannot expand. Its name stays the same, aria-expanded says which way it is.
function DataTableExpandButton<
  TFeatures extends ExpandRequires,
  TData extends RowData,
>({
  row: owner,
  label,
  "aria-controls": controls,
  className,
  onClick,
  ...props
}: DataTableExpandButtonProps<TFeatures, TData>) {
  // The table's feature set is invariant: checked at the call, read here as the one it needs.
  const row = owner as unknown as Row<ExpandRequires, TData>;

  // Reads the row inside its own subscription, so a memoised button still follows it.
  return (
    <Subscribe
      source={row.table.store}
      selector={(state) => expandedOf(state, row.id)}
    >
      {() => {
        if (!row.getCanExpand()) return null;
        const expanded = row.getIsExpanded();

        return (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-expanded={expanded}
            aria-controls={controls}
            data-expanded={expanded || undefined}
            data-slot="data-table-expand-button"
            className={className}
            {...props}
            onClick={(event) => {
              stopRowClick(event);
              row.toggleExpanded();
              onClick?.(event);
            }}
          >
            <Chevron expanded={expanded} />
            <span className="sr-only">
              {label ? `Expand ${label}` : "Expand row"}
            </span>
          </Button>
        );
      }}
    </Subscribe>
  );
}

// The toggle, the stock cell's padding in the widest shadcn style and one level of indent:
// a sized cell clips more, so a deeper tree sets its own `size` on the column.
const EXPAND_COLUMN_SIZE = 76;

interface DataTableExpandColumnOptions<
  TFeatures extends ExpandRequires,
  TData extends RowData,
> {
  // The column's id, "expand" by default.
  id?: string;
  // The header button's accessible name, "Expand all rows" by default.
  label?: string;
  // What each row's button is named for, e.g. its title.
  getRowLabel?: (row: Row<TFeatures, TData>) => string;
}

// A display column of toggles, not sorted or hidden: the header opens or closes every row, a
// row's toggle sits indented by depth. Called as createExpandColumn<typeof features, Row>().
function createExpandColumn<
  TFeatures extends ExpandRequires,
  TData extends RowData,
>({
  id = "expand",
  label = "Expand all rows",
  getRowLabel,
}: DataTableExpandColumnOptions<TFeatures, TData> = {}): DisplayColumnDef<
  TFeatures,
  TData
> {
  // The table's features are checked at the call; the column is built over every stock one.
  const column: DisplayColumnDef<StockFeatures, TData> = {
    id,
    // Read only by a table with sized columns, where TanStack's default would be 150.
    size: EXPAND_COLUMN_SIZE,
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => {
      const expanded = table.getIsAllRowsExpanded();

      return (
        <Button
          variant="ghost"
          size="icon-sm"
          aria-expanded={expanded}
          disabled={!table.getCanSomeRowsExpand()}
          onClick={(event) => {
            stopRowClick(event);
            table.toggleAllRowsExpanded();
          }}
        >
          <Chevron expanded={expanded} />
          <span className="sr-only">{label}</span>
        </Button>
      );
    },
    cell: ({ row: cellRow }) => {
      const row = cellRow as unknown as Row<TFeatures, TData>;

      return (
        <div
          data-depth={row.depth}
          style={
            {
              "--dt-indent": `calc(var(--spacing) * ${row.depth * 4})`,
            } as React.CSSProperties
          }
          className="flex items-center ps-(--dt-indent)"
        >
          <DataTableExpandButton row={row} label={getRowLabel?.(row)} />
        </div>
      );
    },
  };

  return column as unknown as DisplayColumnDef<TFeatures, TData>;
}

export { expandingFeatures, DataTableExpandButton, createExpandColumn };
export type { DataTableExpandButtonProps, DataTableExpandColumnOptions };
