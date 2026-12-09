"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  editableCell,
  editingFeatures,
} from "@/components/ui/cilo/data-table/data-table-editable-cell";
import {
  dataTableMeta,
  type DataTableColumnOption,
} from "@/components/ui/cilo/data-table/data-table-types";

export type ProductStatus = "active" | "draft" | "out-of-stock";

export interface Product {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price: number;
  status: ProductStatus;
}

export type ProductField = "name" | "stock" | "price" | "status";

const PRODUCTS: Product[] = [
  {
    id: "prd_1",
    name: "Linen tea towel",
    sku: "LT-001",
    stock: 42,
    price: 12.5,
    status: "active",
  },
  {
    id: "prd_2",
    name: "Stoneware mug",
    sku: "SM-114",
    stock: 0,
    price: 18,
    status: "out-of-stock",
  },
  {
    id: "prd_3",
    name: "Beeswax candle",
    sku: "BC-207",
    stock: 9,
    price: 24,
    status: "active",
  },
  {
    id: "prd_4",
    name: "Cotton tote",
    sku: "CT-310",
    stock: 120,
    price: 9,
    status: "active",
  },
  {
    id: "prd_5",
    name: "Oak serving board",
    sku: "OB-402",
    stock: 6,
    price: 46,
    status: "draft",
  },
  {
    id: "prd_6",
    name: "Enamel jug",
    sku: "EJ-118",
    stock: 14,
    price: 32,
    status: "active",
  },
  {
    id: "prd_7",
    name: "Wool throw",
    sku: "WT-520",
    stock: 3,
    price: 89,
    status: "active",
  },
  {
    id: "prd_8",
    name: "Ceramic planter",
    sku: "CP-233",
    stock: 0,
    price: 27.5,
    status: "draft",
  },
];

const STATUSES: DataTableColumnOption[] = [
  {
    value: "active",
    label: "Active",
    icon: (
      <IconPlaceholder
        lucide="CircleCheckIcon"
        hugeicons="CheckmarkCircle02Icon"
        phosphor="CheckCircleIcon"
        tabler="IconCircleCheck"
        remixicon="RiCheckboxCircleLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
  {
    value: "draft",
    label: "Draft",
    icon: (
      <IconPlaceholder
        lucide="CircleDashedIcon"
        hugeicons="DashedLineCircleIcon"
        phosphor="CircleDashedIcon"
        tabler="IconCircleDashed"
        remixicon="RiLoader2Line"
        className="size-4 text-muted-foreground"
      />
    ),
  },
  {
    value: "out-of-stock",
    label: "Out of stock",
    icon: (
      <IconPlaceholder
        lucide="CircleSlashIcon"
        hugeicons="UnavailableIcon"
        phosphor="ProhibitIcon"
        tabler="IconBan"
        remixicon="RiForbidLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
];

const FIELD_LABELS: Record<ProductField, string> = {
  name: "Name",
  stock: "Stock",
  price: "Price",
  status: "Status",
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta, ...editingFeatures });

const columnHelper = createColumnHelper<typeof features, Product>();

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: FIELD_LABELS.name,
    ...editableCell<Product, string>({
      validate: (value) => (value?.trim() ? undefined : "Enter a name."),
    }),
  }),
  columnHelper.accessor("sku", {
    header: "SKU",
    cell: (info) => (
      <span className="text-muted-foreground">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("stock", {
    header: FIELD_LABELS.stock,
    meta: { align: "end" },
    ...editableCell<Product, number>({
      input: "number",
      validate: (value) =>
        value !== null && Number.isInteger(value) && value >= 0
          ? undefined
          : "Enter a whole number, 0 or more.",
      format: (value) => <span className="tabular-nums">{value}</span>,
    }),
  }),
  // The number box reads a decimal point whatever the locale: 26.5, not 26,5.
  columnHelper.accessor("price", {
    header: FIELD_LABELS.price,
    meta: { align: "end" },
    ...editableCell<Product, number>({
      input: "number",
      validate: (value) =>
        value !== null && value > 0 ? undefined : "Enter a price above 0.",
      format: (value) => (
        <span className="tabular-nums">{money.format(value)}</span>
      ),
      formatLabel: (value) => money.format(value),
    }),
  }),
  columnHelper.accessor("status", {
    header: FIELD_LABELS.status,
    ...editableCell<Product, ProductStatus>({
      input: "select",
      options: STATUSES,
      formatLabel: (value) =>
        STATUSES.find((item) => item.value === value)?.label ?? value,
      format: (value) => {
        const status = STATUSES.find((item) => item.value === value);

        return (
          <span className="flex items-center gap-2">
            {status?.icon}
            {status?.label ?? value}
          </span>
        );
      },
    }),
  }),
]);

// A shop's stock list edited in place: a cell reads as text until a click, Enter, F2 or
// space opens its input or select; each committed value goes through onEdit.
function InlineEditTable({
  onEdit,
}: {
  // A save stand-in: the table keeps the edit itself and reports it here.
  onEdit?: (id: string, field: ProductField, value: unknown) => void;
}) {
  const [products, setProducts] = React.useState(PRODUCTS);
  // Each save is a new node, so saving the same field twice is said twice.
  const [saved, setSaved] = React.useState({ text: "", id: 0 });

  // No selected state: the render reads none, and the cells subscribe to theirs, so opening
  // an edit redraws its own cell, not this owner with every other cell.
  const table = useTable(
    {
      features,
      columns,
      data: products,
      getRowId: (product) => product.id,
      onCellEdit: (rowId, columnId, edited) => {
        const field = columnId as ProductField;
        const product = products.find((item) => item.id === rowId);
        // A name is checked trimmed, so it is saved trimmed; added spaces alone change nothing.
        const value = field === "name" ? String(edited).trim() : edited;
        if (product && product[field] === value) return;
        setProducts((current) =>
          current.map((item) =>
            item.id === rowId ? { ...item, [field]: value } : item,
          ),
        );
        const text = `Saved ${FIELD_LABELS[field]} for ${product?.name ?? rowId}.`;
        setSaved((last) => ({ text, id: last.id + 1 }));
        onEdit?.(rowId, field, value);
      },
    },
    () => null,
  );

  return (
    <div className="flex flex-col gap-2">
      <DataTable table={table} />
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        <span key={saved.id}>{saved.text}</span>
      </p>
    </div>
  );
}

export { InlineEditTable };
