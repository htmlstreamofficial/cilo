"use client";

import type * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import {
  DataTable,
  DataTableHead,
} from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Week = {
  label: string;
  orders: number;
  revenue: number;
};

const WEEKS: Week[] = [
  { label: "Aug 31", orders: 262, revenue: 30012 },
  { label: "Sep 7", orders: 391, revenue: 42980 },
  { label: "Sep 14", orders: 284, revenue: 33190 },
  { label: "Sep 21", orders: 331, revenue: 37402 },
  { label: "Sep 28", orders: 244, revenue: 30240 },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// The period's average order, and how far each week's sits from it.
const AVERAGE =
  WEEKS.reduce((sum, week) => sum + week.revenue, 0) /
  WEEKS.reduce((sum, week) => sum + week.orders, 0);

function gapOf(week: Week) {
  return week.revenue / week.orders - AVERAGE;
}

const SPREAD = Math.max(...WEEKS.map((week) => Math.abs(gapOf(week))));

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Week>();

function GapBar({ gap }: { gap: number }) {
  const half = (Math.abs(gap) / SPREAD) * 50;

  return (
    <div className="flex items-center gap-3">
      <div aria-hidden="true" className="relative h-2 flex-1">
        <div className="absolute -inset-y-1 start-1/2 w-px bg-border" />
        <div
          className={cn(
            gap < 0
              ? "absolute inset-y-0 end-1/2 w-(--w) rounded-full bg-muted-foreground/40"
              : "absolute inset-y-0 start-1/2 w-(--w) rounded-full bg-primary",
          )}
          style={{ "--w": `${half}%` } as React.CSSProperties}
        />
      </div>
      <span className="w-24 text-xs text-muted-foreground">
        {gap < 0 ? "below" : "above"} {money.format(Math.abs(gap))}
      </span>
    </div>
  );
}

const columns = columnHelper.columns([
  columnHelper.accessor("label", { header: "Week of" }),
  columnHelper.accessor(gapOf, {
    id: "gap",
    header: `Against ${money.format(AVERAGE)}`,
    cell: ({ getValue }) => <GapBar gap={getValue()} />,
  }),
  columnHelper.accessor((week) => week.revenue / week.orders, {
    id: "average",
    header: "Average order",
    cell: ({ getValue }) => money.format(getValue()),
    meta: { align: "end" },
  }),
]);

// The bar's column takes half the table, for the bar to grow either way in.
function WeekHead({
  header,
  className,
  ...props
}: React.ComponentProps<typeof DataTableHead>) {
  return (
    <DataTableHead
      header={header}
      className={cn(header.column.id === "gap" && "w-1/2", className)}
      {...props}
    />
  );
}

// An average is a rate, not a sum, so its bar grows either way from the
// period's own average, the hairline down the middle of the column.
function DivergingBarTable() {
  const table = useTable({ features, data: WEEKS, columns });

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Average order by week" }}
      headerComponent={WeekHead}
    />
  );
}

export { DivergingBarTable };
