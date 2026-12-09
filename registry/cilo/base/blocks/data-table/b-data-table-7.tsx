"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type PaginationState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTablePagination,
  paginationFeatures,
} from "@/components/ui/cilo/data-table/data-table-pagination";

type Order = {
  id: string;
  customer: string;
};

const ORDERS: Order[] = [
  { id: "ORD-1001", customer: "Acme" },
  { id: "ORD-1002", customer: "Globex" },
  { id: "ORD-1003", customer: "Initech" },
  { id: "ORD-1004", customer: "Umbrella" },
  { id: "ORD-1005", customer: "Hooli" },
  { id: "ORD-1006", customer: "Acme" },
  { id: "ORD-1007", customer: "Globex" },
  { id: "ORD-1008", customer: "Initech" },
  { id: "ORD-1009", customer: "Umbrella" },
  { id: "ORD-1010", customer: "Hooli" },
  { id: "ORD-1011", customer: "Acme" },
  { id: "ORD-1012", customer: "Globex" },
  { id: "ORD-1013", customer: "Initech" },
  { id: "ORD-1014", customer: "Umbrella" },
  { id: "ORD-1015", customer: "Hooli" },
  { id: "ORD-1016", customer: "Acme" },
  { id: "ORD-1017", customer: "Globex" },
  { id: "ORD-1018", customer: "Initech" },
  { id: "ORD-1019", customer: "Umbrella" },
  { id: "ORD-1020", customer: "Hooli" },
  { id: "ORD-1021", customer: "Acme" },
  { id: "ORD-1022", customer: "Globex" },
  { id: "ORD-1023", customer: "Initech" },
];

const PAGE_SIZES = [5, 10, 20];

const features = tableFeatures({ ...paginationFeatures });

const columnHelper = createColumnHelper<typeof features, Order>();

const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Order" }),
  columnHelper.accessor("customer", { header: "Customer" }),
]);

// The guide's reusable pagination, the component's DataTablePagination: rows per page, the
// page position and first/previous/next/last, disabled at the ends.
function PaginatedTable() {
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 5,
  });

  const table = useTable({
    features,
    data: ORDERS,
    columns,
    state: { pagination },
    onPaginationChange: setPagination,
  });

  // The range names the rows on screen, so a page-size change reads true too.
  const first = pagination.pageIndex * pagination.pageSize + 1;
  const last = Math.min(first + pagination.pageSize - 1, ORDERS.length);

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTable table={table} tableProps={{ "aria-label": "Orders" }} />
      <div className="flex flex-wrap items-center justify-end gap-6">
        <p aria-live="polite" className="text-sm font-medium tabular-nums">
          {first}–{last} of 23
        </p>
        <DataTablePagination table={table} pageSizes={PAGE_SIZES} />
      </div>
    </div>
  );
}

export { PaginatedTable };
