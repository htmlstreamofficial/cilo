"use client";

import * as React from "react";
import {
  columnPinningFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  Subscribe,
  type Column,
  type ColumnPinningState,
  type RowData,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  asDataTableColumn,
  getColumnLabel,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: column pinning, the sizes a pinned column's sticky offset is
// computed from, and visibility, whose visible cells follow the pinned order.
const pinningFeatures = {
  columnPinningFeature,
  columnSizingFeature,
  columnVisibilityFeature,
};

interface DataTableColumnPinMenuProps<
  TFeatures extends DataTableRequires<
    "columnPinningFeature" | "columnSizingFeature"
  >,
  TData extends RowData,
  TValue,
> extends Omit<React.ComponentProps<typeof Button>, "children" | "render"> {
  column: Column<TFeatures, TData, TValue>;
  // What the trigger is named for; the column's meta label, string header or id by default.
  label?: string;
}

// The pinning state alone: what the trigger's name and the moves offered follow.
function pinningOf(state: { columnPinning?: ColumnPinningState }) {
  return state.columnPinning;
}

// Pins a column to the logical start or end of the row, or unpins it: the menu offers
// only the moves that change something. A column that cannot pin (a locked one) has none.
function DataTableColumnPinMenu<
  TFeatures extends DataTableRequires<
    "columnPinningFeature" | "columnSizingFeature"
  >,
  TData extends RowData,
  TValue,
>({
  column: columnProp,
  label,
  className,
  onFocus,
  ...props
}: DataTableColumnPinMenuProps<TFeatures, TData, TValue>) {
  const column = asDataTableColumn(columnProp);
  // A pin moves the column, and with it the trigger the closing menu hands focus back to,
  // without scrolling: that one focus brings the trigger back into view.
  const moved = React.useRef(false);
  const pin = (side: "start" | "end" | false) => {
    moved.current = true;
    column.pin(side);
  };
  const follow: NonNullable<React.ComponentProps<typeof Button>["onFocus"]> = (
    event,
  ) => {
    onFocus?.(event);
    if (!moved.current) return;
    moved.current = false;
    // Missing where nothing is laid out.
    event.currentTarget.scrollIntoView?.({
      block: "nearest",
      inline: "nearest",
    });
  };

  // Read inside the menu's own subscription, so a memoised menu follows every pin.
  return (
    <Subscribe source={column.table.store} selector={pinningOf}>
      {() => {
        if (!column.getCanPin()) return null;

        const name = label ?? getColumnLabel(column);
        const pinned = column.getIsPinned();

        return (
          <DropdownMenu>
            <DropdownMenuTrigger
              data-slot="data-table-column-pin-menu"
              data-pinned={pinned || undefined}
              render={
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className={className}
                  onFocus={follow}
                  {...props}
                />
              }
            >
              <IconPlaceholder
                lucide="PinIcon"
                hugeicons="PinIcon"
                phosphor="PushPinIcon"
                tabler="IconPin"
                remixicon="RiPushpinLine"
              />
              <span className="sr-only">
                {pinned
                  ? `Unpin or move ${name}, pinned to ${pinned}`
                  : `Pin ${name}`}
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
              <DropdownMenuGroup>
                {pinned !== "start" && (
                  <DropdownMenuItem onClick={() => pin("start")}>
                    <IconPlaceholder
                      lucide="PinIcon"
                      hugeicons="PinIcon"
                      phosphor="PushPinIcon"
                      tabler="IconPin"
                      remixicon="RiPushpinLine"
                    />
                    Pin to start
                  </DropdownMenuItem>
                )}
                {pinned !== "end" && (
                  <DropdownMenuItem onClick={() => pin("end")}>
                    <IconPlaceholder
                      lucide="PinIcon"
                      hugeicons="PinIcon"
                      phosphor="PushPinIcon"
                      tabler="IconPin"
                      remixicon="RiPushpinLine"
                    />
                    Pin to end
                  </DropdownMenuItem>
                )}
                {pinned && (
                  <DropdownMenuItem onClick={() => pin(false)}>
                    <IconPlaceholder
                      lucide="PinOffIcon"
                      hugeicons="PinOffIcon"
                      phosphor="PushPinSlashIcon"
                      tabler="IconPinnedOff"
                      remixicon="RiUnpinLine"
                    />
                    Unpin
                  </DropdownMenuItem>
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      }}
    </Subscribe>
  );
}

export { pinningFeatures, DataTableColumnPinMenu };

export type { DataTableColumnPinMenuProps };
