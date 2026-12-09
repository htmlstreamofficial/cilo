"use client";

import { Bar, BarChart, XAxis, YAxis, type BarShapeProps } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

// Share of customers who ordered again within 90 days, a year ago and now.
const DATA = [
  { segment: "First order in store", before: 22, after: 31 },
  { segment: "Instagram", before: 18, after: 24 },
  { segment: "Gift buyers", before: 12, after: 9 },
  { segment: "Wholesale", before: 64, after: 71 },
  { segment: "Market stall", before: 35, after: 28 },
];

const chartConfig = {
  before: { label: "Sep 2025", color: "var(--muted-foreground)" },
  after: { label: "Sep 2026", color: "var(--chart-1)" },
} satisfies ChartConfig;

// One range bar per row, drawn as a rule between two dots: the then-dot hollow,
// the now-dot filled in the series colour, whichever side of the rule it lands on.
function Dumbbell(props: BarShapeProps) {
  const { x, y, width, height, payload } = props;
  const row = payload as (typeof DATA)[number];
  const start = Number(x);
  const end = start + Number(width);
  const mid = Number(y) + Number(height) / 2;
  const [beforeX, afterX] =
    row.after >= row.before ? [start, end] : [end, start];

  return (
    <g>
      <line
        x1={start}
        x2={end}
        y1={mid}
        y2={mid}
        stroke="var(--border)"
        strokeWidth={2}
      />
      <circle
        cx={beforeX}
        cy={mid}
        r={4}
        fill="var(--background)"
        stroke="var(--color-before)"
        strokeWidth={2}
      />
      <circle cx={afterX} cy={mid} r={5} fill="var(--color-after)" />
    </g>
  );
}

function DumbbellChart() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Repeat within 90 days</CardTitle>
        <CardDescription>
          By how the customer found us, then and now
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          <ChartContainer config={chartConfig} className="h-56 w-full">
            <BarChart
              accessibilityLayer
              data={DATA}
              layout="vertical"
              margin={{ left: 8, right: 12 }}
            >
              <YAxis
                type="category"
                dataKey="segment"
                tickLine={false}
                axisLine={false}
                width={128}
              />
              <XAxis
                type="number"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value: number) => `${value}%`}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    formatter={(_, __, item) => {
                      const row = item.payload as (typeof DATA)[number];
                      return `${row.before}% → ${row.after}%`;
                    }}
                  />
                }
              />
              <Bar
                dataKey={(row: (typeof DATA)[number]) => [
                  Math.min(row.before, row.after),
                  Math.max(row.before, row.after),
                ]}
                name="Change"
                shape={Dumbbell}
              />
            </BarChart>
          </ChartContainer>
          <ul className="flex gap-4 text-xs text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full border-2 border-muted-foreground"
              />
              Sep 2025
            </li>
            <li className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full bg-chart-1"
              />
              Sep 2026
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

export { DumbbellChart };
