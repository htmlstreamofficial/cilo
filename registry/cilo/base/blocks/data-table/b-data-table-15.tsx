"use client";

import {
  cellSpanningFeature,
  createColumnHelper,
  tableFeatures,
  useTable,
  type CellContext,
} from "@tanstack/react-table";

import {
  DataTable,
  DataTableBody,
  DataTableHeader,
} from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableExpandButton,
  expandingFeatures,
} from "@/components/ui/cilo/data-table/data-table-expand-column";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Line = {
  name: string;
  qty: number;
  price: number;
};

type Order = {
  id: string;
  customer: string;
  shipping: number;
  lines: Line[];
};

const ORDERS: Order[] = [
  {
    id: "#1042",
    customer: "Ines Moreau",
    shipping: 5,
    lines: [
      { name: "Linen shirt · M", qty: 2, price: 24 },
      { name: "Canvas tote", qty: 1, price: 18 },
    ],
  },
  {
    id: "#1041",
    customer: "Tom Achebe",
    shipping: 0,
    lines: [{ name: "Wool scarf", qty: 3, price: 32 }],
  },
  {
    id: "#1040",
    customer: "Priya Nair",
    shipping: 5,
    lines: [
      { name: "Ceramic mug", qty: 4, price: 12 },
      { name: "Pour-over kettle", qty: 1, price: 46 },
    ],
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// One row type for the table: an order, one of its lines, or a sum under them.
type OrderRow =
  | {
      kind: "order";
      id: string;
      customer: string;
      items: number;
      total: string;
      rows: OrderRow[];
    }
  | { kind: "line"; id: string; name: string; qty: number; price: number }
  | {
      kind: "sum";
      id: string;
      label: string;
      amount: string;
      strong?: boolean;
    };

function subtotalOf(order: Order) {
  return order.lines.reduce((sum, line) => sum + line.qty * line.price, 0);
}

function itemsOf(order: Order) {
  return order.lines.reduce((sum, line) => sum + line.qty, 0);
}

// An order's lines and its three sums are its sub-rows, drawn under it while it is open.
function orderRow(order: Order): OrderRow {
  const subtotal = subtotalOf(order);
  const paid = money.format(subtotal + order.shipping);

  return {
    kind: "order",
    id: order.id,
    customer: order.customer,
    items: itemsOf(order),
    total: paid,
    rows: [
      ...order.lines.map((line): OrderRow => ({
        kind: "line",
        id: `${order.id} ${line.name}`,
        ...line,
      })),
      {
        kind: "sum",
        id: `${order.id} subtotal`,
        label: "Subtotal",
        amount: money.format(subtotal),
      },
      {
        kind: "sum",
        id: `${order.id} shipping`,
        label: "Shipping",
        amount: order.shipping ? money.format(order.shipping) : "Free",
      },
      {
        kind: "sum",
        id: `${order.id} paid`,
        label: "Total paid",
        amount: paid,
        strong: true,
      },
    ],
  };
}

const ROWS = ORDERS.map(orderRow);

const features = tableFeatures({
  ...dataTableMeta,
  ...expandingFeatures,
  cellSpanningFeature,
});

type OrderContext = CellContext<typeof features, OrderRow, unknown>;

const columnHelper = createColumnHelper<typeof features, OrderRow>();

// The id of the body that holds an order and its lines, which its toggle controls.
function linesId(orderId: string) {
  return `order-lines-${orderId.replace(/\W/g, "")}`;
}

// The toggle sits beside the order's id and is named for it.
function OrderIdCell({ row }: OrderContext) {
  if (row.original.kind !== "order") return null;

  return (
    <div className="flex items-center gap-1">
      <DataTableExpandButton
        row={row}
        label={row.original.id}
        aria-controls={linesId(row.id)}
      />
      {row.original.id}
    </div>
  );
}

function CustomerCell({ row }: OrderContext) {
  const item = row.original;
  if (item.kind === "order") return item.customer;
  if (item.kind === "sum") {
    return item.strong ? (
      <span className="font-medium">{item.label}</span>
    ) : (
      item.label
    );
  }

  return (
    <>
      {item.name}{" "}
      <span className="text-muted-foreground">
        · {money.format(item.price)} each
      </span>
    </>
  );
}

function ItemsCell({ row }: OrderContext) {
  const item = row.original;
  if (item.kind === "order") return item.items;

  return item.kind === "line" ? `×${item.qty}` : null;
}

function TotalCell({ row }: OrderContext) {
  const item = row.original;
  if (item.kind === "order") return item.total;
  if (item.kind === "line") return money.format(item.qty * item.price);

  return item.strong ? (
    <span className="font-medium">{item.amount}</span>
  ) : (
    item.amount
  );
}

// A sum's label spans Customer and Items, so its amount lands under Total; Items and Total
// read from the right, their heads and their cells alike.
const columns = columnHelper.columns([
  columnHelper.display({ id: "order", header: "Order", cell: OrderIdCell }),
  columnHelper.display({
    id: "customer",
    header: "Customer",
    cell: CustomerCell,
    spanColumns: ({ row }) => (row.original.kind === "sum" ? 2 : 1),
  }),
  columnHelper.display({
    id: "items",
    header: "Items",
    cell: ItemsCell,
    meta: { align: "end" },
  }),
  columnHelper.display({
    id: "total",
    header: "Total",
    cell: TotalCell,
    meta: { align: "end" },
  }),
]);

// Each order's body holds it and, while it is open, its lines and sums.
function byOrder<TRow extends { id: string; depth: number }>(rows: TRow[]) {
  const orders: { id: string; rows: TRow[] }[] = [];
  for (const row of rows) {
    const last = orders.at(-1);
    if (row.depth > 0 && last) last.rows.push(row);
    else orders.push({ id: row.id, rows: [row] });
  }

  return orders;
}

// An order opens in place: its lines reuse the table's columns, so quantities
// sit under Items and amounts add down the Total column. Several can be open.
function ExpandableRowsTable() {
  // Selects the expansion, the one state the render reads to split the bodies.
  const table = useTable(
    {
      features,
      columns,
      data: ROWS,
      getRowId: (row) => row.id,
      getSubRows: (row) => (row.kind === "order" ? row.rows : undefined),
    },
    (state) => state.expanded,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Orders" }}
    >
      <DataTableHeader />
      {byOrder(table.getRowModel().rows).map((order) => (
        <DataTableBody
          key={order.id}
          id={linesId(order.id)}
          rows={order.rows}
        />
      ))}
    </DataTable>
  );
}

export { ExpandableRowsTable };
