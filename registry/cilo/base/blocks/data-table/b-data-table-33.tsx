"use client";

import * as React from "react";
import {
  createColumnHelper,
  metaHelper,
  tableFeatures,
  useTable,
  type RowSelectionState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import {
  DataTable,
  DataTableHead,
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

type Product = {
  sku: string;
  name: string;
  published: boolean;
};

const PRODUCTS: Product[] = [
  { sku: "MUG-01", name: "Stoneware mug", published: false },
  { sku: "BWL-03", name: "Ramen bowl", published: false },
  { sku: "LIN-03", name: "Linen tea towel", published: false },
  { sku: "TRY-01", name: "Oak serving tray", published: false },
  { sku: "PLT-02", name: "Dinner plate", published: true },
];
const DELAY = 600;
// The demo store times out on this product once, so Retry has work to do.
const FLAKY: string = "LIN-03";

interface PublishMeta {
  // Why a product's last publish failed, by sku.
  failed: Record<string, string>;
}

const features = tableFeatures({
  ...dataTableMeta,
  ...selectionFeatures,
  tableMeta: metaHelper<PublishMeta>(),
});

const columnHelper = createColumnHelper<typeof features, Product>();

const columns = columnHelper.columns([
  createSelectColumn<typeof features, Product>({
    selectAll: false,
    columnLabel: "Selected",
    getRowLabel: (row) => `Select ${row.original.name}`,
  }),
  columnHelper.accessor("name", { header: "Product" }),
  columnHelper.display({
    id: "status",
    header: "Status",
    cell: ({ row, table }) => {
      const reason = table.options.meta?.failed[row.id];

      return (
        <>
          {row.original.published ? "Published" : "Draft"}
          {reason && (
            <span className="text-destructive"> · Not published: {reason}</span>
          )}
        </>
      );
    },
  }),
]);

// The select column's head is as narrow as its checkbox.
function ProductHead({
  header,
  className,
  ...props
}: React.ComponentProps<typeof DataTableHead>) {
  return (
    <DataTableHead
      header={header}
      className={cn(header.column.id === "select" && "w-10", className)}
      {...props}
    />
  );
}

// One pending publish at a time: the picks stay while it runs, the ones that
// went through clear, and a failed one stays picked with its reason in its row.
function PartialBulkOutcomeTable() {
  const [products, setProducts] = React.useState(PRODUCTS);
  const [selection, setSelection] = React.useState<RowSelectionState>({
    "MUG-01": true,
    "BWL-03": true,
    [FLAKY]: true,
  });
  const [failed, setFailed] = React.useState<Record<string, string>>({});
  const [pending, setPending] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const attempts = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: products,
      getRowId: (product) => product.sku,
      // A published product, or any while a publish runs, keeps its box as it is;
      // the bar's Clear selection waits for the run too.
      enableRowSelection: (row) => !row.original.published && !pending,
      state: { rowSelection: selection },
      onRowSelectionChange: (change) => {
        if (!pending) setSelection(change);
      },
      meta: { failed },
    },
    () => null,
  );

  const selected = Object.keys(selection).filter((sku) => selection[sku]);
  const retrying =
    selected.length > 0 && selected.every((sku) => sku in failed);

  const publish = () => {
    const batch = selected;
    // Read before counting: React Compiler 1.0 compiles a ref's `current++` to the new value.
    const attempt = attempts.current;
    attempts.current += 1;
    setPending(true);
    setStatus(`Publishing ${batch.length}…`);
    timer.current = setTimeout(() => {
      const lost = attempt === 0 ? batch.filter((sku) => sku === FLAKY) : [];
      const done = batch.filter((sku) => !lost.includes(sku));
      setProducts((current) =>
        current.map((p) =>
          done.includes(p.sku) ? { ...p, published: true } : p,
        ),
      );
      setSelection(Object.fromEntries(lost.map((sku) => [sku, true])));
      setFailed(
        Object.fromEntries(lost.map((sku) => [sku, "the store timed out"])),
      );
      setPending(false);
      setStatus(
        lost.length
          ? `${done.length} published, ${lost.length} failed`
          : `${done.length} published`,
      );
    }, DELAY);
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
        <DataTableActionBar table={table}>
          <DataTableActionBarAction
            variant="default"
            disabled={pending}
            onClick={publish}
          >
            {pending
              ? "Publishing…"
              : retrying
                ? "Retry failed"
                : `Publish ${selected.length}`}
          </DataTableActionBarAction>
        </DataTableActionBar>
      </div>
      <DataTable
        table={table}
        frame={false}
        headerComponent={ProductHead}
        tableProps={{
          "aria-label": "Products",
          "aria-busy": pending || undefined,
        }}
      />
    </div>
  );
}

export { PartialBulkOutcomeTable };
