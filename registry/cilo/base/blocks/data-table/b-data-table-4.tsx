"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { DataTableNoResults } from "@/components/ui/cilo/data-table/data-table-empty";
import {
  DataTableToolbar,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Payment = {
  id: string;
  status: string;
  email: string;
};

const PAYMENTS: Payment[] = [
  { id: "m5gr84i9", status: "Success", email: "ken99@example.com" },
  { id: "3u1reuv4", status: "Success", email: "abe45@example.com" },
  { id: "derv1ws0", status: "Processing", email: "monserrat44@example.com" },
  { id: "5kma53ae", status: "Success", email: "silas22@example.com" },
  { id: "bhqecj4p", status: "Failed", email: "carmella@example.com" },
];

const features = tableFeatures({ ...dataTableMeta, ...filteringFeatures });

const columnHelper = createColumnHelper<typeof features, Payment>();

const columns = columnHelper.columns([
  columnHelper.accessor("status", { header: "Status" }),
  columnHelper.accessor("email", { header: "Email" }),
]);

// The count the toolbar reads out once the filter settles, as the line under the table says it.
function paymentsCount(count: number) {
  return `${count} of ${PAYMENTS.length} ${PAYMENTS.length === 1 ? "payment" : "payments"}`;
}

// The guide's filtering: the toolbar's search box on the email column's filter value;
// no match keeps the query and offers to clear it, focus back in the search box.
function FilteringTable() {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );

  const table = useTable({
    features,
    data: PAYMENTS,
    columns,
    state: { columnFilters },
    onColumnFiltersChange: setColumnFilters,
  });

  const query = (table.getColumn("email")?.getFilterValue() as string) ?? "";

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTableToolbar
        table={table}
        search={{ columnId: "email", placeholder: "Filter emails..." }}
        formatResults={paymentsCount}
      />
      <DataTable
        table={table}
        tableProps={{ "aria-label": "Payments" }}
        empty={
          <DataTableNoResults
            table={table}
            title={`No payments match “${query}”.`}
            description={null}
          />
        }
      />
      <p className="text-sm text-muted-foreground tabular-nums">
        {paymentsCount(table.getRowModel().rows.length)}
      </p>
    </div>
  );
}

export { FilteringTable };
