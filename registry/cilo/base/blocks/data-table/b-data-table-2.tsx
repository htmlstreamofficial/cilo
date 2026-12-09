"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import {
  DataTable,
  DataTableHead,
} from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Invoice = {
  invoice: string;
  status: string;
  method: string;
  amount: number;
};

const INVOICES: Invoice[] = [
  { invoice: "INV001", status: "Paid", method: "Credit Card", amount: 250 },
  { invoice: "INV002", status: "Pending", method: "PayPal", amount: 150 },
  { invoice: "INV003", status: "Unpaid", method: "Bank Transfer", amount: 350 },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Invoice>();

// The footer row: Total under the invoice column, the sum of the rows under the amounts.
const columns = columnHelper.columns([
  columnHelper.accessor("invoice", { header: "Invoice", footer: "Total" }),
  columnHelper.accessor("status", { header: "Status" }),
  columnHelper.accessor("method", { header: "Method" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    cell: ({ getValue }) => money.format(getValue()),
    footer: ({ table }) =>
      money.format(
        table
          .getRowModel()
          .rows.reduce((sum, row) => sum + row.original.amount, 0),
      ),
  }),
]);

// shadcn's invoices keep the invoice column narrow.
function InvoiceHead({
  header,
  className,
  ...props
}: React.ComponentProps<typeof DataTableHead>) {
  return (
    <DataTableHead
      header={header}
      className={cn(header.column.id === "invoice" && "w-[100px]", className)}
      {...props}
    />
  );
}

function TableWithFooter() {
  const table = useTable({ features, data: INVOICES, columns }, () => null);

  return (
    <DataTable
      table={table}
      frame={false}
      caption="A list of your recent invoices."
      headerComponent={InvoiceHead}
    />
  );
}

export { TableWithFooter };
