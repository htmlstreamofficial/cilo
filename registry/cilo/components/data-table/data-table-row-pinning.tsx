"use client";

import * as React from "react";
import {
  rowPinningFeature,
  Subscribe,
  type DisplayColumnDef,
  type Row,
  type RowData,
  type RowPinningPosition,
  type StockFeatures,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useDataTablePartContext } from "@/components/ui/cilo/data-table/data-table";
import type { DataTableRequires } from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures` to let rows be pinned to the top or bottom of the table.
const rowPinningFeatures = { rowPinningFeature };

type RowPinRequires = DataTableRequires<"rowPinningFeature">;

interface DataTableRowPinButtonProps<
  TFeatures extends RowPinRequires,
  TData extends RowData,
> extends Omit<React.ComponentProps<typeof Button>, "children" | "render"> {
  row: Row<TFeatures, TData>;
  // Names the button "Pin <label>" or "Unpin <label>"; "row" without it.
  label?: string;
  // Offers the bottom as well, from a menu instead of a single toggle.
  bottom?: boolean;
}

// A click on the button or in its portaled menu never reaches onRowClick.
function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
}

// How many frames focus waits for a moved row to be drawn, about a second.
const FOLLOW_FRAMES = 60;

// Focus left with the old button, and nothing has taken it since.
function focusLost() {
  const active = document.activeElement;

  return !active || active === document.body;
}

// A pinned row moves to another body and remounts, so focus follows it to its new button; a
// virtual body first scrolls to a row it has not drawn. One no body draws leaves it on the table.
function refocus(
  table: HTMLTableElement | null,
  rowId: string,
  reveal: (rowId: string) => boolean,
) {
  let frame = 0;
  const step = () => {
    if (!focusLost()) return;
    const row = Array.from(
      table?.querySelectorAll<HTMLElement>("tr[data-row-id]") ?? [],
    ).find((tr) => tr.getAttribute("data-row-id") === rowId);
    const button = row?.querySelector<HTMLElement>("[data-row-pin]");
    if (button) return button.focus();
    const coming = frame > 0 || reveal(rowId);
    frame += 1;
    if (coming && frame < FOLLOW_FRAMES) return requestAnimationFrame(step);
    if (!table?.isConnected) return;
    table.tabIndex = -1;
    table.focus();
  };
  requestAnimationFrame(step);
}

const POSITIONS = [
  { value: "top", label: "Pin to top" },
  { value: "bottom", label: "Pin to bottom" },
  { value: "none", label: "Unpin" },
] as const;

// Not named PinIcon: the CLI imports an icon of that name into this file.
function PinGlyph({ pinned }: { pinned: boolean }) {
  return pinned ? (
    <IconPlaceholder
      lucide="PinOffIcon"
      hugeicons="PinOffIcon"
      phosphor="PushPinSlashIcon"
      tabler="IconPinnedOff"
      remixicon="RiUnpinLine"
    />
  ) : (
    <IconPlaceholder
      lucide="PinIcon"
      hugeicons="PinIcon"
      phosphor="PushPinIcon"
      tabler="IconPin"
      remixicon="RiPushpinLine"
    />
  );
}

// What the button shows: where its row is pinned and whether it may pin, which an
// enableRowPinning predicate may derive from any state (one pinned row at a time).
function pinView<TData extends RowData>(row: Row<RowPinRequires, TData>) {
  return { pinned: row.getIsPinned(), canPin: row.getCanPin() };
}

// A ghost icon button that pins its row to the top or unpins it; with `bottom`, a menu
// picks the top, the bottom or neither.
function DataTableRowPinButton<
  TFeatures extends RowPinRequires,
  TData extends RowData,
>({
  row: owner,
  label = "row",
  bottom = false,
  className,
  disabled,
  onClick,
  ...props
}: DataTableRowPinButtonProps<TFeatures, TData>) {
  // The table's feature set is invariant: checked at the call, read here as the one it needs.
  const row = owner as unknown as Row<RowPinRequires, TData>;
  const { tableRef, revealRow } = useDataTablePartContext();

  const pin = (position: RowPinningPosition) => {
    row.pin(position);
    refocus(tableRef.current, row.id, (id) => revealRow.current?.(id) ?? false);
  };

  // Read inside the button's own subscription, so a memoised button follows every change.
  return (
    <Subscribe source={row.table.store} selector={() => pinView(row)}>
      {({ pinned, canPin }) => {
        if (!bottom) {
          return (
            <Button
              variant="ghost"
              size="icon-sm"
              data-row-pin=""
              disabled={!canPin || disabled}
              data-slot="data-table-row-pin-button"
              className={className}
              {...props}
              onClick={(event) => {
                stopRowClick(event);
                pin(pinned ? false : "top");
                onClick?.(event);
              }}
            >
              <PinGlyph pinned={Boolean(pinned)} />
              <span className="sr-only">
                {pinned ? `Unpin ${label}` : `Pin ${label}`}
              </span>
            </Button>
          );
        }

        return (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className={className}
                  onClick={onClick}
                  {...props}
                />
              }
              data-row-pin=""
              data-slot="data-table-row-pin-button"
              disabled={!canPin || disabled}
              onClick={stopRowClick}
            >
              <PinGlyph pinned={Boolean(pinned)} />
              <span className="sr-only">
                {pinned ? `Pinned ${label}` : `Pin ${label}`}
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-40"
              onClick={stopRowClick}
            >
              <DropdownMenuRadioGroup
                value={pinned || "none"}
                onValueChange={(value: string) =>
                  pin(value === "none" ? false : (value as "top" | "bottom"))
                }
              >
                {POSITIONS.map((position) => (
                  <DropdownMenuRadioItem
                    key={position.value}
                    value={position.value}
                  >
                    {position.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      }}
    </Subscribe>
  );
}

// The button and the stock cell's padding in the widest shadcn style: a sized cell clips more.
const PIN_COLUMN_SIZE = 60;

interface DataTableRowPinColumnOptions<
  TFeatures extends RowPinRequires,
  TData extends RowData,
> {
  // The column's id, "pin" by default.
  id?: string;
  // What each row's button is named for, e.g. its title.
  getRowLabel?: (row: Row<TFeatures, TData>) => string;
  // Offers pinning to the bottom too, from a menu.
  bottom?: boolean;
}

// A display column of pin buttons that neither sorts nor hides. Called with the table's
// types, createRowPinColumn<typeof features, Row>().
function createRowPinColumn<
  TFeatures extends RowPinRequires,
  TData extends RowData,
>({
  id = "pin",
  getRowLabel,
  bottom,
}: DataTableRowPinColumnOptions<TFeatures, TData> = {}): DisplayColumnDef<
  TFeatures,
  TData
> {
  // Built over every stock feature, since sorting and hiding are options only those add.
  const column: DisplayColumnDef<StockFeatures, TData> = {
    id,
    // Read only by a table with sized columns, where TanStack's default would be 150.
    size: PIN_COLUMN_SIZE,
    enableSorting: false,
    enableHiding: false,
    header: () => <span className="sr-only">Pin</span>,
    cell: ({ row: cellRow }) => {
      const row = cellRow as unknown as Row<TFeatures, TData>;

      return (
        <DataTableRowPinButton
          row={row}
          label={getRowLabel?.(row)}
          bottom={bottom}
        />
      );
    },
  };

  return column as unknown as DisplayColumnDef<TFeatures, TData>;
}

export { rowPinningFeatures, DataTableRowPinButton, createRowPinColumn };
export type { DataTableRowPinButtonProps, DataTableRowPinColumnOptions };
