"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  createActionsColumn,
  type DataTableRowAction,
} from "@/components/ui/cilo/data-table/data-table-row-actions";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Product = { product: string; price: string };

const PRODUCTS: Product[] = [
  { product: "Wireless Mouse", price: "$29.99" },
  { product: "Mechanical Keyboard", price: "$129.99" },
  { product: "USB-C Hub", price: "$49.99" },
];

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Product>();

// The commands each row's menu offers; the demo runs none of them.
const ACTIONS: DataTableRowAction<typeof features, Product>[] = [
  {
    type: "group",
    actions: [
      { label: "Edit", onSelect: () => undefined },
      { label: "Duplicate", onSelect: () => undefined },
    ],
  },
  { type: "separator" },
  {
    type: "group",
    actions: [
      { label: "Delete", variant: "destructive", onSelect: () => undefined },
    ],
  },
];

// The component's actions column keeps its Actions header in view, at the menus' edge.
const columns = columnHelper.columns([
  columnHelper.accessor("product", { header: "Product" }),
  columnHelper.accessor("price", { header: "Price" }),
  {
    ...createActionsColumn<typeof features, Product>({
      actions: ACTIONS,
      getRowLabel: (row) => row.original.product,
    }),
    header: "Actions",
    meta: { label: "Actions", align: "end" },
  },
]);

// Per-row commands in the component's row menu, behind an icon button named after its row.
function RowActionsTable() {
  const table = useTable({ features, data: PRODUCTS, columns }, () => null);

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Products" }}
    />
  );
}

export { RowActionsTable };
