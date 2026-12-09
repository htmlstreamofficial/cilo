"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  cellSelectionFeatures,
  cellSelectionTableProps,
  DataTableCellSelection,
  DataTableSelectableCell,
} from "@/components/ui/cilo/data-table/data-table-cell-selection";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

export interface ProductSales {
  id: string;
  product: string;
  jan: number;
  feb: number;
  mar: number;
  apr: number;
  may: number;
  jun: number;
}

// Units sold per product per month, January to June.
const SALES: ProductSales[] = [
  {
    id: "p1",
    product: "Notebook",
    jan: 120,
    feb: 98,
    mar: 143,
    apr: 110,
    may: 156,
    jun: 131,
  },
  {
    id: "p2",
    product: "Pencil set",
    jan: 340,
    feb: 310,
    mar: 362,
    apr: 298,
    may: 401,
    jun: 377,
  },
  {
    id: "p3",
    product: "Desk lamp",
    jan: 42,
    feb: 38,
    mar: 51,
    apr: 47,
    may: 55,
    jun: 60,
  },
  {
    id: "p4",
    product: "Stapler",
    jan: 75,
    feb: 81,
    mar: 69,
    apr: 90,
    may: 88,
    jun: 94,
  },
  {
    id: "p5",
    product: "Sticky notes, large",
    jan: 512,
    feb: 488,
    mar: 530,
    apr: 545,
    may: 560,
    jun: 571,
  },
  {
    id: "p6",
    product: "Paper tray",
    jan: 33,
    feb: 29,
    mar: 41,
    apr: 36,
    may: 39,
    jun: 44,
  },
];

const MONTHS = [
  { id: "jan", label: "Jan" },
  { id: "feb", label: "Feb" },
  { id: "mar", label: "Mar" },
  { id: "apr", label: "Apr" },
  { id: "may", label: "May" },
  { id: "jun", label: "Jun" },
] as const;

const TABLE_LABEL = "Units by month";
const HINT = "Select cells, then press Ctrl or Cmd+C to copy them.";
const UNCOPIED = "Nothing copied: this page cannot use the clipboard.";
const COPY_FAILED = "Copy failed: the browser did not allow the clipboard.";

const features = tableFeatures({ ...dataTableMeta, ...cellSelectionFeatures });

const columnHelper = createColumnHelper<typeof features, ProductSales>();

// The product is each row's header, naming it to a screen reader in every cell, so only
// the month cells take part in the selection.
const columns = columnHelper.columns([
  columnHelper.accessor("product", {
    header: "Product",
    meta: { label: "Product", rowHeader: true },
    enableCellSelection: false,
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  ...MONTHS.map((month) =>
    columnHelper.accessor(month.id, {
      header: month.label,
      meta: { label: month.label, align: "end" },
      cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
    }),
  ),
]);

// One rectangle reads as rows x columns, several as their total count of cells.
function describeCopy(regions: unknown[][][]) {
  const [only] = regions;
  if (regions.length === 1 && only) {
    const rows = only.length;
    const cols = only[0]?.length ?? 0;
    if (rows * cols === 1) return "Copied 1 cell";

    return `Copied ${rows} x ${cols} cells`;
  }
  const count = regions.reduce(
    (total, region) =>
      total + region.reduce((sum, values) => sum + values.length, 0),
    0,
  );

  return `Copied ${count} cells`;
}

export function CellSelectionTable({
  onCopy,
  onCopyError,
}: {
  // Receives the tab-separated text Ctrl or Cmd+C put on the clipboard.
  onCopy?: (text: string) => void;
  // Receives why the clipboard refused a copy (a denied permission).
  onCopyError?: (error: unknown) => void;
}) {
  // Each copy is a new node, so copying the same shape twice is said twice.
  const [status, setStatus] = React.useState({ text: HINT, id: 0 });

  // No selected state: the render reads none, so a click or a drag redraws the cells it
  // selects, not this owner with every cell.
  const table = useTable(
    {
      features,
      columns,
      data: SALES,
      getRowId: (row) => row.id,
    },
    () => null,
  );

  // A page that may not use the clipboard (an insecure origin) has none, so nothing was copied.
  function copied(text: string) {
    const said = navigator.clipboard
      ? describeCopy(table.getSelectedCellRangesData())
      : UNCOPIED;
    setStatus((last) => ({ text: said, id: last.id + 1 }));
    if (navigator.clipboard) onCopy?.(text);
  }

  function copyFailed(error: unknown) {
    setStatus((last) => ({ text: COPY_FAILED, id: last.id + 1 }));
    onCopyError?.(error);
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <DataTableCellSelection
        table={table}
        onCopy={copied}
        onCopyError={copyFailed}
      >
        <DataTable
          table={table}
          cellComponent={DataTableSelectableCell}
          tableProps={{ ...cellSelectionTableProps, "aria-label": TABLE_LABEL }}
        />
      </DataTableCellSelection>
      <p role="status" className="text-sm text-muted-foreground">
        <span key={status.id}>{status.text}</span>
      </p>
    </div>
  );
}
