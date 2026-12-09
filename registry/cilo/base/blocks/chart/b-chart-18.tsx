"use client";

import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const RANGES = [7, 30, 90] as const;
type Range = (typeof RANGES)[number];

type Point = {
  day: string;
  opened: number;
  resolved: number;
};

// A sample series per range, so the demo needs no clock.
const DATA: Record<Range, Point[]> = {
  7: [
    { day: "D1", opened: 47, resolved: 46 },
    { day: "D2", opened: 54, resolved: 38 },
    { day: "D3", opened: 61, resolved: 49 },
    { day: "D4", opened: 45, resolved: 41 },
    { day: "D5", opened: 52, resolved: 52 },
    { day: "D6", opened: 59, resolved: 44 },
    { day: "D7", opened: 43, resolved: 36 },
  ],
  30: [
    { day: "D5", opened: 52, resolved: 52 },
    { day: "D10", opened: 41, resolved: 50 },
    { day: "D15", opened: 53, resolved: 48 },
    { day: "D20", opened: 42, resolved: 46 },
    { day: "D25", opened: 54, resolved: 44 },
    { day: "D30", opened: 43, resolved: 42 },
  ],
  90: [
    { day: "D15", opened: 53, resolved: 48 },
    { day: "D30", opened: 43, resolved: 42 },
    { day: "D45", opened: 56, resolved: 36 },
    { day: "D60", opened: 46, resolved: 49 },
    { day: "D75", opened: 59, resolved: 43 },
    { day: "D90", opened: 49, resolved: 37 },
  ],
};

function demoFetch(days: Range): Promise<Point[]> {
  return new Promise((resolve) => setTimeout(() => resolve(DATA[days]), 900));
}

const chartConfig = {
  opened: { label: "Opened", color: "var(--chart-1)" },
  resolved: { label: "Resolved", color: "var(--chart-2)" },
} satisfies ChartConfig;

const SERIES = Object.keys(chartConfig) as (keyof typeof chartConfig)[];

type RangeSelectorChartProps = {
  fetchRange?: (days: Range) => Promise<Point[]>;
};

// The range control owns the query: requests are keyed by range, a late older
// response is dropped, and a failure reverts the control.
function RangeSelectorChart({
  fetchRange = demoFetch,
}: RangeSelectorChartProps) {
  const titleId = React.useId();
  const [range, setRange] = React.useState<Range>(7);
  const [settled, setSettled] = React.useState<{
    range: Range;
    points: Point[];
  }>({ range: 7, points: DATA[7] });
  const [failedRange, setFailedRange] = React.useState<Range | null>(null);
  const requestRef = React.useRef(0);

  function choose(days: Range) {
    setRange(days);
    setFailedRange(null);
    const request = ++requestRef.current;
    fetchRange(days).then(
      (points) => {
        if (request !== requestRef.current) return;
        setSettled({ range: days, points });
      },
      () => {
        if (request !== requestRef.current) return;
        setRange(settled.range);
        setFailedRange(days);
      },
    );
  }

  const pending = settled.range !== range;
  let status = `Showing Opened and Resolved for the last ${settled.range} days, ${settled.points.length} ${settled.points.length === 1 ? "observation" : "observations"}.`;
  if (pending) {
    status = `Loading the last ${range} days; showing the last ${settled.range} days meanwhile.`;
  } else if (failedRange !== null) {
    status = `Couldn't load the last ${failedRange} days. ${status}`;
  }

  return (
    <Card role="region" aria-labelledby={titleId} className="w-full max-w-lg">
      <CardHeader>
        <CardTitle id={titleId}>Tickets opened and resolved</CardTitle>
        <CardDescription>Per day, support queue, UTC</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <ToggleGroup
            variant="outline"
            size="sm"
            value={[String(range)]}
            onValueChange={(next) => {
              const days = RANGES.find((r) => String(r) === next[0]);
              if (days !== undefined && days !== range) choose(days);
            }}
            aria-label="Range"
            className="flex-wrap"
          >
            {RANGES.map((days) => (
              <ToggleGroupItem key={days} value={String(days)}>
                Last {days} days
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div aria-busy={pending}>
            <ChartContainer config={chartConfig}>
              <LineChart
                accessibilityLayer
                data={settled.points}
                margin={{ left: 4, right: 12 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} width={32} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                {SERIES.map((key) => (
                  <Line
                    key={key}
                    type="monotone"
                    dataKey={key}
                    stroke={`var(--color-${key})`}
                    strokeWidth={2}
                    dot={false}
                  />
                ))}
              </LineChart>
            </ChartContainer>
          </div>
          <p role="status" className="text-sm text-muted-foreground">
            {status}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export { RangeSelectorChart, type RangeSelectorChartProps };
