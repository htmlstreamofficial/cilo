"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type CellContext,
} from "@tanstack/react-table";
import { Line, LineChart, YAxis } from "recharts";

import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Subcontractor = {
  name: string;
  // Share of deliveries on time per week, oldest first, in whole percent.
  weeks: number[];
};

const SUBCONTRACTORS: Subcontractor[] = [
  { name: "Northline Electric", weeks: [82, 84, 80, 78, 75, 71, 68, 64] },
  { name: "Ridge Plumbing", weeks: [88, 91, 90, 86, 83, 80, 77, 74] },
  { name: "Stonecrest Concrete", weeks: [95, 96, 95, 97, 96, 96, 97, 96] },
  { name: "Alder Framing", weeks: [70, 72, 75, 74, 78, 80, 83, 85] },
  { name: "Bluewater HVAC", weeks: [78, 80, 77, 79, 81, 79, 80, 82] },
  { name: "Summit Roofing", weeks: [85, 88, 82, 79, 81, 77, 80, 78] },
];

const chartConfig = {
  onTime: { label: "On time", color: "var(--chart-4)" },
} satisfies ChartConfig;

// Falling: the last week sits 15% or more under the row's best week.
function isFalling(weeks: number[]) {
  return weeks[weeks.length - 1]! <= Math.max(...weeks) * 0.85;
}

// A word-sized line on its own min–max scale, hidden from assistive tech (the
// sentence beside it speaks); time runs left to right, so RTL does not mirror it.
function Trend({ weeks, falling }: { weeks: number[]; falling: boolean }) {
  const last = weeks.length - 1;

  return (
    <ChartContainer
      config={chartConfig}
      aria-hidden="true"
      initialDimension={{ width: 96, height: 24 }}
      className="aspect-auto size-full"
    >
      <LineChart
        data={weeks.map((onTime, week) => ({ week, onTime }))}
        accessibilityLayer={false}
        margin={{ top: 3, right: 3, bottom: 3, left: 3 }}
      >
        <YAxis hide domain={["dataMin", "dataMax"]} />
        <Line
          dataKey="onTime"
          type="linear"
          stroke="var(--color-onTime)"
          strokeWidth={1.5}
          isAnimationActive={false}
          dot={({ index, cx, cy }) =>
            index === last ? (
              <circle
                cx={cx}
                cy={cy}
                r={2.5}
                fill={falling ? "var(--destructive)" : "var(--color-onTime)"}
              />
            ) : null
          }
        />
      </LineChart>
    </ChartContainer>
  );
}

const features = tableFeatures({ ...dataTableMeta });

type SubcontractorCell = CellContext<typeof features, Subcontractor, unknown>;

const columnHelper = createColumnHelper<typeof features, Subcontractor>();

function TrendCell({ row }: SubcontractorCell) {
  const { weeks } = row.original;

  return (
    <>
      <div className="h-6 w-24">
        <Trend weeks={weeks} falling={isFalling(weeks)} />
      </div>
      <span className="sr-only">
        From {weeks[0]}% to {weeks[weeks.length - 1]}% over {weeks.length}{" "}
        {weeks.length === 1 ? "week" : "weeks"}
      </span>
    </>
  );
}

// A falling row says so in words after its latest figure, never by the end dot's
// color alone; one chart per row suits a short table, a long one would virtualize.
function LastWeekCell({ row }: SubcontractorCell) {
  const { weeks } = row.original;

  return (
    <>
      {weeks[weeks.length - 1]}%
      {isFalling(weeks) && (
        <span className="text-muted-foreground"> · Falling</span>
      )}
    </>
  );
}

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Subcontractor",
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
  }),
  columnHelper.display({ id: "trend", header: "Trend", cell: TrendCell }),
  columnHelper.accessor((subcontractor) => subcontractor.weeks.at(-1), {
    id: "lastWeek",
    header: "Last week",
    cell: LastWeekCell,
  }),
]);

function TrendCellTable() {
  const table = useTable(
    {
      features,
      columns,
      data: SUBCONTRACTORS,
      getRowId: (subcontractor) => subcontractor.name,
    },
    () => null,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      caption="On-time delivery, last 8 weeks; each line on its own scale"
    />
  );
}

export { TrendCellTable };
