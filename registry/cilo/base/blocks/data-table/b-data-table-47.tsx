"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  createExpandColumn,
  expandingFeatures,
} from "@/components/ui/cilo/data-table/data-table-expand-column";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

export interface OrderLine {
  id: string;
  // The order number on an order, the product on a line item.
  label: string;
  // Only orders name a customer; their line items leave the cell blank.
  customer?: string;
  qty: number;
  total: number;
  lines?: OrderLine[];
}

// An order's qty and total are the sums of its lines.
const ORDERS: OrderLine[] = [
  {
    id: "ORD-7310",
    label: "ORD-7310",
    customer: "Harbor Café",
    qty: 14,
    total: 412.5,
    lines: [
      {
        id: "ORD-7310-1",
        label: "Takeaway cups 8 oz, case of 500",
        qty: 4,
        total: 196,
      },
      {
        id: "ORD-7310-2",
        label: "Compostable lids, case of 1,000",
        qty: 2,
        total: 118,
      },
      {
        id: "ORD-7310-3",
        label: "Kraft paper bags, pack of 100",
        qty: 8,
        total: 98.5,
      },
    ],
  },
  {
    id: "ORD-7311",
    label: "ORD-7311",
    customer: "Northside Books",
    qty: 30,
    total: 186,
    lines: [
      {
        id: "ORD-7311-1",
        label: "Gift wrap, 50 m roll",
        qty: 6,
        total: 87,
      },
      {
        id: "ORD-7311-2",
        label: "Receipt rolls, box of 50",
        qty: 24,
        total: 99,
      },
    ],
  },
  {
    id: "ORD-7312",
    label: "ORD-7312",
    customer: "Lumen Studio",
    qty: 3,
    total: 267,
    lines: [
      {
        id: "ORD-7312-1",
        label: "Archival print boxes, pack of 10",
        qty: 3,
        total: 267,
      },
    ],
  },
  {
    id: "ORD-7313",
    label: "ORD-7313",
    customer: "Green Fork",
    qty: 41,
    total: 538.4,
    lines: [
      {
        id: "ORD-7313-1",
        label: "Bagasse food boxes, case of 250",
        qty: 6,
        total: 252,
      },
      {
        id: "ORD-7313-2",
        label: "Wooden cutlery sets, case of 500",
        qty: 3,
        total: 141,
      },
      {
        id: "ORD-7313-3",
        label: "Napkins, pack of 400",
        qty: 20,
        total: 64,
      },
      {
        id: "ORD-7313-4",
        label: "Paper straws, box of 250",
        qty: 12,
        total: 81.4,
      },
    ],
  },
  {
    id: "ORD-7314",
    label: "ORD-7314",
    customer: "Fernhill Bakery",
    qty: 18,
    total: 229.8,
    lines: [
      {
        id: "ORD-7314-1",
        label: "Cake boxes 10 in, pack of 50",
        qty: 6,
        total: 138,
      },
      {
        id: "ORD-7314-2",
        label: "Greaseproof sheets, pack of 500",
        qty: 12,
        total: 91.8,
      },
    ],
  },
  {
    id: "ORD-7315",
    label: "ORD-7315",
    customer: "Copper Kettle Tea Room",
    qty: 10,
    total: 154,
    lines: [
      {
        id: "ORD-7315-1",
        label: "Tea bag envelopes, box of 1,000",
        qty: 4,
        total: 76,
      },
      {
        id: "ORD-7315-2",
        label: "Takeaway cups 12 oz, case of 500",
        qty: 1,
        total: 54,
      },
      {
        id: "ORD-7315-3",
        label: "Wooden stirrers, box of 1,000",
        qty: 5,
        total: 24,
      },
    ],
  },
];

const money = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "EUR",
});

const features = tableFeatures({ ...dataTableMeta, ...expandingFeatures });

const columnHelper = createColumnHelper<typeof features, OrderLine>();

const columns = columnHelper.columns([
  createExpandColumn<typeof features, OrderLine>({
    label: "Expand all orders",
    getRowLabel: (row) => row.original.label,
  }),
  columnHelper.accessor("label", {
    header: "Order / item",
    meta: { rowHeader: true },
    cell: ({ row, getValue }) => (
      <span
        className={cn(
          row.depth > 0 ? "ps-6 text-muted-foreground" : "font-medium",
        )}
      >
        {getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("customer", {
    header: "Customer",
  }),
  columnHelper.accessor("qty", {
    header: "Qty",
    meta: { align: "end" },
    cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
  }),
  columnHelper.accessor("total", {
    header: "Total",
    meta: { align: "end" },
    cell: (info) => (
      <span className="tabular-nums">{money.format(info.getValue())}</span>
    ),
  }),
]);

// Orders that open into their line items: a row's chevron opens its order, the header's
// opens or closes them all; the first order starts open.
function OrderLinesTable() {
  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: ORDERS,
      getRowId: (line) => line.id,
      getSubRows: (order) => order.lines,
      initialState: { expanded: { "ORD-7310": true } },
    },
    () => null,
  );

  return <DataTable table={table} />;
}

export { OrderLinesTable };
