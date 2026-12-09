"use client";

import * as React from "react";
import {
  columnVisibilityFeature,
  createColumnHelper,
  createSortedRowModel,
  rowSortingFeature,
  tableFeatures,
  useTable,
  type ColumnVisibilityState,
  type SortingState,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableBody,
  DataTableHeader,
  DataTableRow,
} from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableBody, TableHead, TableRow } from "@/components/ui/table";

type Order = {
  id: string;
  customer: string;
  // The day's heading, and the short date a row shows once the headings go.
  day: string;
  date: string;
  time: string;
  total: number;
};

const ORDERS: Order[] = [
  {
    id: "#1617",
    customer: "Ines Moreau",
    day: "Friday, Sep 25",
    date: "Sep 25",
    time: "4:12 PM",
    total: 128,
  },
  {
    id: "#1616",
    customer: "Tom Achebe",
    day: "Friday, Sep 25",
    date: "Sep 25",
    time: "2:47 PM",
    total: 64.5,
  },
  {
    id: "#1615",
    customer: "Priya Nair",
    day: "Friday, Sep 25",
    date: "Sep 25",
    time: "9:03 AM",
    total: 212,
  },
  {
    id: "#1614",
    customer: "Lena Fischer",
    day: "Thursday, Sep 24",
    date: "Sep 24",
    time: "6:30 PM",
    total: 39,
  },
  {
    id: "#1613",
    customer: "Omar Haddad",
    day: "Thursday, Sep 24",
    date: "Sep 24",
    time: "11:18 AM",
    total: 87.25,
  },
  {
    id: "#1612",
    customer: "Grace Kim",
    day: "Wednesday, Sep 23",
    date: "Sep 23",
    time: "8:55 PM",
    total: 154,
  },
  {
    id: "#1611",
    customer: "Mateo Silva",
    day: "Wednesday, Sep 23",
    date: "Sep 23",
    time: "3:21 PM",
    total: 72,
  },
];

const SORTS = {
  newest: "Newest",
  oldest: "Oldest",
  total: "Highest total",
} as const;
type Sort = keyof typeof SORTS;

// Each menu choice as the table's sorting, and the one time column it shows:
// Time under the day headings, Placed (date and time) once they go.
const SORTING: Record<Sort, SortingState> = {
  newest: [{ id: "time", desc: true }],
  oldest: [{ id: "time", desc: false }],
  total: [{ id: "total", desc: true }],
};
const VISIBILITY: Record<Sort, ColumnVisibilityState> = {
  newest: { placed: false },
  oldest: { placed: false },
  total: { time: false },
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({
  ...dataTableMeta,
  columnVisibilityFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
});

const columnHelper = createColumnHelper<typeof features, Order>();

const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Order" }),
  columnHelper.accessor("customer", { header: "Customer" }),
  // ORDERS run newest first, so an order's place in it is its time order.
  columnHelper.accessor((_order, index) => ORDERS.length - index, {
    id: "time",
    header: "Time",
    cell: ({ row }) => row.original.time,
  }),
  columnHelper.accessor((order) => `${order.date}, ${order.time}`, {
    id: "placed",
    header: "Placed",
  }),
  // Total reads from the end, its head and its cells alike.
  columnHelper.accessor("total", {
    meta: { align: "end" },
    header: "Total",
    cell: ({ getValue }) => money.format(getValue()),
  }),
]);

function groupByDay<TRow extends { original: Order }>(rows: TRow[]) {
  const groups: { day: string; rows: TRow[] }[] = [];
  for (const row of rows) {
    const last = groups.at(-1);
    if (last?.day === row.original.day) last.rows.push(row);
    else groups.push({ day: row.original.day, rows: [row] });
  }
  return groups;
}

// A date order keeps the day headings; ranking by total scatters the days,
// so the headings go and each row names its own day again.
function RegroupingSortTable() {
  const [sort, setSort] = React.useState<Sort>("newest");
  const grouped = sort !== "total";
  const table = useTable({
    features,
    columns,
    data: ORDERS,
    getRowId: (order) => order.id,
    state: { sorting: SORTING[sort], columnVisibility: VISIBILITY[sort] },
  });
  const rows = table.getRowModel().rows;

  return (
    <div className="flex w-full flex-col gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" size="sm" className="ms-auto" />}
        >
          <IconPlaceholder
            lucide="ArrowDownUpIcon"
            hugeicons="ArrowUpDownIcon"
            phosphor="ArrowsDownUpIcon"
            tabler="IconArrowsSort"
            remixicon="RiArrowUpDownLine"
            data-icon="inline-start"
          />
          <span className="sr-only">Sort,</span> {SORTS[sort]}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={sort}
              onValueChange={(value) => setSort(value as Sort)}
            >
              {Object.entries(SORTS).map(([value, label]) => (
                <DropdownMenuRadioItem key={value} value={value}>
                  {label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <DataTable
        table={table}
        frame={false}
        tableProps={{ "aria-label": "Orders" }}
      >
        <DataTableHeader />
        {/* Under a date order each day is a body of its own, headed by its day. */}
        {grouped ? (
          groupByDay(rows).map((group) => (
            <TableBody key={group.day}>
              <TableRow>
                <TableHead colSpan={4} scope="rowgroup">
                  {group.day}
                </TableHead>
              </TableRow>
              {group.rows.map((row) => (
                <DataTableRow key={row.id} row={row} />
              ))}
            </TableBody>
          ))
        ) : (
          <DataTableBody />
        )}
      </DataTable>
    </div>
  );
}

export { RegroupingSortTable };
