"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type CellContext,
  type RowSelectionState,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableHead,
  DataTableRow,
} from "@/components/ui/cilo/data-table/data-table";
import {
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Product = {
  sku: string;
  name: string;
  price: number;
};

const INITIAL: Product[] = [
  { sku: "MUG-01", name: "Stoneware mug", price: 28 },
  { sku: "BWL-03", name: "Ramen bowl", price: 42 },
  { sku: "PLT-02", name: "Dinner plate", price: 36 },
  { sku: "CUP-05", name: "Espresso cup", price: 19 },
];
const PICKED: RowSelectionState = { "MUG-01": true, "BWL-03": true };
const STEP = 5;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function signed(percent: number) {
  return `${percent > 0 ? "+" : percent < 0 ? "−" : ""}${Math.abs(percent)}%`;
}

// A new price lands on the nearest 50 cents, the way shelf prices are set.
function staged(price: number, percent: number) {
  return Math.round(price * (1 + percent / 100) * 2) / 2;
}

// The staged change the cells preview: the percent and which rows it touches.
type Staged = { percent: number; selection: RowSelectionState };

const StagedContext = React.createContext<Staged>({
  percent: 0,
  selection: {},
});

const features = tableFeatures({ ...dataTableMeta, ...selectionFeatures });

type ProductContext = CellContext<typeof features, Product, unknown>;

const columnHelper = createColumnHelper<typeof features, Product>();

function NameCell({ row }: ProductContext) {
  const on = Boolean(React.useContext(StagedContext).selection[row.id]);

  return (
    <span className={cn(!on && "text-muted-foreground")}>
      {row.original.name}
    </span>
  );
}

function PriceCell({ row }: ProductContext) {
  const { percent, selection } = React.useContext(StagedContext);
  const on = Boolean(selection[row.id]);
  const { price } = row.original;
  const next = staged(price, percent);

  return on && next !== price ? (
    <span>
      {money.format(next)}{" "}
      <span className="text-muted-foreground">from {money.format(price)}</span>
    </span>
  ) : (
    <span className={cn(!on && "text-muted-foreground")}>
      {money.format(price)}
    </span>
  );
}

const columns = columnHelper.columns([
  createSelectColumn<typeof features, Product>({
    selectAll: false,
    columnLabel: "Selected",
    getRowLabel: (row) => `Select ${row.original.name}`,
  }),
  columnHelper.display({ id: "name", header: "Product", cell: NameCell }),
  columnHelper.display({
    id: "price",
    header: "Price",
    cell: PriceCell,
    meta: { align: "end" },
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

// A pick is marked by its box and its preview, so the stock selected tint goes.
function ProductRow(props: React.ComponentProps<typeof DataTableRow>) {
  return <DataTableRow {...props} data-state={undefined} />;
}

// Nothing is written while the change is staged: picked rows preview the new
// price beside the old one, the rest fade back, and Apply says what it touches.
function StagedPriceChangeTable() {
  const [products, setProducts] = React.useState(INITIAL);
  const [selection, setSelection] = React.useState(PICKED);
  const [percent, setPercent] = React.useState(STEP);
  const [status, setStatus] = React.useState("");

  // No selected state: the selection is the block's own, read above the table.
  const table = useTable(
    {
      features,
      columns,
      data: products,
      getRowId: (product) => product.sku,
      state: { rowSelection: selection },
      // A pick starts the next change, so the last report goes.
      onRowSelectionChange: (updater) => {
        setStatus("");
        setSelection(updater);
      },
    },
    () => null,
  );

  // Lowering stops before any picked price would reach zero.
  const canLower = products.every(
    (p) => !selection[p.sku] || staged(p.price, percent - STEP) > 0,
  );
  const changes = products.filter(
    (p) => selection[p.sku] && staged(p.price, percent) !== p.price,
  );

  const apply = () => {
    setProducts((current) =>
      current.map((p) =>
        selection[p.sku] ? { ...p, price: staged(p.price, percent) } : p,
      ),
    );
    setPercent(0);
    setStatus(
      `Changed ${changes.length} ${changes.length === 1 ? "price" : "prices"} by ${signed(percent)}`,
    );
  };

  // A new step starts the next change too.
  const step = (delta: number) => {
    setStatus("");
    setPercent((p) => p + delta);
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm">Change price by</span>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={`Lower by ${STEP}%`}
            disabled={!canLower}
            onClick={() => step(-STEP)}
          >
            <IconPlaceholder
              lucide="MinusIcon"
              hugeicons="MinusSignIcon"
              phosphor="MinusIcon"
              tabler="IconMinus"
              remixicon="RiSubtractLine"
            />
          </Button>
          <output
            aria-live="polite"
            className="w-12 text-center text-sm font-medium tabular-nums"
          >
            {signed(percent)}
          </output>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label={`Raise by ${STEP}%`}
            onClick={() => step(STEP)}
          >
            <IconPlaceholder
              lucide="PlusIcon"
              hugeicons="PlusSignIcon"
              phosphor="PlusIcon"
              tabler="IconPlus"
              remixicon="RiAddLine"
            />
          </Button>
        </div>
        <span className="text-sm text-muted-foreground">
          to the nearest 50 cents
        </span>
        <Button
          size="sm"
          className="ms-auto"
          disabled={changes.length === 0}
          onClick={apply}
        >
          {changes.length === 0
            ? "Nothing to change"
            : `Apply to ${changes.length}`}
        </Button>
      </div>
      <StagedContext.Provider value={{ percent, selection }}>
        <DataTable
          table={table}
          frame={false}
          tableProps={{ "aria-label": "Products" }}
          headerComponent={ProductHead}
          rowComponent={ProductRow}
        />
      </StagedContext.Provider>
      <p role="status" className="min-h-5 text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { StagedPriceChangeTable };
