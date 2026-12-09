"use client";

import type * as React from "react";
import {
  rowSelectionFeature,
  Subscribe,
  type DisplayColumnDef,
  type Row,
  type RowData,
  type StockFeatures,
  type Table,
} from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";

import type { DataTableRequires } from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures` to let rows be selected.
const selectionFeatures = { rowSelectionFeature };

type SelectRequires = DataTableRequires<"rowSelectionFeature">;

// A checkbox and the stock cell's padding in every shadcn style.
const SELECT_COLUMN_SIZE = 40;

interface DataTableSelectColumnOptions<
  TFeatures extends SelectRequires,
  TData extends RowData,
> {
  // The column's id, "select" by default.
  id?: string;
  // The header checkbox's accessible name, "Select all" by default.
  selectAllLabel?: string;
  // false leaves the header without a checkbox, its name for screen readers alone.
  selectAll?: boolean;
  // The header checkbox itself, e.g. to move focus back to it after a bulk action.
  selectAllRef?: React.Ref<HTMLElement>;
  // The column's name without a select-all, "Select" by default.
  columnLabel?: string;
  // A row checkbox's accessible name, "Select row" by default.
  getRowLabel?: (row: Row<TFeatures, TData>) => string;
}

// A click on a checkbox selects; it never reaches a row's own onRowClick.
function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
}

// What a row's checkbox shows: a parent whose selection reaches its sub-rows sums them up,
// mixed while only some are selected, so a click on it selects the rest.
function rowCheck<TData extends RowData>(row: Row<SelectRequires, TData>) {
  const nested = row.subRows.length > 0 && row.getCanSelectSubRows();
  const mixed = nested && row.getIsSomeSelected();
  const all = nested && row.getIsAllSubRowsSelected();

  return {
    checked: !mixed && (row.getIsSelected() || all),
    mixed,
    disabled: !row.getCanSelect(),
  };
}

// Select-all by the rows' own rule: a parent whose sub-rows were selected one by one counts as
// selected, as its checkbox shows it, though TanStack's own check wants the parent's id too.
function allPageRowsChecked<TData extends RowData>(
  table: Table<SelectRequires, TData>,
) {
  if (table.getIsAllPageRowsSelected()) return true;
  const rows = table.getRowModel().flatRows.filter((row) => row.getCanSelect());

  return rows.length > 0 && rows.every((row) => rowCheck(row).checked);
}

// Reads its row inside its own subscription, so a memoised cell still follows the selection.
function RowCheckbox<TFeatures extends SelectRequires, TData extends RowData>({
  row: owner,
  label,
}: {
  row: Row<TFeatures, TData>;
  label: string;
}) {
  // The table's feature set is invariant: checked at the call, read here as the one it needs.
  const row = owner as unknown as Row<SelectRequires, TData>;

  return (
    <Subscribe source={row.table.store} selector={() => rowCheck(row)}>
      {({ checked, mixed, disabled }) => (
        <Checkbox
          checked={checked}
          indeterminate={mixed}
          disabled={disabled}
          onCheckedChange={(value) => row.toggleSelected(value)}
          onClick={stopRowClick}
          aria-label={label}
        />
      )}
    </Subscribe>
  );
}

// shadcn's select column: select-all for the current page (mixed while only some are) and a
// checkbox per row. Called with the table's types, createSelectColumn<typeof features, Row>().
function createSelectColumn<
  TFeatures extends SelectRequires,
  TData extends RowData,
>({
  id = "select",
  selectAllLabel = "Select all",
  selectAll = true,
  selectAllRef,
  columnLabel = "Select",
  getRowLabel,
}: DataTableSelectColumnOptions<TFeatures, TData> = {}): DisplayColumnDef<
  TFeatures,
  TData
> {
  // The table's features are checked at the call; the column is built over every stock one.
  const column: DisplayColumnDef<StockFeatures, TData> = {
    id,
    // Read only by a table with sized columns, where TanStack's default would be 150.
    size: SELECT_COLUMN_SIZE,
    enableSorting: false,
    enableHiding: false,
    header: (context) => {
      const { table } = context;
      if (!selectAll) return <span className="sr-only">{columnLabel}</span>;
      const all = allPageRowsChecked(
        table as unknown as Table<SelectRequires, TData>,
      );

      return (
        <Checkbox
          ref={selectAllRef}
          checked={all}
          indeterminate={!all && table.getIsSomePageRowsSelected()}
          disabled={!table.getRowModel().rows.some((row) => row.getCanSelect())}
          onCheckedChange={(checked) =>
            table.toggleAllPageRowsSelected(checked)
          }
          onClick={stopRowClick}
          aria-label={selectAllLabel}
        />
      );
    },
    cell: ({ row: cellRow }) => {
      const row = cellRow as unknown as Row<TFeatures, TData>;

      return (
        <RowCheckbox row={row} label={getRowLabel?.(row) ?? "Select row"} />
      );
    },
  };

  return column as unknown as DisplayColumnDef<TFeatures, TData>;
}

export { selectionFeatures, createSelectColumn };

export type { DataTableSelectColumnOptions };
