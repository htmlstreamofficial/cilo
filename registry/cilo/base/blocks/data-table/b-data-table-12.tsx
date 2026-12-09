"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import { Input } from "@/components/ui/input";

type Product = {
  product: string;
  quantity: number;
  price: string;
};

const PRODUCTS: Product[] = [
  { product: "Wireless Mouse", quantity: 1, price: "$29.99" },
  { product: "Mechanical Keyboard", quantity: 2, price: "$129.99" },
  { product: "USB-C Hub", quantity: 1, price: "$49.99" },
];

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Product>();

// An editable cell: each row's quantity is a number Input named after its product.
const columns = columnHelper.columns([
  columnHelper.accessor("product", { header: "Product" }),
  columnHelper.accessor("quantity", {
    header: "Quantity",
    cell: ({ row, getValue }) => (
      <Input
        type="number"
        min={0}
        defaultValue={getValue()}
        aria-label={`Quantity of ${row.original.product}`}
        className="h-8 w-20"
      />
    ),
  }),
  columnHelper.accessor("price", { header: "Price" }),
]);

function TableWithInput() {
  const table = useTable(
    {
      features,
      columns,
      data: PRODUCTS,
      getRowId: (item) => item.product,
    },
    () => null,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Order quantities" }}
    />
  );
}

export { TableWithInput };
