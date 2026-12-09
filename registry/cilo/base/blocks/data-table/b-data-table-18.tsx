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
  DataTableCell,
  DataTableFooter,
  DataTableHeader,
  DataTableRow,
} from "@/components/ui/cilo/data-table/data-table";
import { groupingFeatures } from "@/components/ui/cilo/data-table/data-table-grouping";
import {
  dataTableMeta,
  type DataTableRowComponent,
} from "@/components/ui/cilo/data-table/data-table-types";
import { TableHead } from "@/components/ui/table";

type Product = {
  name: string;
  category: string;
  sold: number;
  revenue: number;
};

// In category order; the grouping keeps the categories and their products in this order.
const PRODUCTS: Product[] = [
  { name: "Stoneware mug", category: "Mugs", sold: 184, revenue: 5152 },
  { name: "Espresso cup", category: "Mugs", sold: 96, revenue: 1824 },
  { name: "Ramen bowl", category: "Bowls", sold: 71, revenue: 3195 },
  {
    name: "Nesting bowls, set of 3",
    category: "Bowls",
    sold: 38,
    revenue: 3610,
  },
  { name: "Salad bowl", category: "Bowls", sold: 22, revenue: 1386 },
  { name: "Dinner plate", category: "Plates", sold: 120, revenue: 4320 },
  { name: "Side plate", category: "Plates", sold: 88, revenue: 2288 },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const features = tableFeatures({ ...dataTableMeta, ...groupingFeatures });

const columnHelper = createColumnHelper<typeof features, Product>();

// The figure columns sum on each group's row, and over every product in the footer.
const columns = columnHelper.columns([
  columnHelper.accessor("category", { header: "Category" }),
  columnHelper.accessor("name", {
    header: "Product",
    footer: "All products",
  }),
  columnHelper.accessor("sold", {
    header: "Sold",
    meta: { align: "end" },
    aggregationFn: "sum",
    aggregatedCell: ({ getValue }) => (
      <span className="font-medium">{getValue()}</span>
    ),
    footer: ({ table }) =>
      table
        .getCoreRowModel()
        .rows.reduce((total, row) => total + row.original.sold, 0),
  }),
  columnHelper.accessor("revenue", {
    header: "Revenue",
    meta: { align: "end" },
    aggregationFn: "sum",
    cell: ({ getValue }) => money.format(getValue()),
    aggregatedCell: ({ getValue }) => (
      <span className="font-medium">{money.format(getValue())}</span>
    ),
    footer: ({ table }) =>
      money.format(
        table
          .getCoreRowModel()
          .rows.reduce((total, row) => total + row.original.revenue, 0),
      ),
  }),
]);

// A category's row heads its group by name and carries the subtotals in its figure cells.
function SalesRow({
  row,
  ...props
}: React.ComponentProps<DataTableRowComponent<typeof features, Product>>) {
  if (!row.getIsGrouped()) return <DataTableRow row={row} {...props} />;

  return (
    <DataTableRow row={row} {...props}>
      {row.getAllCells().map((cell) =>
        cell.column.id === "name" ? (
          <TableHead key={cell.id} scope="rowgroup">
            {String(row.groupingValue)}
          </TableHead>
        ) : (
          <DataTableCell key={cell.id} cell={cell} />
        ),
      )}
    </DataTableRow>
  );
}

// Grouped by category, whose column goes: each group heading puts its subtotals in the
// columns its rows fill, so a figure column stays one from the first heading to the total.
function GroupSubtotalsTable() {
  const table = useTable(
    {
      features,
      columns,
      data: PRODUCTS,
      getRowId: (product) => product.name,
      groupedColumnMode: "remove",
      initialState: { grouping: ["category"] },
    },
    () => null,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      rowComponent={SalesRow}
      tableProps={{ "aria-label": "Sales by category" }}
    >
      <DataTableHeader />
      {table.getGroupedRowModel().rows.map((group) => (
        <DataTableBody key={group.id} rows={[group, ...group.subRows]} />
      ))}
      <DataTableFooter />
    </DataTable>
  );
}

export { GroupSubtotalsTable };
