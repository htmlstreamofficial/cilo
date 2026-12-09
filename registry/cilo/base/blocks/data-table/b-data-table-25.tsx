"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type CellContext,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Order = {
  id: string;
  customer: string;
  ready: number;
};

// Minutes after midnight: the van leaves at 7:00 PM; each box has a pack time.
const TRUNK = 19 * 60;

const ORDERS: Order[] = [
  { id: "#1617", customer: "Ines Moreau", ready: 18 * 60 + 25 },
  { id: "#1616", customer: "Tom Achebe", ready: 18 * 60 + 52 },
  { id: "#1615", customer: "Priya Nair", ready: 19 * 60 + 32 },
  { id: "#1614", customer: "Lena Fischer", ready: 18 * 60 + 5 },
];

function clock(minutes: number) {
  return new Date(Date.UTC(2026, 8, 25, 0, minutes)).toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    },
  );
}

// Late is the failed tone, tight needs a person, on time stays quiet: the
// sentence says what happens, so the colour is never the only signal.
function verdict(ready: number) {
  const slack = TRUNK - ready;
  if (slack < 0)
    return {
      words: `${-slack} min late, lands Thu`,
      tone: "late" as const,
    };
  if (slack <= 10)
    return {
      words: `${slack} min to spare`,
      tone: "tight" as const,
    };
  return { words: "On time", tone: "quiet" as const };
}

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Order>();

function DeadlineCell({ row }: CellContext<typeof features, Order, unknown>) {
  const { words, tone } = verdict(row.original.ready);

  return (
    <span
      className={cn(
        "flex items-center gap-2",
        tone === "late" && "text-destructive",
        tone === "tight" && "text-warning",
        tone === "quiet" && "text-muted-foreground",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-2 rounded-full",
          tone === "late" && "bg-destructive",
          tone === "tight" && "bg-warning",
          tone === "quiet" && "bg-muted-foreground/40",
        )}
      />
      {words}
    </span>
  );
}

const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Order" }),
  columnHelper.accessor("customer", { header: "Customer" }),
  columnHelper.accessor("ready", {
    header: "Packed by",
    cell: ({ getValue }) => clock(getValue()),
  }),
  columnHelper.accessor((order) => verdict(order.ready).words, {
    id: "deadline",
    header: `Against the ${clock(TRUNK)} van`,
    cell: DeadlineCell,
  }),
]);

function DeadlineCellTable() {
  const table = useTable(
    {
      features,
      columns,
      data: ORDERS,
      getRowId: (order) => order.id,
    },
    () => null,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Pack times against the van" }}
    />
  );
}

export { DeadlineCellTable };
