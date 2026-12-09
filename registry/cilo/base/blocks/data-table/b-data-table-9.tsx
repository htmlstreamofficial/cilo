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
  amount: string;
};

const INVOICES: Invoice[] = [
  {
    invoice: "INV001",
    status: "Paid",
    method: "Credit Card",
    amount: "$250.00",
  },
  { invoice: "INV002", status: "Pending", method: "PayPal", amount: "$150.00" },
  {
    invoice: "INV003",
    status: "Unpaid",
    method: "Bank Transfer",
    amount: "$350.00",
  },
];

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Invoice>();

const columns = columnHelper.columns([
  columnHelper.accessor("invoice", { header: "Invoice" }),
  columnHelper.accessor("status", { header: "Status" }),
  columnHelper.accessor("method", { header: "Method" }),
  columnHelper.accessor("amount", { header: "Amount", meta: { align: "end" } }),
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

// shadcn's basic table: a caption, a header row and right-aligned amounts.
function BasicTable() {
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

export { BasicTable };
