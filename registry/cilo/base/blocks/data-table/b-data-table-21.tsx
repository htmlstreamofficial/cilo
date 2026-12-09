"use client";

import type * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import {
  DataTable,
  DataTableCell,
  DataTableHead,
} from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Order = {
  id: string;
  customer: string;
  items: number;
  placed: string;
  payment: string;
  total: string;
};

const ORDERS: Order[] = [
  {
    id: "#1617",
    customer: "Ines Moreau",
    items: 3,
    placed: "Sep 25",
    payment: "Visa ···· 4242",
    total: "$128.00",
  },
  {
    id: "#1616",
    customer: "Tom Achebe",
    items: 1,
    placed: "Sep 25",
    payment: "PayPal",
    total: "$64.50",
  },
  {
    id: "#1615",
    customer: "Priya Nair",
    items: 5,
    placed: "Sep 24",
    payment: "Mastercard ···· 8210",
    total: "$212.00",
  },
  {
    id: "#1614",
    customer: "Lena Fischer",
    items: 2,
    placed: "Sep 24",
    payment: "Apple Pay",
    total: "$39.00",
  },
];

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Order>();

// The customer's caption line repeats the facts of the columns folded out.
const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Order" }),
  columnHelper.accessor("customer", {
    header: "Customer",
    cell: ({ row }) => {
      const order = row.original;

      return (
        <>
          <div>{order.customer}</div>
          <div className="text-xs text-muted-foreground @xl:hidden">
            <span className="@md:hidden">
              {order.items} {order.items === 1 ? "item" : "items"} ·{" "}
            </span>
            <span className="@lg:hidden">Placed {order.placed} · </span>
            {order.payment}
          </div>
        </>
      );
    },
  }),
  columnHelper.accessor("items", { header: "Items" }),
  columnHelper.accessor("placed", { header: "Placed" }),
  columnHelper.accessor("payment", { header: "Payment" }),
  columnHelper.accessor("total", { header: "Total", meta: { align: "end" } }),
]);

// A secondary column steps out at its own container width, its head and its cells alike.
function OrderHead({
  header,
  className,
  ...props
}: React.ComponentProps<typeof DataTableHead>) {
  const { id } = header.column;

  return (
    <DataTableHead
      header={header}
      className={cn(
        id === "items" && "@max-md:hidden",
        id === "placed" && "@max-lg:hidden",
        id === "payment" && "@max-xl:hidden",
        className,
      )}
      {...props}
    />
  );
}

function OrderCell({
  cell,
  className,
  ...props
}: React.ComponentProps<typeof DataTableCell>) {
  const { id } = cell.column;

  return (
    <DataTableCell
      cell={cell}
      className={cn(
        id === "items" && "@max-md:hidden",
        id === "placed" && "@max-lg:hidden",
        id === "payment" && "@max-xl:hidden",
        className,
      )}
      {...props}
    />
  );
}

// Container queries, not the viewport: in a narrow panel the secondary columns
// step out and their facts move into a caption line under the customer.
function FoldingColumnsTable() {
  const table = useTable({ features, data: ORDERS, columns });

  return (
    <div className="@container w-full">
      <DataTable
        table={table}
        frame={false}
        tableProps={{ "aria-label": "Orders" }}
        headerComponent={OrderHead}
        cellComponent={OrderCell}
      />
    </div>
  );
}

export { FoldingColumnsTable };
