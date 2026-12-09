"use client";

import * as React from "react";
import {
  createColumnHelper,
  rowSelectionFeature,
  tableFeatures,
  useTable,
  type RowSelectionState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { createSelectColumn } from "@/components/ui/cilo/data-table/data-table-select-column";

type Payment = {
  id: string;
  email: string;
  status: string;
};

const PAYMENTS: Payment[] = [
  { id: "m5gr84i9", email: "ken99@example.com", status: "Success" },
  { id: "3u1reuv4", email: "abe45@example.com", status: "Success" },
  { id: "derv1ws0", email: "monserrat44@example.com", status: "Processing" },
  { id: "5kma53ae", email: "silas22@example.com", status: "Success" },
  { id: "bhqecj4p", email: "carmella@example.com", status: "Failed" },
];

const features = tableFeatures({ rowSelectionFeature });

const columnHelper = createColumnHelper<typeof features, Payment>();

const columns = columnHelper.columns([
  createSelectColumn<typeof features, Payment>({
    getRowLabel: (row) => `Select ${row.original.email}`,
  }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("status", { header: "Status" }),
]);

// The guide's row selection: a select-all checkbox (mixed when partial), one per
// row, and the selected row stamped `data-state="selected"`.
function RowSelectionTable() {
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});

  const table = useTable({
    features,
    data: PAYMENTS,
    columns,
    getRowId: (row) => row.id,
    state: { rowSelection },
    onRowSelectionChange: setRowSelection,
  });

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTable table={table} tableProps={{ "aria-label": "Payments" }} />
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {table.getSelectedRowModel().rows.length} of{" "}
        {table.getRowModel().rows.length} row(s) selected.
      </p>
    </div>
  );
}

export { RowSelectionTable };
