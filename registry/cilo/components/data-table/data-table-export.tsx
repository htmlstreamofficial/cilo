"use client";

import type * as React from "react";
import type {
  RowData,
  RowSelectionState,
  TableFeatures,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

import {
  type DataTableReactTable,
  asDataTable,
  getColumnLabel,
  toSpreadsheetText,
  type DataTableColumn,
  type DataTableInstance,
} from "@/components/ui/cilo/data-table/data-table-types";

interface DataTableCsvOptions<TFeatures extends TableFeatures> {
  // The downloaded file's name, ".csv" added when missing; "export.csv" by default.
  filename?: string;
  // The selected rows among the filtered ones; only a table with row selection takes it.
  onlySelected?: "rowSelectionFeature" extends keyof TFeatures
    ? boolean
    : never;
  // Column ids to export in this order, hidden ones too; the visible columns by default.
  columns?: string[];
}

// The header's leaf row, as drawn (visible, ordered, pinned), minus display-only columns.
function exportColumns<TData extends RowData>(
  table: DataTableInstance<TData>,
  ids?: string[],
): DataTableColumn<TData>[] {
  const leaves = table.getAllLeafColumns();
  const columns = ids
    ? ids.flatMap((id) => leaves.find((column) => column.id === id) ?? [])
    : (table.getHeaderGroups().at(-1)?.headers ?? []).map(
        (header) => header.column,
      );

  return columns.filter((column) => column.accessorFn !== undefined);
}

// Every record the filters keep, at any depth, in the order the table sorts and groups
// them, across pages and inside collapsed rows; a group's own row is no record.
function exportRows<TData extends RowData>(
  table: DataTableInstance<TData>,
  onlySelected?: boolean,
) {
  const records = table.getFilteredRowModel().rowsById;
  const rows: (typeof records)[string][] = [];
  const walk = (level: typeof rows) => {
    for (const row of level) {
      const kept = Object.hasOwn(records, row.id);
      if (kept && (!onlySelected || row.getIsSelected())) rows.push(row);
      walk(row.subRows);
    }
  };
  walk(table.getPreExpandedRowModel().rows);

  return rows;
}

// OWASP's guard: formula-like text gets a leading apostrophe, numbers keep their sign; a
// field holding either locale's delimiter (, or ;), a quote, a tab or a line break is quoted.
function field(value: unknown): string {
  const safe = toSpreadsheetText(value);

  return /[",;\t\r\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
}

function line(values: unknown[]) {
  return values.map(field).join(",");
}

// The CSV of what the table shows: one line per row under the columns' labels, CRLF ends.
function tableToCsv<TFeatures extends TableFeatures, TData extends RowData>(
  owner: DataTableReactTable<TFeatures, TData>,
  options: DataTableCsvOptions<TFeatures> = {},
): string {
  const table = asDataTable(owner);
  const columns = exportColumns(table, options.columns);
  const rows = exportRows(table, options.onlySelected);

  return [
    line(columns.map((column) => getColumnLabel(column))),
    ...rows.map((row) =>
      line(columns.map((column) => row.getValue(column.id))),
    ),
  ].join("\r\n");
}

// Downloads the table's CSV and returns it; the byte-order mark makes Excel read UTF-8.
function exportTableToCsv<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(
  table: DataTableReactTable<TFeatures, TData>,
  options: DataTableCsvOptions<TFeatures> = {},
): string {
  const csv = tableToCsv(table, options);
  const name = options.filename ?? "export.csv";
  const url = URL.createObjectURL(
    new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = /\.csv$/i.test(name) ? name : `${name}.csv`;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  // Revoked after the click's task, which some browsers need to start the download.
  setTimeout(() => URL.revokeObjectURL(url));

  return csv;
}

interface DataTableExportButtonProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
> extends DataTableCsvOptions<TFeatures> {
  table: DataTableReactTable<TFeatures, TData>;
  className?: string;
  // The button's label, "Export" by default.
  children?: React.ReactNode;
}

// What decides which records the filters keep are selected: the selection and the filters.
function selectionState(state: object) {
  const { rowSelection, columnFilters, globalFilter } = state as {
    rowSelection?: RowSelectionState;
    columnFilters?: unknown;
    globalFilter?: unknown;
  };

  return { rowSelection, columnFilters, globalFilter };
}

// An outline Export button for a toolbar's actions; exporting the selection, it waits for one.
function DataTableExportButton<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({
  table: owner,
  className,
  children = "Export",
  ...options
}: DataTableExportButtonProps<TFeatures, TData>) {
  const table = asDataTable(owner);

  return (
    <table.Subscribe selector={selectionState}>
      {() => (
        <Button
          variant="outline"
          size="sm"
          className={className}
          disabled={
            options.onlySelected === true &&
            exportRows(table, true).length === 0
          }
          onClick={() => exportTableToCsv(owner, options)}
        >
          <IconPlaceholder
            lucide="DownloadIcon"
            hugeicons="Download04Icon"
            phosphor="DownloadSimpleIcon"
            tabler="IconDownload"
            remixicon="RiDownloadLine"
            data-icon="inline-start"
          />
          {children}
        </Button>
      )}
    </table.Subscribe>
  );
}

export { tableToCsv, exportTableToCsv, DataTableExportButton };

export type { DataTableCsvOptions, DataTableExportButtonProps };
