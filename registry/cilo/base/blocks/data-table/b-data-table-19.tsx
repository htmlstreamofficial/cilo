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
  DataTableHead,
  useDataTableContext,
} from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableActionBar,
  DataTableActionBarAction,
} from "@/components/ui/cilo/data-table/data-table-action-bar";
import {
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import { TableCell, TableHeader, TableRow } from "@/components/ui/table";

type Product = {
  sku: string;
  name: string;
  stock: number;
  price: string;
};

const PRODUCTS: Product[] = [
  { sku: "MUG-01", name: "Stoneware mug", stock: 42, price: "$28.00" },
  { sku: "BWL-03", name: "Ramen bowl", stock: 12, price: "$45.00" },
  { sku: "PLT-02", name: "Dinner plate", stock: 64, price: "$36.00" },
  { sku: "CUP-05", name: "Espresso cup", stock: 8, price: "$19.00" },
];

const features = tableFeatures({ ...dataTableMeta, ...selectionFeatures });

const columnHelper = createColumnHelper<typeof features, Product>();

// Built once per table: a new header function would remount the select-all box.
function productColumns(selectAllRef: React.Ref<HTMLElement>) {
  return columnHelper.columns([
    createSelectColumn<typeof features, Product>({
      selectAllRef,
      getRowLabel: (row) => `Select ${row.original.name}`,
    }),
    columnHelper.accessor("name", { header: "Product" }),
    columnHelper.accessor("stock", {
      header: "In stock",
      meta: { align: "end" },
    }),
    columnHelper.accessor("price", { header: "Price", meta: { align: "end" } }),
  ]);
}

// The thead: a pick puts the action bar in the heads' row and moves them under it;
// the select-all head stays first in the first row, so its box keeps focus.
function BulkActionsHeader({ selectAll }: { selectAll: HTMLElement | null }) {
  const { table } = useDataTableContext();

  return (
    <table.Subscribe selector={(state) => state.rowSelection}>
      {() => {
        const picked = table.getSelectedRowModel().rows.length;
        const [select, ...heads] = table.getHeaderGroups()[0]!.headers;
        const headings = heads.map((header) => (
          <DataTableHead key={header.id} header={header} />
        ));

        return (
          <TableHeader>
            <TableRow>
              <DataTableHead
                header={select!}
                rowSpan={picked > 0 ? 2 : undefined}
                className="w-10"
              />
              {picked > 0 ? (
                // A plain cell, not a header: the bar never names the
                // columns under it. Clearing hands focus to the select-all box.
                <TableCell colSpan={heads.length}>
                  <DataTableActionBar
                    table={table}
                    finalFocus={{ current: selectAll }}
                  >
                    <DataTableActionBarAction variant="ghost">
                      Change price
                    </DataTableActionBarAction>
                    <DataTableActionBarAction variant="ghost">
                      Reorder
                    </DataTableActionBarAction>
                  </DataTableActionBar>
                </TableCell>
              ) : (
                headings
              )}
            </TableRow>
            {picked > 0 && <TableRow>{headings}</TableRow>}
          </TableHeader>
        );
      }}
    </table.Subscribe>
  );
}

// Once a row is picked, the bulk actions open above the column heads, which
// stay, so every cell keeps its header.
function BulkActionsHeaderTable() {
  // The columns are built during render, so they hand the select-all box back by a callback ref.
  const [selectAll, setSelectAll] = React.useState<HTMLElement | null>(null);
  const [columns] = React.useState(() => productColumns(setSelectAll));

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: PRODUCTS,
      getRowId: (product) => product.sku,
    },
    () => null,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Products" }}
      className="w-full"
    >
      <BulkActionsHeader selectAll={selectAll} />
      <DataTableBody />
    </DataTable>
  );
}

export { BulkActionsHeaderTable };
