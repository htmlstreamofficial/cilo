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
  // Revenue per day, Monday first, and which of those days ran the discount.
  days: number[];
  discount: boolean[];
};

const WEEKS: Week[] = [
  {
    label: "Aug 31",
    days: [4210, 3980, 4420, 4105, 5230, 6120, 5480],
    discount: [false, false, false, false, false, false, false],
  },
  {
    label: "Sep 7",
    days: [4380, 4020, 4510, 4290, 7860, 9120, 8340],
    discount: [false, false, false, false, true, true, true],
  },
  {
    label: "Sep 14",
    days: [4460, 4150, 4390, 4520, 5310, 6040, 5720],
    discount: [false, false, false, false, false, false, false],
  },
  {
    label: "Sep 21",
    days: [7240, 6980, 4610, 4380, 5190, 5870, 5510],
    discount: [true, true, false, false, false, false, false],
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function total(week: Week) {
  return week.days.reduce((sum, day) => sum + day, 0);
}

// Where each discount day sits along its week's bar, in date order, as a
// percentage of the week.
function runsOf(week: Week) {
  const sum = total(week);
  let at = 0;
  return week.days.flatMap((day, i) => {
    const from = at;
    at += day;
    return week.discount[i]
      ? [{ from: (from / sum) * 100, width: (day / sum) * 100 }]
      : [];
  });
}

const MAX = Math.max(...WEEKS.map(total));

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Week>();

function RevenueBar({ week }: { week: Week }) {
  return (
    <div className="flex items-center gap-3">
      <div aria-hidden="true" className="relative h-2 flex-1">
        <div
          className="absolute inset-y-0 start-0 w-(--w) overflow-hidden rounded-full bg-muted-foreground/30"
          style={
            {
              "--w": `${(total(week) / MAX) * 100}%`,
            } as React.CSSProperties
          }
        >
          {runsOf(week).map((run) => (
            <div
              key={run.from}
              className="absolute inset-y-0 start-(--from) w-(--w) bg-primary"
              style={
                {
                  "--from": `${run.from}%`,
                  "--w": `${run.width}%`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </div>
      <span className="w-16 text-right">{money.format(total(week))}</span>
    </div>
  );
}

const columns = columnHelper.columns([
  columnHelper.accessor("label", { header: "Week of" }),
  columnHelper.accessor((week) => week.discount.filter(Boolean).length, {
    id: "discount",
    header: "Discount days",
    cell: ({ getValue }) => getValue() || "None",
  }),
  columnHelper.accessor(total, {
    id: "revenue",
    header: "Revenue",
    cell: ({ row }) => <RevenueBar week={row.original} />,
    meta: { align: "end" },
  }),
]);

// The measure's column takes half the table, for the bar to run in.
function WeekHead({
  header,
  className,
  ...props
}: React.ComponentProps<typeof DataTableHead>) {
  return (
    <DataTableHead
      header={header}
      className={cn(header.column.id === "revenue" && "w-1/2", className)}
      {...props}
    />
  );
}

// The measure carries a bar from zero so the long weeks can be found without
// reading a figure; the discount's days are the accent along it, and in words.
function InlineMeasureBarTable() {
  const table = useTable({ features, data: WEEKS, columns });

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Weekly revenue" }}
      headerComponent={WeekHead}
    />
  );
}

export { InlineMeasureBarTable };
