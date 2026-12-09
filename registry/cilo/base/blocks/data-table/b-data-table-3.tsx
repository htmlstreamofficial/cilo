"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type SortingState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnHeader,
  sortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Payment = {
  id: string;
  email: string;
  amount: number;
};

const PAYMENTS: Payment[] = [
  { id: "m5gr84i9", email: "ken99@example.com", amount: 316 },
  { id: "3u1reuv4", email: "abe45@example.com", amount: 242 },
  { id: "derv1ws0", email: "monserrat44@example.com", amount: 837 },
  { id: "5kma53ae", email: "silas22@example.com", amount: 874 },
  { id: "bhqecj4p", email: "carmella@example.com", amount: 721 },
];

const features = tableFeatures({ ...dataTableMeta, ...sortingFeatures });

const columnHelper = createColumnHelper<typeof features, Payment>();

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Each head's menu sorts its column either way; its arrow shows the direction.
const columns = columnHelper.columns([
  columnHelper.accessor("email", {
    meta: { label: "Email" },
    header: ({ column }) => <DataTableColumnHeader column={column} />,
  }),
  columnHelper.accessor("amount", {
    meta: { label: "Amount", align: "end" },
    header: ({ column }) => <DataTableColumnHeader column={column} />,
    cell: ({ row }) => (
      <span className="tabular-nums">{money.format(row.original.amount)}</span>
    ),
  }),
]);

function SortableHeadersTable() {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      data: PAYMENTS,
      columns,
      getRowId: (payment) => payment.id,
      state: { sorting },
      onSortingChange: setSorting,
    },
    () => null,
  );

  // The th of the sorted column states its order (aria-sort), never the button.
  return <DataTable table={table} tableProps={{ "aria-label": "Payments" }} />;
}

export { SortableHeadersTable };
