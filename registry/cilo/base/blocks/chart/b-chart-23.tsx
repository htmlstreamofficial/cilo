"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
} from "recharts";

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

// Percent complete per week; actual is null after the current week.
const WEEKS = [
  { week: "W1", planned: 8, actual: 7 },
  { week: "W2", planned: 17, actual: 14 },
  { week: "W3", planned: 27, actual: 22 },
  { week: "W4", planned: 38, actual: 31 },
  { week: "W5", planned: 50, actual: 42 },
  { week: "W6", planned: 62, actual: null },
  { week: "W7", planned: 74, actual: null },
  { week: "W8", planned: 86, actual: null },
];

// The band is a range area [actual, planned], defined only where actual exists.
const DATA = WEEKS.map((row) => ({
  ...row,
  gap: row.actual === null ? null : [row.actual, row.planned],
}));

const chartConfig = {
  planned: { label: "Planned", color: "var(--chart-2)" },
  actual: { label: "Actual", color: "var(--chart-1)" },
  gap: { label: "Gap to plan", color: "var(--chart-1)" },
} satisfies ChartConfig;

// Plan runs the whole span, actual stops at the current week, and the area
// between them is the gap — the relationship the reader came for.
function PlanVsActualChart() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Plan vs actual</CardTitle>
        <CardDescription>
          Percent complete by week: the dashed line is the plan, the solid one
          actual through week 5, the band the gap between them
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ComposedChart
            accessibilityLayer
            data={DATA}
            margin={{ left: 4, right: 12 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="week"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={32}
              domain={[0, 100]}
            />
            <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
            <Area
              dataKey="gap"
              fill="var(--color-gap)"
              fillOpacity={0.15}
              stroke="none"
              tooltipType="none"
            />
            <Line
              dataKey="planned"
              stroke="var(--color-planned)"
              strokeDasharray="4 4"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="actual"
              stroke="var(--color-actual)"
              strokeWidth={2}
              dot={false}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export { PlanVsActualChart };
