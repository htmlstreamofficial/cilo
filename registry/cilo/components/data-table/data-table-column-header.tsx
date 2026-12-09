"use client";

import * as React from "react";
import {
  createSortedRowModel,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  Subscribe,
  type Column,
  type RowData,
  type SortingState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  asDataTableColumn,
  getColumnLabel,
  getColumnMeta,
  type DataTableColumn,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: client-side sorting with the functions a column's "auto"
// sort picks from (datetime, alphanumeric, text).
const sortingFeatures = {
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
};

// Sorting on the server: the block sets `manualSorting` and fetches the sorted rows.
const manualSortingFeatures = { rowSortingFeature };

interface DataTableColumnHeaderProps<
  TFeatures extends DataTableRequires<"rowSortingFeature">,
  TData extends RowData,
  TValue,
> extends Omit<React.ComponentProps<"div">, "children" | "title"> {
  column: Column<TFeatures, TData, TValue>;
  // The header's text; the column's meta label, string header or id by default.
  title?: string;
}

// Hide is offered only when the table registers column visibility.
function canHide<TData extends RowData, TValue>(
  column: DataTableColumn<TData, TValue>,
) {
  return "toggleVisibility" in column && column.getCanHide();
}

// The sort state alone: what the trigger's arrow follows.
function sortingOf(state: { sorting?: SortingState }) {
  return state.sorting;
}

// A cell's first control the Tab key reaches: a button, or a stock Checkbox, which is a span.
function firstControl(cell: Element) {
  return Array.from(
    cell.querySelectorAll<HTMLElement>(
      "a[href], button, input:not([type='hidden']), select, textarea, [tabindex]",
    ),
  ).find(
    (control) =>
      control.tabIndex >= 0 &&
      !control.matches(":disabled, [aria-disabled='true']"),
  );
}

// What takes focus once a header cell goes: the nearest control in its row, the next cell's
// before the previous one's, else that neighbouring cell itself, else the table.
function nextFocus(cell: Element | null | undefined) {
  const cells = Array.from(cell?.parentElement?.children ?? []);
  const at = cells.indexOf(cell as Element);
  const order = [...cells.slice(at + 1), ...cells.slice(0, at).reverse()];
  const control = order.map(firstControl).find(Boolean);
  if (control) return control;
  // A cell, or the table once no other column is left, takes focus from a script alone.
  const fallback = (order[0] ?? cell?.closest("table") ?? undefined) as
    HTMLElement | undefined;
  if (fallback) fallback.tabIndex = -1;

  return fallback;
}

// shadcn's tasks header: a menu that sorts the column either way or hides it; the th
// itself carries aria-sort, which the core sets.
function DataTableColumnHeader<
  TFeatures extends DataTableRequires<"rowSortingFeature">,
  TData extends RowData,
  TValue,
>({
  column: columnProp,
  title,
  className,
  ...props
}: DataTableColumnHeaderProps<TFeatures, TData, TValue>) {
  const column = asDataTableColumn(columnProp);
  const label = title ?? getColumnLabel(column);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const align = getColumnMeta(column).align;

  // Read inside the header's own subscription, so a memoised header follows every sort.
  return (
    <Subscribe source={column.table.store} selector={sortingOf}>
      {() => {
        if (!column.getCanSort()) {
          return (
            <div
              data-slot="data-table-column-header"
              className={cn(className)}
              {...props}
            >
              {label}
            </div>
          );
        }

        const sorted = column.getIsSorted();
        const hideable = canHide(column);

        // Hide takes this header away with its column, so focus moves to a
        // neighbour's control, or to the neighbouring header itself.
        const hide = () => {
          const next = nextFocus(triggerRef.current?.closest("th"));
          column.toggleVisibility(false);
          if (next) requestAnimationFrame(() => next.focus());
        };

        return (
          <div
            data-slot="data-table-column-header"
            className={cn(
              "flex items-center gap-2",
              align === "end" && "justify-end",
              align === "center" && "justify-center",
              className,
            )}
            {...props}
          >
            <DropdownMenu>
              <DropdownMenuTrigger
                ref={triggerRef}
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className={cn(
                      align === "end" && "-me-2.5",
                      align !== "end" && align !== "center" && "-ms-2.5",
                    )}
                  />
                }
              >
                {label}
                {sorted === "desc" ? (
                  <IconPlaceholder
                    lucide="ArrowDownIcon"
                    hugeicons="ArrowDown01Icon"
                    phosphor="ArrowDownIcon"
                    tabler="IconArrowDown"
                    remixicon="RiArrowDownLine"
                    data-icon="inline-end"
                  />
                ) : sorted === "asc" ? (
                  <IconPlaceholder
                    lucide="ArrowUpIcon"
                    hugeicons="ArrowUp01Icon"
                    phosphor="ArrowUpIcon"
                    tabler="IconArrowUp"
                    remixicon="RiArrowUpLine"
                    data-icon="inline-end"
                  />
                ) : (
                  <IconPlaceholder
                    lucide="ChevronsUpDownIcon"
                    hugeicons="UnfoldMoreIcon"
                    phosphor="CaretUpDownIcon"
                    tabler="IconSelector"
                    remixicon="RiExpandUpDownLine"
                    data-icon="inline-end"
                  />
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
                    <IconPlaceholder
                      lucide="ArrowUpIcon"
                      hugeicons="ArrowUp01Icon"
                      phosphor="ArrowUpIcon"
                      tabler="IconArrowUp"
                      remixicon="RiArrowUpLine"
                    />
                    Asc
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
                    <IconPlaceholder
                      lucide="ArrowDownIcon"
                      hugeicons="ArrowDown01Icon"
                      phosphor="ArrowDownIcon"
                      tabler="IconArrowDown"
                      remixicon="RiArrowDownLine"
                    />
                    Desc
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                {hideable && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem onClick={hide}>
                        <IconPlaceholder
                          lucide="EyeOffIcon"
                          hugeicons="ViewOffIcon"
                          phosphor="EyeSlashIcon"
                          tabler="IconEyeOff"
                          remixicon="RiEyeOffLine"
                        />
                        Hide
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      }}
    </Subscribe>
  );
}

export { sortingFeatures, manualSortingFeatures, DataTableColumnHeader };
export type { DataTableColumnHeaderProps };
