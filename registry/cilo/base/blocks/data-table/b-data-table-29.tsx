"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type ColumnFiltersState,
  type RowSelectionState,
  type Updater,
} from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { DataTableNoResults } from "@/components/ui/cilo/data-table/data-table-empty";
import {
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";
import {
  DataTableToolbar,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Product = {
  sku: string;
  name: string;
  status: "Active" | "Draft";
  stock: number;
};

const PRODUCTS: Product[] = [
  { sku: "MUG-01", name: "Stoneware Mug", status: "Active", stock: 48 },
  { sku: "MUG-02", name: "Enamel Camp Mug", status: "Active", stock: 23 },
  { sku: "MUG-03", name: "Espresso Mug Pair", status: "Draft", stock: 12 },
  { sku: "PLT-01", name: "Dinner Plate", status: "Active", stock: 64 },
  { sku: "PLT-02", name: "Side Plate", status: "Active", stock: 71 },
  { sku: "PLT-03", name: "Serving Platter", status: "Draft", stock: 9 },
  { sku: "BWL-01", name: "Ramen Bowl", status: "Active", stock: 35 },
  { sku: "BWL-02", name: "Nesting Bowl Set", status: "Active", stock: 18 },
  { sku: "LIN-01", name: "Linen Napkin Set", status: "Active", stock: 40 },
  { sku: "LIN-02", name: "Linen Table Runner", status: "Active", stock: 15 },
  { sku: "LIN-03", name: "Linen Tea Towel", status: "Draft", stock: 27 },
  { sku: "TRY-01", name: "Oak Serving Tray", status: "Active", stock: 6 },
];

const features = tableFeatures({
  ...dataTableMeta,
  ...filteringFeatures,
  ...selectionFeatures,
});

const columnHelper = createColumnHelper<typeof features, Product>();

const columns = columnHelper.columns([
  // The header box acts on the rows in view only; hidden picks stay as they are.
  createSelectColumn<typeof features, Product>({
    selectAllLabel: "Select all shown",
    getRowLabel: (row) => `Select ${row.original.name}`,
  }),
  columnHelper.accessor("name", {
    header: "Product",
    cell: ({ row }) => <div className="font-medium">{row.original.name}</div>,
  }),
  columnHelper.accessor("status", { header: "Status" }),
  columnHelper.accessor("stock", {
    header: "Stock",
    meta: { label: "Stock", align: "end" },
    cell: ({ row }) => (
      <span className="tabular-nums">{row.original.stock}</span>
    ),
  }),
]);

// The table opens filtered to mugs; the toolbar's Reset brings this filter back.
const INITIAL_FILTERS: ColumnFiltersState = [{ id: "name", value: "mug" }];

function productCount(count: number, total: number) {
  return `${count} of ${total} ${total === 1 ? "product" : "products"}`;
}

// The toolbar's search box, the control that stays useful after an action.
function focusSearch(root: HTMLElement | null) {
  root
    ?.querySelector<HTMLElement>('[data-slot="data-table-toolbar"] input')
    ?.focus();
}

// Picks survive the filter, but the bulk action takes only the picks in view
// and a line says how many more stay selected outside it.
function FilterScopedSelectionTable() {
  const [data, setData] = React.useState(PRODUCTS);
  const [columnFilters, setColumnFilters] =
    React.useState<ColumnFiltersState>(INITIAL_FILTERS);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({
    "MUG-01": true,
    "MUG-02": true,
    "LIN-01": true,
    "LIN-02": true,
  });
  const [status, setStatus] = React.useState("");
  const rootRef = React.useRef<HTMLDivElement>(null);

  // The last Archive message goes as soon as the selection or the filter moves on.
  function changeSelection(updater: Updater<RowSelectionState>) {
    setStatus("");
    setRowSelection(updater);
  }

  function changeFilters(updater: Updater<ColumnFiltersState>) {
    setStatus("");
    setColumnFilters(updater);
  }

  const table = useTable({
    features,
    data,
    columns,
    getRowId: (product) => product.sku,
    initialState: { columnFilters: INITIAL_FILTERS },
    state: { columnFilters, rowSelection },
    onColumnFiltersChange: changeFilters,
    onRowSelectionChange: changeSelection,
  });

  const shown = table.getFilteredSelectedRowModel().rows;
  const hidden = table.getSelectedRowModel().rows.length - shown.length;
  const outside = `${hidden} more outside this filter`;

  function archive() {
    const ids = new Set(shown.map((row) => row.id));
    setData((rows) => rows.filter((product) => !ids.has(product.sku)));
    setRowSelection((selection) =>
      Object.fromEntries(
        Object.entries(selection).filter(([id]) => !ids.has(id)),
      ),
    );
    setStatus(
      `Archived ${ids.size} ${ids.size === 1 ? "product" : "products"}.${hidden ? ` ${outside} ${hidden === 1 ? "stays" : "stay"} selected.` : ""}`,
    );
    // The button disables itself, so focus moves to the control that stays useful.
    focusSearch(rootRef.current);
  }

  const query = (table.getColumn("name")?.getFilterValue() as string) ?? "";

  return (
    <div ref={rootRef} className="flex w-full flex-col gap-3">
      <DataTableToolbar
        table={table}
        search={{ columnId: "name", placeholder: "Filter products…" }}
        actions={
          <p className="shrink-0 text-sm text-muted-foreground tabular-nums">
            {productCount(table.getFilteredRowModel().rows.length, data.length)}
          </p>
        }
      />
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border bg-muted/50 px-3 py-2">
        <p className="text-sm text-muted-foreground tabular-nums">
          {shown.length} selected{hidden > 0 && ` · ${outside}`}
        </p>
        <Button size="sm" disabled={shown.length === 0} onClick={archive}>
          {shown.length === 0
            ? "Nothing to archive here"
            : `Archive ${shown.length} ${shown.length === 1 ? "product" : "products"}`}
        </Button>
      </div>
      <DataTable
        table={table}
        tableProps={{ "aria-label": "Products" }}
        empty={
          // No match keeps the query on screen until the reader clears it here.
          <DataTableNoResults
            table={table}
            title={`No products match “${query}”.`}
            description={null}
          />
        }
      />
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { FilterScopedSelectionTable };
