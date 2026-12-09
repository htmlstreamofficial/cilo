"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import {
  DataTable,
  DataTableBody,
  DataTableHeader,
  DataTableRow,
} from "@/components/ui/cilo/data-table/data-table";
import { groupingFeatures } from "@/components/ui/cilo/data-table/data-table-grouping";
import {
  dataTableMeta,
  type DataTableRowComponent,
} from "@/components/ui/cilo/data-table/data-table-types";
import { TableHead } from "@/components/ui/table";

type Order = {
  id: string;
  customer: string;
  // The day's heading, which the rows under it leave out.
  day: string;
  time: string;
  total: string;
};

// Newest first; the grouping keeps the days and their orders in this order.
const ORDERS: Order[] = [
  {
    id: "#1617",
    customer: "Ines Moreau",
    day: "Friday, Sep 25",
    time: "4:12 PM",
    total: "$128.00",
  },
  {
    id: "#1616",
    customer: "Tom Achebe",
    day: "Friday, Sep 25",
    time: "2:47 PM",
    total: "$64.50",
  },
  {
    id: "#1615",
    customer: "Priya Nair",
    day: "Friday, Sep 25",
    time: "9:03 AM",
    total: "$212.00",
  },
  {
    id: "#1614",
    customer: "Lena Fischer",
    day: "Thursday, Sep 24",
    time: "6:30 PM",
    total: "$39.00",
  },
  {
    id: "#1613",
    customer: "Omar Haddad",
    day: "Thursday, Sep 24",
    time: "11:18 AM",
    total: "$87.25",
  },
  {
    id: "#1612",
    customer: "Grace Kim",
    day: "Wednesday, Sep 23",
    time: "8:55 PM",
    total: "$154.00",
  },
  {
    id: "#1611",
    customer: "Mateo Silva",
    day: "Wednesday, Sep 23",
    time: "3:21 PM",
    total: "$72.00",
  },
  {
    id: "#1610",
    customer: "Ada Okafor",
    day: "Wednesday, Sep 23",
    time: "10:40 AM",
    total: "$45.90",
  },
];

const features = tableFeatures({ ...dataTableMeta, ...groupingFeatures });

const columnHelper = createColumnHelper<typeof features, Order>();

const columns = columnHelper.columns([
  columnHelper.accessor("day", { header: "Day" }),
  columnHelper.accessor("id", { header: "Order" }),
  columnHelper.accessor("customer", { header: "Customer" }),
  columnHelper.accessor("time", { header: "Time" }),
  columnHelper.accessor("total", { header: "Total", meta: { align: "end" } }),
]);

// A day's row is one heading across every column, naming the day for the rows under it.
function OrderRow({
  row,
  ...props
}: React.ComponentProps<DataTableRowComponent<typeof features, Order>>) {
  if (!row.getIsGrouped()) return <DataTableRow row={row} {...props} />;

  return (
    <DataTableRow row={row} {...props}>
      <TableHead colSpan={row.getAllCells().length} scope="rowgroup">
        {String(row.groupingValue)}
      </TableHead>
    </DataTableRow>
  );
}

// Grouped by day, whose column goes: a heading row names each day for the rows under it,
// so a row shows only its time. The caption counts against every order placed.
function GroupedRowsTable() {
  const table = useTable(
    {
      features,
      columns,
      data: ORDERS,
      getRowId: (order) => order.id,
      groupedColumnMode: "remove",
      initialState: { grouping: ["day"] },
    },
    () => null,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      rowComponent={OrderRow}
      caption="Newest 8 of 1,617 orders"
    >
      <DataTableHeader />
      {table.getGroupedRowModel().rows.map((group) => (
        <DataTableBody key={group.id} rows={[group, ...group.subRows]} />
      ))}
    </DataTable>
  );
}

export { GroupedRowsTable };
